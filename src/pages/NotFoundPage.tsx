import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { site } = useLanguage();
  return (
    <div className="home">
      <PageHeader eyebrow="404" title={site.notFound.title} intro={site.notFound.body} />
      <div className="home-wrap page-next">
        <Link to="/" className="btn-primary hero-btn">
          {site.notFound.homeBtn}
        </Link>
      </div>
    </div>
  );
};
