import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Landmark, ScanSearch, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useTradeCat } from '../context/TradeCatContext';
import { useCheckFlow } from '../context/CheckFlowContext';

const CHECK_ICONS = [ScanSearch, Landmark, ShieldCheck];
const BANK_TAGS = ['Bank', 'ব্যাংক'];

export const WhatWeCheckPage: React.FC = () => {
  const { site: c } = useLanguage();
  const { user } = useAuth();
  const { openChat } = useTradeCat();
  const { startDemo } = useCheckFlow();

  return (
    <div className="home">
      <PageHeader {...c.pages.checks} />

      <section id="problems" className="home-wrap home-section">
        <div className="section-head">
          <h2 className="font-serif section-title">{c.problems.title}</h2>
          <Link to="/what-we-check#checks" className="link-btn">
            {c.problems.seeAll} →
          </Link>
        </div>
        <div className="tile-row">
          {c.problems.tiles.map((tile, i) => (
            <article key={tile.title} className={`problem-tile problem-tile--${i % 2 ? 'b' : 'a'}`}>
              <AlertTriangle size={18} className="problem-icon" />
              <h3>{tile.title}</h3>
              <span className={`tile-tag ${BANK_TAGS.includes(tile.tag) ? 'is-bank' : ''}`}>{tile.tag}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="checks" className="home-wrap home-section">
        <h2 className="font-serif section-title">{c.checks.title}</h2>
        <p className="section-intro">{c.checks.intro}</p>
        <div className="card-grid">
          {c.checks.cards.map((card, i) => {
            const Icon = CHECK_ICONS[i];
            return (
              <article key={card.title} className="home-card">
                <div className={`home-card-art home-card-art--${card.tone}`}>
                  <span className="art-sheet art-sheet--back" />
                  <span className="art-sheet art-sheet--front">
                    <Icon size={30} />
                  </span>
                </div>
                <div className="home-card-body">
                  <h3 className="font-serif">{card.title}</h3>
                  <p>{card.desc}</p>
                  <div className="home-card-links">
                    <button type="button" className="link-btn" onClick={startDemo}>
                      {c.checks.trySample} →
                    </button>
                    <button type="button" className="link-btn" onClick={openChat}>
                      {c.checks.askCat} →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {/* Start a check is for signed-in users only. */}
        {user && (
          <div className="page-next">
            <Link to="/check" className="btn-primary hero-btn">
              {c.navStart}
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};
