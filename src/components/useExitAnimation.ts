import { useEffect, useState } from 'react';

/** Must match the closing animation length in styles/motion.css (--menu-out). */
export const MENU_EXIT_MS = 170;

/**
 * Keeps a popup mounted for a short moment after it closes, so it can play its
 * closing animation. `shown` = render it, `closing` = add the `is-closing` class.
 * With reduced motion it closes at once.
 */
export function useExitAnimation(open: boolean, ms = MENU_EXIT_MS): { shown: boolean; closing: boolean } {
  const [shown, setShown] = useState(open);

  useEffect(() => {
    if (open) {
      setShown(true);
      return;
    }
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShown(false);
      return;
    }
    const t = setTimeout(() => setShown(false), ms);
    return () => clearTimeout(t);
  }, [open, ms]);

  return { shown: open || shown, closing: !open && shown };
}
