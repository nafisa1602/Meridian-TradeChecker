import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { SiteLinkItem } from '../components/SiteLinkItem';
import { useExitAnimation } from '../components/useExitAnimation';

// Site navigation: a row of menu tabs; each opens a paper "mega-menu" panel
// (title, one-line blurb, grouped links). On phones it folds into one Menu
// button whose items go straight to each page.
export const MainNav: React.FC = () => {
  const { site } = useLanguage();
  const { user } = useAuth();
  const location = useLocation();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  // Remember the last opened menu so its panel can animate out after closing.
  const lastOpenId = useRef<string | null>(null);
  if (openId) lastOpenId.current = openId;
  const mega = useExitAnimation(openId !== null && !mobileOpen);
  const mobile = useExitAnimation(mobileOpen);

  const closeAll = () => {
    setOpenId(null);
    setMobileOpen(false);
  };

  // Close menus when the page changes, on outside click, and on Escape.
  useEffect(closeAll, [location.pathname, location.hash]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) closeAll();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeAll();
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Guests see the marketing tabs; signed-in users get a single Help menu.
  const menus = user ? [site.helpNav] : site.nav;
  const open = menus.find((m) => m.id === (openId ?? lastOpenId.current));
  // Highlight one tab: an exact path+#hash match wins over a plain path match.
  const pathOf = (to: string) => to.split('#')[0];
  const hashOf = (to: string) => (to.includes('#') ? `#${to.split('#')[1]}` : '');
  const currentId =
    menus.find((m) => pathOf(m.to) === location.pathname && hashOf(m.to) && hashOf(m.to) === location.hash)?.id ??
    menus.find((m) => pathOf(m.to) === location.pathname && !hashOf(m.to))?.id;
  const isCurrent = (id: string) => id === currentId;

  return (
    <nav className={`home-nav ${user ? 'home-nav--user' : ''}`} ref={navRef} aria-label="Main">
      <button
        type="button"
        className="home-nav-menu-btn"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? <X size={16} /> : <Menu size={16} />}
        {site.menu}
      </button>

      <ul className={`home-nav-list ${mobile.shown ? 'is-mobile-open' : ''} ${mobile.closing ? 'is-closing' : ''}`}>
        {menus.map((menu) => (
          <li key={menu.id}>
            {mobile.shown ? (
              <Link to={menu.to} className={`home-nav-tab ${isCurrent(menu.id) ? 'is-current' : ''}`}>
                {menu.label}
              </Link>
            ) : (
              <button
                type="button"
                className={`home-nav-tab ${openId === menu.id ? 'is-open' : ''} ${
                  isCurrent(menu.id) ? 'is-current' : ''
                }`}
                aria-expanded={openId === menu.id}
                onClick={() => setOpenId(openId === menu.id ? null : menu.id)}
              >
                {menu.label}
                <ChevronDown size={14} className="home-nav-chevron" />
              </button>
            )}
          </li>
        ))}
        {/* Phone menu only: on wider screens Dashboard sits in the header's right-hand controls. */}
        {user && mobile.shown && (
          <li>
            <Link to="/dashboard" className="btn-primary home-nav-start">
              {site.auth.menuDashboard}
            </Link>
          </li>
        )}
        {mobile.shown && !user && (
          <li className="home-nav-auth">
            <Link to="/sign-in" className="btn-secondary">
              {site.auth.signIn}
            </Link>
            <Link to="/sign-up" className="btn-secondary">
              {site.auth.signUp}
            </Link>
          </li>
        )}
      </ul>

      {open && mega.shown && (
        <div className={`mega-panel ${mega.closing ? 'is-closing' : ''}`} role="region" aria-label={open.title}>
          {/* key: switching tabs replays the content's fade-in while the panel stays put */}
          <div className="mega-panel-inner" key={open.id}>
            <div className="mega-intro">
              <h3 className="font-serif">{open.title}</h3>
              <p>{open.blurb}</p>
              <Link to={open.to} className="link-btn">
                {site.viewAll}
              </Link>
            </div>
            {open.groups.map((group) => (
              <div key={group.heading} className="mega-group">
                <h4>{group.heading}</h4>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <SiteLinkItem link={link} onDone={closeAll} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
