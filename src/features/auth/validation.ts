import { DEMO_PASSWORD, isDemoContact } from './demo.ts';

// Sign-in / sign-up / settings form checks. Pure functions so they can be tested with
// `npm test`. Error values are keys into siteCopy `auth.errors`.

export type FieldError = 'required' | 'contact' | 'passwordShort' | 'mismatch' | 'wrongDemoPassword';
export type FormErrors<F extends string> = Partial<Record<F, FieldError>>;

export interface SignInInput {
  contact: string;
  password: string;
}

export interface SignUpInput {
  name: string;
  company: string;
  contact: string;
  password: string;
}

export const MIN_PASSWORD = 8;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Bangladeshi mobile: 01[3-9] + 8 digits, optionally with +88 / 88 in front.
const BD_MOBILE = /^(\+?88)?01[3-9]\d{8}$/;

/** True for an email address or a Bangladeshi mobile number. */
export function isContact(value: string): boolean {
  const v = value.trim();
  return EMAIL.test(v) || BD_MOBILE.test(v.replace(/[\s-]/g, ''));
}

export function validateSignIn(input: SignInInput): FormErrors<keyof SignInInput> {
  const errors: FormErrors<keyof SignInInput> = {};
  if (!input.contact.trim()) errors.contact = 'required';
  else if (!isContact(input.contact)) errors.contact = 'contact';
  if (!input.password) errors.password = 'required';
  else if (isDemoContact(input.contact) && input.password !== DEMO_PASSWORD) errors.password = 'wrongDemoPassword';
  return errors;
}

export function validateSignUp(input: SignUpInput): FormErrors<keyof SignUpInput> {
  const errors: FormErrors<keyof SignUpInput> = {};
  if (!input.name.trim()) errors.name = 'required';
  if (!input.company.trim()) errors.company = 'required';
  if (!input.contact.trim()) errors.contact = 'required';
  else if (!isContact(input.contact)) errors.contact = 'contact';
  if (!input.password) errors.password = 'required';
  else if (input.password.length < MIN_PASSWORD) errors.password = 'passwordShort';
  return errors;
}

/** A display name for someone who signs in without having signed up in this tab. */
export function nameFromContact(contact: string): string {
  const v = contact.trim();
  if (!v.includes('@')) return v;
  return v
    .split('@')[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
}

export interface ProfileInput {
  name: string;
  contact: string;
}

export function validateProfile(input: ProfileInput): FormErrors<keyof ProfileInput> {
  const errors: FormErrors<keyof ProfileInput> = {};
  if (!input.name.trim()) errors.name = 'required';
  if (!input.contact.trim()) errors.contact = 'required';
  else if (!isContact(input.contact)) errors.contact = 'contact';
  return errors;
}

export interface PasswordChangeInput {
  current: string;
  next: string;
  confirm: string;
}

export function validatePasswordChange(input: PasswordChangeInput): FormErrors<keyof PasswordChangeInput> {
  const errors: FormErrors<keyof PasswordChangeInput> = {};
  if (!input.current) errors.current = 'required';
  if (!input.next) errors.next = 'required';
  else if (input.next.length < MIN_PASSWORD) errors.next = 'passwordShort';
  if (input.confirm !== input.next) errors.confirm = 'mismatch';
  return errors;
}
