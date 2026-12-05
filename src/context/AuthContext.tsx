import React, { createContext, useContext, useState } from 'react';
import { nameFromContact, SignUpInput } from '../features/auth/validation';
import { DEMO_ACCOUNT, isDemoContact } from '../features/auth/demo';

// DEMO ACCOUNTS. Accounts live only in this browser tab's sessionStorage;
// nothing is sent anywhere and passwords are never stored.

export interface Account {
  name: string;
  company: string;
  contact: string;
  erc?: string;
  address?: string;
  alerts?: { email: boolean; sms: boolean };
  isDemo?: boolean;
}

const DEFAULT_ALERTS = { email: true, sms: false };

interface AuthValue {
  user: Account | null;
  signIn: (contact: string) => Account;
  signInDemo: () => Account;
  signUp: (input: SignUpInput) => Account;
  /** Save profile/company/preference changes (demo: this tab only). */
  updateAccount: (changes: Partial<Account>) => void;
  signOut: () => void;
}

const SESSION_KEY = 'meridian.demo.session';
const ACCOUNTS_KEY = 'meridian.demo.accounts';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode / storage full: the demo still works for this page view.
  }
}

const key = (contact: string) => contact.trim().toLowerCase().replace(/[\s-]/g, '');

const AuthContext = createContext<AuthValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Account | null>(() => read<Account | null>(SESSION_KEY, null));

  const start = (account: Account) => {
    setUser(account);
    write(SESSION_KEY, account);
    return account;
  };

  const signUp = (input: SignUpInput) => {
    const account: Account = {
      name: input.name.trim(),
      company: input.company.trim(),
      contact: input.contact.trim(),
      alerts: DEFAULT_ALERTS,
    };
    const accounts = read<Record<string, Account>>(ACCOUNTS_KEY, {});
    write(ACCOUNTS_KEY, { ...accounts, [key(account.contact)]: account });
    return start(account);
  };

  const signInDemo = () => {
    const saved = read<Record<string, Account>>(ACCOUNTS_KEY, {})[key(DEMO_ACCOUNT.contact)];
    return start(saved ?? { ...DEMO_ACCOUNT, alerts: DEFAULT_ALERTS });
  };

  const signIn = (contact: string) => {
    if (isDemoContact(contact)) return signInDemo();
    const known = read<Record<string, Account>>(ACCOUNTS_KEY, {})[key(contact)];
    return start(known ?? { name: nameFromContact(contact), company: '', contact: contact.trim(), alerts: DEFAULT_ALERTS });
  };

  const updateAccount = (changes: Partial<Account>) => {
    if (!user) return;
    const next = { ...user, ...changes };
    const accounts = read<Record<string, Account>>(ACCOUNTS_KEY, {});
    // Keep the account findable by its (possibly new) contact for the next sign in.
    const { [key(user.contact)]: _old, ...rest } = accounts;
    void _old;
    write(ACCOUNTS_KEY, { ...rest, [key(next.contact)]: next });
    start(next);
  };

  const signOut = () => {
    setUser(null);
    write(SESSION_KEY, null);
  };

  return <AuthContext.Provider value={{ user, signIn, signInDemo, signUp, updateAccount, signOut }}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}

/** Up to 2 initials for the avatar. */
export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}
