import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const TAB_CLASSES = ['how-tab--ochre', 'how-tab--terracotta', 'how-tab--emerald'];

export const HowItWorksPage: React.FC = () => {
  const { site: c } = useLanguage();
  const { user } = useAuth();

  return (
    <div className="home">
      <PageHeader {...c.pages.how} />

      <section id="steps" className="home-wrap home-section">
        <h2 className="font-serif section-title">{c.how.title}</h2>
        <div className="how-strip">
          {c.how.steps.map((step, idx) => (
            <article key={step.title} className={`how-card how-card--${idx + 1}`}>
              <span className={`how-tab ${TAB_CLASSES[idx]}`}>{c.how.stepLabel(idx + 1)}</span>
              <h3 className="font-serif" style={{ margin: '6px 0', fontSize: '21px' }}>
                {step.title}
              </h3>
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--ink-secondary)' }}>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="who" className="home-wrap home-section">
        <h2 className="font-serif section-title">{c.who.title}</h2>
        <div className="card-grid">
          {c.who.cards.map((card) => (
            <article key={card.title} className="home-card home-card--plain">
              <div className="home-card-body">
                <h3 className="font-serif">
                  <BadgeCheck size={20} /> {card.title}
                </h3>
                <ul className="check-list">
                  {card.points.map((p) => (
                    <li key={p}>
                      <CheckCircle2 size={16} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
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
