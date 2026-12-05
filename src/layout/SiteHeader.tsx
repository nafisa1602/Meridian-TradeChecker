import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { MainNav } from './MainNav';
import { AccountMenu } from './AccountMenu';

export const SiteHeader: React.FC = () => {
  const { lang, setLang, copy, site } = useLanguage();
  const { user } = useAuth();

  return (
    <header className="topbar">
      <div className={`topbar-inner ${user ? 'topbar-inner--user' : ''}`}>
        <Link to={user ? '/dashboard' : '/'} className="brand-lockup" aria-label={copy.brandName}>
          <div className="brand-seal" aria-hidden="true">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="brand-title">{copy.brandName}</p>
            <p className="brand-tagline">{copy.tagline}</p>
          </div>
        </Link>

        <MainNav />

        <div className="topbar-controls">
          {/* Signed in: the main button sits with the other right-hand controls (phones: in the Menu). */}
          {user && (
            <Link to="/dashboard" className="btn-primary home-nav-start nav-dashboard">
              {site.auth.menuDashboard}
            </Link>
          )}
          <div className="lang-toggle" role="group" aria-label="Language">
            <div className={`lang-slider ${lang === 'bn' ? 'is-bn' : ''}`} aria-hidden="true" />
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'bn' ? 'is-active' : ''}`}
              aria-pressed={lang === 'bn'}
              onClick={() => setLang('bn')}
            >
              বাংলা
            </button>
          </div>
          <AccountMenu />
        </div>
      </div>
    </header>
  );
};
