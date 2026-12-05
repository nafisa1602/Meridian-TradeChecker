import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  FileCheck,
  Globe,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Settings,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTradeCat } from '../context/TradeCatContext';
import { initialsOf, useAuth } from '../context/AuthContext';
import { useExitAnimation } from '../components/useExitAnimation';

/**
 * Right side of the top bar. Signed out: "Sign in" link + "Sign up" button.
 * Signed in: avatar button that drops down the account "curtain":
 * who you are, Profile & settings, Start a check, Ask Trade Cat, language, Sign out.
 * (On phones the signed-out links move into the Menu; see MainNav.)
 */
export const AccountMenu: React.FC = () => {
  const { site, lang, setLang } = useLanguage();
  const a = site.auth;
  const { user, signOut } = useAuth();
  const { openChat } = useTradeCat();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panel = useExitAnimation(open);

  const items = () => Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"], [role="menuitemradio"]') ?? []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    items()[0]?.focus();
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  if (!user) {
    return (
      <div className="nav-auth">
        {/* No return page: signing in from the navbar lands on the dashboard. */}
        <Link to="/sign-in" className="nav-auth-signin">
          {a.signIn}
        </Link>
        <Link to="/sign-up" className="btn-secondary nav-auth-signup">
          {a.signUp}
        </Link>
      </div>
    );
  }

  const close = (focusButton = true) => {
    setOpen(false);
    if (focusButton) buttonRef.current?.focus();
  };

  // Arrow keys move between items, Home/End jump, Escape and Tab close.
  const onPanelKey = (e: React.KeyboardEvent) => {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      list[(n + list.length) % list.length]?.focus();
    };
    if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(list.length - 1);
    else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') close(false);
  };

  return (
    <div className="account-menu" ref={ref}>
      <button
        ref={buttonRef}
        type="button"
        className="account-btn"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="account-curtain"
        aria-label={`${a.account}: ${user.name}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span className="account-avatar" aria-hidden="true">
          {initialsOf(user.name)}
        </span>
        <span className="account-name">{user.name.split(' ')[0]}</span>
        <ChevronDown size={14} className="home-nav-chevron" aria-hidden="true" />
      </button>

      {panel.shown && (
        <div
          id="account-curtain"
          className={`account-panel ${panel.closing ? 'is-closing' : ''}`}
          role="menu"
          aria-label={a.account}
          ref={panelRef}
          onKeyDown={onPanelKey}
        >
          <div className="account-who">
            <span className="account-avatar account-avatar--lg" aria-hidden="true">
              {initialsOf(user.name)}
            </span>
            <div className="account-who-text">
              <div className="account-who-name">
                <strong>{user.name}</strong>
                {user.isDemo && <span className="account-badge">{a.demoBadge}</span>}
              </div>
              {user.company && <span>{user.company}</span>}
              <span className="account-contact">{user.contact}</span>
            </div>
          </div>

          <div className="account-group">
            <Link to="/dashboard" className="account-item" role="menuitem">
              <LayoutDashboard size={16} aria-hidden="true" />
              {a.menuDashboard}
            </Link>
            <Link to="/settings" className="account-item" role="menuitem">
              <Settings size={16} aria-hidden="true" />
              {a.menuSettings}
            </Link>
            <Link to="/check" className="account-item" role="menuitem">
              <FileCheck size={16} aria-hidden="true" />
              {site.navStart}
            </Link>
            <button
              type="button"
              className="account-item"
              role="menuitem"
              onClick={() => {
                openChat();
                close(false);
              }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              {a.menuAskCat}
            </button>
            <div className="account-item account-item--static">
              <Globe size={16} aria-hidden="true" />
              <span className="account-item-label">{a.menuLanguage}</span>
              <span className="account-lang" role="group" aria-label={a.menuLanguage}>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'en'}
                  className={lang === 'en' ? 'is-active' : ''}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'bn'}
                  className={lang === 'bn' ? 'is-active' : ''}
                  onClick={() => setLang('bn')}
                >
                  বাংলা
                </button>
              </span>
            </div>
          </div>

          <div className="account-group">
            <button
              type="button"
              className="account-item account-item--signout"
              role="menuitem"
              onClick={() => {
                signOut();
                close(false);
                navigate('/');
              }}
            >
              <LogOut size={16} aria-hidden="true" />
              {a.signOut}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
