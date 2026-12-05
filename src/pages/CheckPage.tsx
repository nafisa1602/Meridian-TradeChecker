import React from 'react';
import { AlertTriangle, FileCheck, FileUp } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';
import { useCheckFlow } from '../context/CheckFlowContext';

/** /check: choose the sample shipment or start uploading your own 5 papers. */
export const CheckPage: React.FC = () => {
  const { site } = useLanguage();
  const { startDemo, startUpload } = useCheckFlow();
  const s = site.start;

  return (
    <div className="home">
      <PageHeader {...site.pages.check} />

      <section className="home-wrap home-section action-section" aria-label={s.title}>
        <div className="intro-options-grid">
          <div className="case-file-card">
            <span className="case-file-tag">
              <AlertTriangle size={13} />
              {s.demoTag}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="intro-option-icon intro-option-icon--teal">
                <FileCheck size={22} />
              </div>
              <h2 className="font-serif" style={{ margin: 0, fontSize: '22px', fontWeight: 400 }}>
                {s.demoTitle}
              </h2>
            </div>
            <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--ink-secondary)', flex: 1 }}>{s.demoDesc}</p>
            <button type="button" className="btn-primary" style={{ alignSelf: 'flex-start' }} onClick={startDemo}>
              {s.demoBtn}
            </button>
          </div>

          <div className="drop-tray-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="intro-option-icon intro-option-icon--amber">
                <FileUp size={22} />
              </div>
              <h2 className="font-serif" style={{ margin: 0, fontSize: '22px', fontWeight: 400 }}>
                {s.uploadTitle}
              </h2>
            </div>
            <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--ink-secondary)' }}>{s.uploadDesc}</p>
            <div className="drop-tray-inner">
              {s.docs.map((doc) => (
                <span key={doc} className="doc-chip">
                  {doc}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="btn-secondary"
              style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
              onClick={startUpload}
            >
              {s.uploadBtn}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
