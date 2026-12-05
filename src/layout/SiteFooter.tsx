import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SiteLinkItem } from '../components/SiteLinkItem';

export const SiteFooter: React.FC = () => {
  const { lang, setLang, site } = useLanguage();
  const f = site.footer;

  return (
    <footer className="home-footer">
      <div className="home-wrap">
        <div className="home-footer-grid">
          <div>
            <Link to="/" className="footer-brand">
              <span className="brand-seal" aria-hidden="true">
                <ShieldCheck size={18} />
              </span>
              <span className="font-serif">Meridian TradeChecker</span>
            </Link>
            <p className="footer-tagline">{f.tagline}</p>
          </div>
          <div>
            <h4>{f.useTitle}</h4>
            <ul>
              {f.use.map((link) => (
                <li key={link.label}>
                  <SiteLinkItem link={link} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{f.learnTitle}</h4>
            <ul>
              {f.learn.map((link) => (
                <li key={link.label}>
                  <SiteLinkItem link={link} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{f.langTitle}</h4>
            <div className="footer-lang">
              <button type="button" className={lang === 'en' ? 'is-active' : ''} onClick={() => setLang('en')}>
                English
              </button>
              <button type="button" className={lang === 'bn' ? 'is-active' : ''} onClick={() => setLang('bn')}>
                বাংলা
              </button>
            </div>
          </div>
        </div>
        <div className="home-footer-legal">
          <span>{f.copyright}</span>
          <span>{f.note}</span>
        </div>
      </div>
    </footer>
  );
};
