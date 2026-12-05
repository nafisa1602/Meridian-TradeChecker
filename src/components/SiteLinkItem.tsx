import React from 'react';
import { Link } from 'react-router-dom';
import { SiteLink } from '../i18n/siteCopy';
import { useTradeCat } from '../context/TradeCatContext';
import { useCheckFlow } from '../context/CheckFlowContext';

/** Renders a copy-defined link: a router <Link> for routes, a button for app actions. */
export const SiteLinkItem: React.FC<{ link: SiteLink; className?: string; onDone?: () => void }> = ({
  link,
  className,
  onDone,
}) => {
  const { openChat } = useTradeCat();
  const { startDemo, startUpload } = useCheckFlow();

  if (link.to) {
    return (
      <Link to={link.to} className={className} onClick={onDone}>
        {link.label}
      </Link>
    );
  }

  const run = { chat: openChat, sample: startDemo, upload: startUpload }[link.action ?? 'chat'];
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onDone?.();
        run();
      }}
    >
      {link.label}
    </button>
  );
};
