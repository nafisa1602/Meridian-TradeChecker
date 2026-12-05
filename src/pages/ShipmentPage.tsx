import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { shipmentDetail } from '../data/demoShipments';

/** /shipments/:id: read-only details of a past (approved) shipment. Signed-in only. */
export const ShipmentPage: React.FC = () => {
  const { id = '' } = useParams();
  const { site, lang } = useLanguage();
  const t = site.dashboard;
  const d = t.detail;
  const { user } = useAuth();

  if (!user) return <Navigate to="/sign-in" state={{ from: `/shipments/${id}` }} replace />;

  const s = shipmentDetail(user, id);
  const locale = lang === 'bn' ? 'bn-BD' : 'en-GB';
  const date = (iso: string) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  const num = (n: number) => n.toLocaleString(locale);
  const usd = (n: number) => `USD ${num(n)}`;

  const back = (
    <Link to="/dashboard" className="ship-back">
      <ArrowLeft size={16} aria-hidden="true" />
      {d.back}
    </Link>
  );

  if (!s) {
    return (
      <div className="dash-page">
        <div className="home-wrap">
          {back}
          <p className="ship-missing">{d.notFound}</p>
        </div>
      </div>
    );
  }

  const facts: [string, string][] = [
    [d.buyer, s.buyer],
    [d.quantity, `${num(s.qty)} ${t.pcs}`],
    [d.hsCode, s.hsCode],
    [d.invoice, usd(s.invoiceUsd)],
    [d.lcLimit, `${usd(s.lcUsd)} · ${s.lcNo}`],
    [d.approvedOn, date(s.approvedOn)],
  ];

  return (
    <div className="dash-page">
      <div className="home-wrap">
        {back}

        <header className="ship-head">
          <div>
            <p className="ship-id">{s.id}</p>
            <h1 className="font-serif ship-title">{s.goods[lang]}</h1>
          </div>
          <span className={`dash-status dash-status--${s.status}`}>
            <span className="dash-dot" aria-hidden="true" />
            {t.status[s.status]}
          </span>
        </header>

        <div className="ship-grid">
          <dl className="ship-card ship-facts">
            {facts.map(([label, value]) => (
              <div key={label} className="ship-fact">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="ship-side">
            <section className="ship-card" aria-labelledby="ship-papers">
              <h2 id="ship-papers" className="dash-list-title">
                {d.papersTitle}
              </h2>
              <ul className="ship-papers">
                {s.papers.map((p) => (
                  <li key={p}>
                    <span>{d.papers[p]}</span>
                    <span className="ship-ok">
                      <Check size={15} aria-hidden="true" />
                      {d.paperOk}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="ship-card" aria-labelledby="ship-fixes">
              <h2 id="ship-fixes" className="dash-list-title">
                {d.fixesTitle}
              </h2>
              {s.fixes.length === 0 ? (
                <p className="ship-none">{d.noFixes}</p>
              ) : (
                <ul className="ship-fixes">
                  {s.fixes.map((f) => (
                    <li key={f.en}>{f[lang]}</li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
