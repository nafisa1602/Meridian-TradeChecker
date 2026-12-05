import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

/** closed = the cat tab, drawer = side panel, full = full-page chat + live view. */
export type TradeCatMode = 'closed' | 'drawer' | 'full';
/** On phones the full page shows one pane at a time. */
export type TradeCatPane = 'chat' | 'live';

interface TradeCatValue {
  mode: TradeCatMode;
  setMode: (mode: TradeCatMode) => void;
  /** Full page: show the live website next to the chat. */
  liveView: boolean;
  setLiveView: (on: boolean) => void;
  mobilePane: TradeCatPane;
  setMobilePane: (pane: TradeCatPane) => void;
  // Older open/close API, used by buttons around the site.
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  /** Signed in: opens the drawer. Guest: goes to sign in, then opens the chat once signed in. */
  openChat: () => void;
}

const TradeCatContext = createContext<TradeCatValue | null>(null);

type ViewTransitionDoc = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

/**
 * Run a state change as a View Transition, so the Trade Cat panel morphs
 * between bubble, drawer and full page (CSS: view-transition-name: tradecat).
 * Falls back to an instant change when the browser can't, or the user asked
 * for reduced motion.
 */
function morph(update: () => void) {
  const doc = document as ViewTransitionDoc;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!doc.startViewTransition || reduce) {
    update();
    return;
  }
  doc.startViewTransition(() => flushSync(update));
}

if (typeof document !== 'undefined' && !(document as ViewTransitionDoc).startViewTransition) {
  document.documentElement.classList.add('no-vt');
}

export const TradeCatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeNow] = useState<TradeCatMode>('closed');
  const [liveView, setLiveViewNow] = useState(true);

  const setMode = (next: TradeCatMode) => {
    if (next !== mode) morph(() => setModeNow(next));
  };
  const setLiveView = (on: boolean) => morph(() => setLiveViewNow(on));
  const [mobilePane, setMobilePane] = useState<TradeCatPane>('chat');

  // Trade Cat is for signed-in users only. Guests who ask for it are sent to
  // sign in; they land on the dashboard and the chat opens by itself.
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const openAfterSignIn = useRef(false);

  useEffect(() => {
    if (!user) {
      setModeNow('closed');
      // Left the sign-in pages without signing in: forget the request.
      if (!pathname.startsWith('/sign-')) openAfterSignIn.current = false;
    } else if (openAfterSignIn.current) {
      openAfterSignIn.current = false;
      setModeNow('drawer');
    }
  }, [user, pathname]);

  const openChat = () => {
    if (!user) {
      openAfterSignIn.current = true;
      // No return page: after signing in they land on the dashboard with the chat open.
      if (!pathname.startsWith('/sign-')) navigate('/sign-in');
      return;
    }
    if (mode === 'closed') setMode('drawer');
  };

  return (
    <TradeCatContext.Provider
      value={{
        mode,
        setMode,
        liveView,
        setLiveView,
        mobilePane,
        setMobilePane,
        isOpen: mode !== 'closed',
        setOpen: (open) => (open ? openChat() : setMode('closed')),
        openChat,
      }}
    >
      {children}
    </TradeCatContext.Provider>
  );
};

export function useTradeCat(): TradeCatValue {
  const value = useContext(TradeCatContext);
  if (!value) throw new Error('useTradeCat must be used inside TradeCatProvider');
  return value;
}
