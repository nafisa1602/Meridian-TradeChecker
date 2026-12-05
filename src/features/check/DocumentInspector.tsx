import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Files,
  Landmark,
  Shield,
} from 'lucide-react';
import { Copy, Lang } from '../../i18n/copy';
import { SEED_SHIPMENT, TARIFF_CANDIDATES } from '../../data/seedShipment';

export type InspectorTab = 'hs' | 'lc' | 'all';

interface DocumentInspectorProps {
  lang: Lang;
  copy: Copy;
  activeTab: InspectorTab;
  onChangeTab: (tab: InspectorTab) => void;
  isApproved: boolean;
  lcFixMode: 'invoice' | 'amendment';
}

export const DocumentInspector: React.FC<DocumentInspectorProps> = ({
  lang,
  copy,
  activeTab,
  onChangeTab,
  isApproved,
  lcFixMode,
}) => {
  const [showSafeguards, setShowSafeguards] = useState(false);
  const activeHs = isApproved ? SEED_SHIPMENT.invoice.correctedHs : SEED_SHIPMENT.invoice.declaredHs;
  const activeFob =
    isApproved && lcFixMode === 'invoice'
      ? SEED_SHIPMENT.invoice.correctedFob
      : SEED_SHIPMENT.invoice.declaredFob;

  const formatUsd = (val: number) =>
    `USD ${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <section className="inspector-section" aria-label="Side-by-Side Document Inspector">
      <div className="inspector-toolbar">
        <div>
          <h2 style={{ margin: 0, fontSize: '22px' }}>{copy.inspectorTitle}</h2>
          <p style={{ margin: '2px 0 0', fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
            {copy.inspectorSubtitle}
          </p>
        </div>

        <div className="inspector-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hs'}
            className={`inspector-tab ${activeTab === 'hs' ? 'is-active' : ''}`}
            onClick={() => onChangeTab('hs')}
          >
            <BookOpen size={15} />
            {copy.tabHsCheck}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'lc'}
            className={`inspector-tab ${activeTab === 'lc' ? 'is-active' : ''}`}
            onClick={() => onChangeTab('lc')}
          >
            <Landmark size={15} />
            {copy.tabLcCheck}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`inspector-tab ${activeTab === 'all' ? 'is-active' : ''}`}
            onClick={() => onChangeTab('all')}
          >
            <Files size={15} />
            {copy.tabAllDocs}
          </button>
        </div>
      </div>

      {activeTab === 'hs' && (
        <div className="split-docs">
          {/* Left Sheet: Commercial Invoice + EXP */}
          <article className="doc-sheet">
            <div className="doc-sheet-head">
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>
                  {lang === 'en' ? 'Commercial Invoice & EXP' : 'কমার্শিয়াল ইনভয়েস ও EXP'}
                </div>
                <div className="font-mono" style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                  {SEED_SHIPMENT.invoice.ref} · {SEED_SHIPMENT.exp.ref}
                </div>
              </div>
              <span className={`ink-stamp ${isApproved ? 'ink-stamp--teal' : 'ink-stamp--crimson'}`}>
                {isApproved ? 'MATCHED' : 'MISMATCH'}
              </span>
            </div>

            <div className="doc-sheet-body">
              <div className="doc-field-row">
                <span className="doc-field-label">{lang === 'en' ? 'Exporter' : 'রপ্তানিকারক'}</span>
                <span className="doc-field-value">{SEED_SHIPMENT.exporter}</span>
              </div>
              <div className="doc-field-row doc-field-row--highlight-amber">
                <span className="doc-field-label">
                  {lang === 'en' ? 'Description of Goods' : 'পণ্যের বিবরণ'}
                </span>
                <span className="doc-field-value">{SEED_SHIPMENT.goods}</span>
              </div>
              <div
                className={`doc-field-row ${
                  isApproved ? 'doc-field-row--highlight-teal' : 'doc-field-row--highlight-red'
                }`}
              >
                <span className="doc-field-label">
                  {lang === 'en' ? 'Invoice Declared HS Code' : 'ইনভয়েস HS কোড'}
                </span>
                <span className="doc-field-value">
                  {activeHs}{' '}
                  <span style={{ fontSize: '11.5px', fontWeight: 500 }}>
                    ({isApproved ? 'Ch. 61 — Knitted' : 'Ch. 62 — Woven'})
                  </span>
                </span>
              </div>
              <div
                className={`doc-field-row ${
                  isApproved ? 'doc-field-row--highlight-teal' : 'doc-field-row--highlight-red'
                }`}
              >
                <span className="doc-field-label">
                  {lang === 'en' ? 'EXP Declared HS Code' : 'EXP ঘোষিত HS কোড'}
                </span>
                <span className="doc-field-value">{activeHs}</span>
              </div>
              <div className="doc-field-row">
                <span className="doc-field-label">{lang === 'en' ? 'Quantity' : 'পরিমাণ'}</span>
                <span className="doc-field-value">{SEED_SHIPMENT.quantity}</span>
              </div>
            </div>
          </article>

          {/* Right Sheet: BD Tariff Schedule + Bond Licence */}
          <article className="doc-sheet">
            <div className="doc-sheet-head">
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>
                  {lang === 'en'
                    ? 'Bangladesh Tariff Schedule & Bond Licence'
                    : 'বাংলাদেশ ট্যারিফ শিডিউল ও বন্ড লাইসেন্স'}
                </div>
                <div className="font-mono" style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                  Ch. 61–62 · Bond {SEED_SHIPMENT.bond.ref}
                </div>
              </div>
              <span className={`ink-stamp ${isApproved ? 'ink-stamp--teal' : 'ink-stamp--amber'}`}>
                {isApproved ? 'VERIFIED' : 'TARIFF CHECK'}
              </span>
            </div>

            <div className="doc-sheet-body">
              <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                {lang === 'en'
                  ? 'Top-3 Official Tariff Schedule Matches'
                  : 'সরকারি ট্যারিফ শিডিউলের সেরা ৩টি কোড'}
              </div>

              {TARIFF_CANDIDATES.map((item) => {
                const isRec = item.recommended;
                return (
                  <div
                    key={item.code}
                    style={{
                      padding: '9px 11px',
                      borderRadius: '7px',
                      border: isRec
                        ? '1.5px solid var(--accent-teal-border)'
                        : '1px solid var(--border-hairline)',
                      background: isRec ? 'var(--accent-teal-bg)' : 'var(--surface-folio)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <span className="font-mono" style={{ fontWeight: 700, fontSize: '13.5px' }}>
                        {item.code}
                      </span>
                      <span className="font-mono" style={{ fontSize: '11.5px', color: 'var(--ink-secondary)' }}>
                        {item.chapter}
                      </span>
                    </div>
                    <div style={{ fontSize: '12.5px', marginTop: '2px' }}>{item.description}</div>
                    <div
                      style={{
                        fontSize: '11.5px',
                        marginTop: '3px',
                        fontWeight: 600,
                        color: isRec ? 'var(--accent-teal)' : 'var(--ink-secondary)',
                      }}
                    >
                      {item.matchNote}
                    </div>
                  </div>
                );
              })}

              <div
                className={`doc-field-row ${
                  isApproved ? 'doc-field-row--highlight-teal' : 'doc-field-row--highlight-red'
                }`}
              >
                <span className="doc-field-label">
                  {lang === 'en'
                    ? `Bond Licence (${SEED_SHIPMENT.bond.ref}) Authorized`
                    : `বন্ড লাইসেন্স (${SEED_SHIPMENT.bond.ref}) অনুমোদিত`}
                </span>
                <span className="doc-field-value">
                  {SEED_SHIPMENT.bond.authorizedHeadings.join(', ')}
                </span>
              </div>

              <div
                className={`callout-banner ${
                  isApproved ? 'callout-banner--teal' : 'callout-banner--crimson'
                }`}
              >
                {isApproved ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                <span>{isApproved ? copy.bondMatchedCallout : copy.bondMismatchCallout}</span>
              </div>
            </div>
          </article>
        </div>
      )}

      {activeTab === 'lc' && (
        <div className="split-docs">
          {/* Left Sheet: Commercial Invoice */}
          <article className="doc-sheet">
            <div className="doc-sheet-head">
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>
                  {lang === 'en' ? 'Commercial Invoice' : 'কমার্শিয়াল ইনভয়েস'}
                </div>
                <div className="font-mono" style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                  {SEED_SHIPMENT.invoice.ref}
                </div>
              </div>
              <span className={`ink-stamp ${isApproved ? 'ink-stamp--teal' : 'ink-stamp--crimson'}`}>
                {isApproved ? 'ALIGNED' : 'OVER CAP'}
              </span>
            </div>

            <div className="doc-sheet-body">
              <div className="doc-field-row">
                <span className="doc-field-label">{lang === 'en' ? 'Exporter' : 'রপ্তানিকারক'}</span>
                <span className="doc-field-value">{SEED_SHIPMENT.exporter}</span>
              </div>
              <div className="doc-field-row">
                <span className="doc-field-label">{lang === 'en' ? 'Buyer' : 'ক্রেতা'}</span>
                <span className="doc-field-value">{SEED_SHIPMENT.buyer}</span>
              </div>
              <div className="doc-field-row">
                <span className="doc-field-label">{lang === 'en' ? 'Goods' : 'পণ্য'}</span>
                <span className="doc-field-value">{SEED_SHIPMENT.goods}</span>
              </div>
              <div
                className={`doc-field-row ${
                  isApproved ? 'doc-field-row--highlight-teal' : 'doc-field-row--highlight-red'
                }`}
              >
                <span className="doc-field-label">
                  {lang === 'en' ? 'Total FOB Value' : 'মোট FOB মূল্য'}
                </span>
                <span className="doc-field-value">{formatUsd(activeFob)}</span>
              </div>

              <div
                className={`callout-banner ${
                  isApproved ? 'callout-banner--teal' : 'callout-banner--crimson'
                }`}
              >
                {isApproved ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                <span>
                  {isApproved
                    ? lcFixMode === 'amendment'
                      ? lang === 'en'
                        ? 'LC AMENDMENT LETTER DRAFTED (+$250)'
                        : 'এলসি সংশোধনের খসড়া চিঠি প্রস্তুত (+$২৫০)'
                      : copy.lcMatchedCallout
                    : copy.overLcCallout}
                </span>
              </div>
            </div>
          </article>

          {/* Right Sheet: MT700 LC */}
          <article className="doc-sheet">
            <div className="doc-sheet-head">
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>
                  {lang === 'en' ? 'Letter of Credit (MT700)' : 'লেটার অব ক্রেডিট (MT700)'}
                </div>
                <div className="font-mono" style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                  LC {SEED_SHIPMENT.lc.ref}
                </div>
              </div>
              <span className="ink-stamp ink-stamp--teal">SWIFT MT700</span>
            </div>

            <div className="doc-sheet-body">
              <div className="doc-field-row">
                <span className="doc-field-label">Field 40A</span>
                <span className="doc-field-value">{SEED_SHIPMENT.lc.field40A}</span>
              </div>
              <div className="doc-field-row">
                <span className="doc-field-label">Field 45A (Goods)</span>
                <span className="doc-field-value">{SEED_SHIPMENT.lc.field45A}</span>
              </div>
              <div className="doc-field-row">
                <span className="doc-field-label">Port of Loading</span>
                <span className="doc-field-value">{SEED_SHIPMENT.lc.portOfLoading}</span>
              </div>
              <div className="doc-field-row doc-field-row--highlight-amber">
                <span className="doc-field-label">Field 39A (Tolerance)</span>
                <span className="doc-field-value">{SEED_SHIPMENT.lc.tolerance}</span>
              </div>
              <div
                className={`doc-field-row ${
                  isApproved ? 'doc-field-row--highlight-teal' : 'doc-field-row--highlight-red'
                }`}
              >
                <span className="doc-field-label">Field 32B (Max Amount)</span>
                <span className="doc-field-value">{formatUsd(SEED_SHIPMENT.lc.maxAmount)}</span>
              </div>
            </div>
          </article>
        </div>
      )}

      {activeTab === 'all' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px',
          }}
        >
          {[
            {
              title: '1. LC (MT700)',
              ref: SEED_SHIPMENT.lc.ref,
              lines: [
                `Max: ${formatUsd(SEED_SHIPMENT.lc.maxAmount)}`,
                `Tolerance: ${SEED_SHIPMENT.lc.tolerance}`,
                `Port: ${SEED_SHIPMENT.lc.portOfLoading}`,
              ],
              ok: true,
            },
            {
              title: '2. Commercial Invoice',
              ref: SEED_SHIPMENT.invoice.ref,
              lines: [
                `HS: ${activeHs}`,
                `FOB: ${formatUsd(activeFob)}`,
                `Goods: ${SEED_SHIPMENT.goods}`,
              ],
              ok: isApproved,
            },
            {
              title: '3. Packing List',
              ref: `PL-${SEED_SHIPMENT.shipmentId}`,
              lines: [SEED_SHIPMENT.quantity, SEED_SHIPMENT.weight, `Exporter: ${SEED_SHIPMENT.exporter}`],
              ok: true,
            },
            {
              title: '4. Export Permit (EXP)',
              ref: SEED_SHIPMENT.exp.ref,
              lines: [`HS: ${activeHs}`, `Value: ${formatUsd(activeFob)}`],
              ok: isApproved,
            },
            {
              title: '5. Bond Licence',
              ref: SEED_SHIPMENT.bond.ref,
              lines: [`Authorized: ${SEED_SHIPMENT.bond.authorizedHeadings.join(', ')}`],
              ok: isApproved,
            },
          ].map((doc) => (
            <div key={doc.title} className="doc-sheet" style={{ padding: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '14px' }}>{doc.title}</strong>
                {doc.ok ? (
                  <FileCheck2 size={16} color="var(--accent-teal)" />
                ) : (
                  <AlertTriangle size={16} color="var(--accent-crimson)" />
                )}
              </div>
              <div className="font-mono" style={{ fontSize: '12px', color: 'var(--ink-muted)', marginTop: '2px' }}>
                {doc.ref}
              </div>
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {doc.lines.map((line) => (
                  <div key={line} className="font-mono" style={{ fontSize: '12px', color: 'var(--ink-primary)' }}>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4 Built-in Customs Safeguards (collapsible so the screen stays calm) */}
      <div style={{ marginTop: '4px' }}>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setShowSafeguards((prev) => !prev)}
          aria-expanded={showSafeguards}
        >
          <Shield size={15} color="var(--accent-teal)" />
          <span>{showSafeguards ? copy.toggleSafeguardsHide : copy.toggleSafeguardsShow}</span>
          {showSafeguards ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>

        {showSafeguards && (
          <div className="safeguards-grid" style={{ marginTop: '12px' }}>
            {copy.safeguards.map((sg, idx) => (
              <div key={sg.title} className="safeguard-card">
                <span className="safeguard-num">Safeguard 0{idx + 1}</span>
                <strong style={{ fontSize: '13.5px', color: 'var(--ink-primary)' }}>{sg.title}</strong>
                <span style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>{sg.desc}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
