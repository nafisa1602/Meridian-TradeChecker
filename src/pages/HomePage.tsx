import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PaperHarborScene } from '../components/PaperHarborScene';
import { useLanguage } from '../context/LanguageContext';
import { useCheckFlow } from '../context/CheckFlowContext';
import { useAuth } from '../context/AuthContext';

export const HomePage: React.FC = () => {
  const { site: c } = useLanguage();
  const { startDemo } = useCheckFlow();
  const { user } = useAuth();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  return (
    <div className="home">
      {/* Hero: full-width paper scene with a headline card and one button */}
      <section
        className="home-hero"
        aria-label="Intro"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setParallax({
            x: ((e.clientX - r.left) / r.width - 0.5) * 2,
            y: ((e.clientY - r.top) / r.height - 0.5) * 2,
          });
        }}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      >
        <PaperHarborScene parallax={parallax} />
        <div className="home-wrap home-hero-content">
          <div className="hero-card">
            <span className="eyebrow">{c.hero.eyebrow}</span>
            <h1 className="hero-title font-serif">{c.hero.title}</h1>
            <p className="hero-sub">{c.hero.sub}</p>
            <div className="hero-ctas">
              {/* One way in: new visitors sign up; signed-in users go to their dashboard. */}
              <Link to={user ? '/dashboard' : '/sign-up'} className="btn-primary hero-btn">
                {c.hero.startBtn}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key metrics */}
      <div className="home-wrap">
        <div className="facts-strip">
          {c.facts.map((f) => (
            <div key={f.label} className="fact">
              <span className="fact-value font-mono">{f.value}</span>
              <span className="fact-label">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Why it matters */}
      <section className="home-wrap home-section feature">
        <span className="eyebrow">{c.feature.eyebrow}</span>
        <h2 className="font-serif section-title">{c.feature.title}</h2>
        <p className="section-intro">{c.feature.body}</p>
        <button type="button" className="link-btn" onClick={startDemo}>
          {c.feature.link} →
        </button>
      </section>
    </div>
  );
};
