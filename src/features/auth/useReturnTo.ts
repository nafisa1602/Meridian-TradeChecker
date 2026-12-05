import { useLocation } from 'react-router-dom';

/**
 * Where to go after signing in or up: back to the page that sent the user here
 * (passed as Link state `{ from }`), otherwise /dashboard. Also returns the state to
 * forward when switching between the sign-in and sign-up pages.
 */
export function useReturnTo(): { returnTo: string; state: unknown } {
  const state = useLocation().state as { from?: string } | null;
  const from = state?.from;
  return { returnTo: from && !from.startsWith('/sign-') ? from : '/dashboard', state };
}
