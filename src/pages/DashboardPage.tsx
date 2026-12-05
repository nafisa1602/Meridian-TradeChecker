import React from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, FileCheck, MessageCircle, PackageOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useCheckFlow } from '../context/CheckFlowContext';
import { useTradeCat } from '../context/TradeCatContext';
import { dashboardRows, type DashboardRow } from '../data/demoShipments';

/** /dashboard: the signed-in user's home. Greeting, quick actions, shipment list. */
export const DashboardPage: React.FC = () => {
  const { site, lang } = useLanguage();
  const t = site.dashboard;
  const { user } = useAuth();
  const { isApproved, sampleLoaded, startDemo } = useCheckFlow();
  const { openChat } = useTradeCat();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/sign-in" state={{ from: '/dashboard' }} replace />;

  const rows = dashboardRows(user, isApproved);
  const locale = lang === 'bn' ? 'bn-BD' : 'en-GB';
  const formatDate = (iso: string) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString(locale, { day: 'numeric', month: 'short' });
  const formatQty = (n: number) => n.toLocaleString(locale);

  const open = (row: DashboardRow) => {
    if (!row.live) {
      navigate(`/shipments/${row.id}`);
      return;
    }
    // The live sample opens its real results. Loading the sample also opens that page.
    if (sampleLoaded) navigate('/check/verdict');
    else startDemo();
  };

  return (
    <div className="dash-page">
      <div className="home-wrap">
      <header className="dash-head">
        <div>
          <h1 className="font-serif dash-hello">
            {t.hello}, {user.name.split(' ')[0]}
          </h1>
          <p className="dash-sub">
            {[user.company, user.isDemo ? t.saved : ''].filter(Boolean).join(' · ')}
          </p>
        </div>
        <div className="dash-actions">
          <Link to="/check" className="btn-primary">
            <FileCheck size={17} aria-hidden="true" />
            {t.startCheck}
          </Link>
          <button type="button" className="btn-secondary dash-cat-btn" onClick={openChat}>
            <MessageCircle size={16} aria-hidden="true" />
            {t.askCat}
          </button>
        </div>
      </header>

      <section className="dash-list-wrap" aria-labelledby="dash-list-title">
        <h2 id="dash-list-title" className="dash-list-title">
          {t.listTitle}
        </h2>

        {rows.length === 0 ? (
          <div className="dash-empty">
            <PackageOpen size={30} aria-hidden="true" />
            <h3>{t.emptyTitle}</h3>
            <p>{t.emptyBody}</p>
            <Link to="/check" className="btn-primary">
              {t.startCheck}
            </Link>
          </div>
        ) : (
          <ul className="dash-list">
            {rows.map((row) => (
              <li key={row.id} className="dash-row">
                <span className="dash-id">{row.id}</span>
                <span className="dash-goods">
                  {row.goods[lang]}
                  <span className="dash-qty">
                    {formatQty(row.qty)} {t.pcs}
                  </span>
                </span>
                <span className="dash-date">{formatDate(row.date)}</span>
                <span className={`dash-status dash-status--${row.status}`}>
                  <span className="dash-dot" aria-hidden="true" />
                  {t.status[row.status]}
                </span>
                <span className="dash-open">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => open(row)}
                    aria-label={`${t.open} ${row.id}`}
                  >
                    {t.open}
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
      </div>
    </div>
  );
};
