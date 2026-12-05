import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { TradeCatChat } from '../features/trade-cat/TradeCatChat';
import { useLanguage } from '../context/LanguageContext';
import { useTradeCat } from '../context/TradeCatContext';
import { useCheckFlow } from '../context/CheckFlowContext';
import { useAuth } from '../context/AuthContext';

/** On page change: jump to #section if the link has one, else to the top. */
function useScrollOnNavigate(frame: React.RefObject<HTMLDivElement | null>, docked: boolean) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (docked) frame.current?.scrollTo({ top: 0 });
    else window.scrollTo({ top: 0 });
  }, [pathname, hash, docked, frame]);
}

/** Briefly true after each page change, so the live view can flash. */
function useFlashOnNavigate(active: boolean): boolean {
  const { pathname } = useLocation();
  const [flash, setFlash] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!active) return;
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 900);
    return () => clearTimeout(t);
  }, [pathname, active]);
  return flash;
}

/**
 * Shared page frame. Normally: header, page, footer, and the Trade Cat bubble/drawer.
 * When Trade Cat is maximised the same site is docked on the right as the
 * "Live view" (no copy of the pages: what Trade Cat opens is the real page).
 */
export const Layout: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const tc = useTradeCat();
  const { user } = useAuth();
  const { getAppState, executeAppTool } = useCheckFlow();
  const { pathname } = useLocation();
  const frame = useRef<HTMLDivElement>(null);
  const full = tc.mode === 'full';
  const docked = full && tc.liveView;

  useScrollOnNavigate(frame, docked);
  const flash = useFlashOnNavigate(docked);

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  // Page behind a full-screen chat must not scroll.
  useEffect(() => {
    document.body.classList.toggle('tc-lock', full);
    return () => document.body.classList.remove('tc-lock');
  }, [full]);

  const shellClass = [
    'app-shell',
    full ? 'tc-full' : '',
    full && !tc.liveView ? 'tc-live-off' : '',
    full ? `tc-pane-${tc.mobilePane}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={shellClass}>
      {/* The site navbar is global: with Trade Cat maximized it spans the top, above chat + website. */}
      {full && <SiteHeader />}
      <div className={`site-frame ${flash ? 'is-flash' : ''}`} ref={frame}>
        {docked && (
          <div className="tc-live-bar">
            <button type="button" className="tc-live-back" onClick={() => tc.setMobilePane('chat')}>
              <MessageCircle size={15} aria-hidden="true" />
              {lang === 'bn' ? 'চ্যাটে ফিরুন' : 'Back to chat'}
            </button>
          </div>
        )}
        {!full && <SiteHeader />}
        <main className="site-main">
          {/* key: replay the page entrance animation on every route change */}
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
        <SiteFooter />
      </div>
      {/* Trade Cat is only for signed-in users; guests never see the cat tab. */}
      {user && (
        <TradeCatChat
          lang={lang}
          onLangChange={setLang}
          mode={tc.mode}
          onModeChange={tc.setMode}
          liveView={tc.liveView}
          onLiveViewChange={tc.setLiveView}
          mobilePane={tc.mobilePane}
          onMobilePaneChange={tc.setMobilePane}
          getAppState={getAppState}
          executeAppTool={executeAppTool}
        />
      )}
    </div>
  );
};
