// Material-style touch ripple for the whole site. One listener on the document:
// any element matching RIPPLE_TARGETS gets a ripple from the pointer position.
// Skipped for disabled controls and when the user prefers reduced motion.

const RIPPLE_TARGETS = [
  '.btn-primary',
  '.btn-secondary',
  '.home-nav-tab',
  '.home-nav-menu-btn',
  '.nav-auth-signin',
  '.account-btn',
  '.account-item',
  '.account-lang button',
  '.lang-btn',
  '.chat-lang button',
  '.mega-group a',
  '.mega-group button',
  '.step-pill',
  '.auth-reveal',
  '.tc-ctrl',
  '.tc-new-chat',
  '.tc-chat-item',
  '.tc-hero-card',
  '.tc-mobile-tabs button',
  '.tc-live-back',
  '.chat-chip',
  '.chat-icon-btn',
  '.home-footer ul a',
].join(', ');

const MIN_VISIBLE_MS = 320;

export function installRipple(): void {
  if (typeof document === 'undefined') return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || reduce.matches) return;
    const host = (event.target as Element | null)?.closest<HTMLElement>(RIPPLE_TARGETS);
    if (!host || host.matches(':disabled, [aria-disabled="true"]')) return;

    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    host.classList.add('md-ripple-host');

    const rect = host.getBoundingClientRect();
    const size = Math.hypot(rect.width, rect.height) * 2;
    const ripple = document.createElement('span');
    ripple.className = 'md-ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    host.appendChild(ripple);

    const born = performance.now();
    const release = () => {
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - born));
      setTimeout(() => {
        ripple.classList.add('is-out');
        setTimeout(() => ripple.remove(), 450);
      }, wait);
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
  });
}
