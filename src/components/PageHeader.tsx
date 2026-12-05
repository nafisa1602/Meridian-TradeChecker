import React from 'react';

/** Paper title band at the top of each inner page. */
export const PageHeader: React.FC<{ eyebrow: string; title: string; intro: string }> = ({
  eyebrow,
  title,
  intro,
}) => (
  <header className="page-header">
    <div className="home-wrap">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="font-serif page-title">{title}</h1>
      <p className="section-intro">{intro}</p>
    </div>
  </header>
);
