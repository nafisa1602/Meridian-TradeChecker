import React from 'react';
import { AlertOctagon, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Copy, Lang } from '../../i18n/copy';
import { SEED_SHIPMENT } from '../../data/seedShipment';

export type FlagId = 'hs' | 'lc';

interface VerdictDashboardProps {
  lang: Lang;
  copy: Copy;
  isApproved: boolean;
  selectedFlag: FlagId;
  onSelectFlag: (flag: FlagId) => void;
}

export const VerdictDashboard: React.FC<VerdictDashboardProps> = ({
  lang,
  copy,
  isApproved,
  selectedFlag,
  onSelectFlag,
}) => {
  const verdictClass = isApproved ? 'traffic-badge--green' : 'traffic-badge--red';
  const verdictText = isApproved ? copy.verdictReady : copy.verdictLikelyRejected;

  return (
    <section className="verdict-grid" aria-label="Verification Verdict">
      {/* Left: Traffic-light verdict + Numbered Review List */}
      <div className="paper-sheet verdict-card">
        <div className="verdict-header">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className={`traffic-badge ${verdictClass}`}>
                <span className="traffic-dot" />
                {verdictText}
              </span>
              {isApproved && <span className="ink-stamp ink-stamp--teal">{copy.approvedStamp}</span>}
            </div>
            <h2 style={{ margin: 0, fontSize: '23px', lineHeight: 1.25 }}>
              {isApproved ? copy.reviewHeaderResolved : copy.reviewHeader}
            </h2>
          </div>
        </div>

        <div className="shipment-meta-strip">
          <span>
            {lang === 'en' ? 'Shipment' : 'শিপমেন্ট'}:{' '}
            <strong className="font-mono">{SEED_SHIPMENT.shipmentId}</strong>
          </span>
          <span>
            {lang === 'en' ? 'Goods' : 'পণ্য'}: <strong>{SEED_SHIPMENT.goods}</strong>
          </span>
          <span>
            {lang === 'en' ? 'Qty' : 'পরিমাণ'}:{' '}
            <strong className="font-mono">{SEED_SHIPMENT.quantity}</strong>
          </span>
          <span>
            {lang === 'en' ? 'Weight' : 'ওজন'}:{' '}
            <strong className="font-mono">{SEED_SHIPMENT.weight}</strong>
          </span>
        </div>

        <div className="review-list">
          <button
            type="button"
            className={`flag-item ${selectedFlag === 'hs' ? 'is-selected' : ''} ${
              isApproved ? 'is-resolved' : ''
            }`}
            onClick={() => onSelectFlag('hs')}
          >
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              {isApproved ? (
                <CheckCircle2
                  size={20}
                  color="var(--accent-teal)"
                  style={{ flexShrink: 0, marginTop: '2px' }}
                />
              ) : (
                <AlertOctagon
                  size={20}
                  color="var(--accent-crimson)"
                  style={{ flexShrink: 0, marginTop: '2px' }}
                />
              )}
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--ink-primary)' }}>
                  {copy.flag1Title}
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '3px' }}>
                  {copy.flag1Detail}
                </div>
                <span className="flag-code-chip">
                  {isApproved ? '6105.10 ✓ (Bond 6105)' : '6205.20 → 6105.10'}
                </span>
              </div>
            </div>
            <ArrowRight size={17} color="var(--ink-muted)" style={{ flexShrink: 0, marginTop: '4px' }} />
          </button>

          <button
            type="button"
            className={`flag-item ${selectedFlag === 'lc' ? 'is-selected' : ''} ${
              isApproved ? 'is-resolved' : ''
            }`}
            onClick={() => onSelectFlag('lc')}
          >
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              {isApproved ? (
                <CheckCircle2
                  size={20}
                  color="var(--accent-teal)"
                  style={{ flexShrink: 0, marginTop: '2px' }}
                />
              ) : (
                <AlertOctagon
                  size={20}
                  color="var(--accent-crimson)"
                  style={{ flexShrink: 0, marginTop: '2px' }}
                />
              )}
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--ink-primary)' }}>
                  {copy.flag2Title}
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '3px' }}>
                  {copy.flag2Detail}
                </div>
                <span className="flag-code-chip">
                  {isApproved ? '$48,000 = $48,000 ✓' : '$48,250 ≠ $48,000 (+$250)'}
                </span>
              </div>
            </div>
            <ArrowRight size={17} color="var(--ink-muted)" style={{ flexShrink: 0, marginTop: '4px' }} />
          </button>
        </div>
      </div>

      {/* Right: Money-at-Risk Meter */}
      <div className="paper-sheet risk-meter-card">
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}
          >
            <span
              style={{
                fontSize: '12.5px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--ink-secondary)',
              }}
            >
              {isApproved ? copy.moneySavedTitle : copy.moneyAtRiskTitle}
            </span>
            <ShieldCheck
              size={18}
              color={isApproved ? 'var(--accent-teal)' : 'var(--accent-crimson)'}
            />
          </div>

          <div
            className={`risk-amount ${
              isApproved ? 'risk-amount--teal' : 'risk-amount--crimson'
            }`}
            style={{ marginTop: '10px' }}
          >
            {isApproved ? '≈ ৳45,000 ' : '≈ ৳45,000'}
            {isApproved && (
              <span style={{ fontSize: '15px', fontWeight: 600 }}>
                {lang === 'en' ? 'saved' : 'সুরক্ষিত'}
              </span>
            )}
          </div>

          <p style={{ margin: '6px 0 14px', fontSize: '13px', color: 'var(--ink-secondary)' }}>
            {isApproved ? copy.riskSavedHelper : copy.riskHelper}
          </p>

          <div className="risk-bar-track" aria-hidden="true">
            <div
              className="risk-bar-fill"
              style={{
                width: isApproved ? '100%' : '78%',
                backgroundColor: isApproved ? 'var(--accent-teal)' : 'var(--accent-crimson)',
              }}
            />
          </div>
        </div>

        <div className="risk-breakdown">
          <div className="risk-stat">
            <div className="risk-stat-label">{copy.bankFeeRisk}</div>
            <div className="risk-stat-val">
              {isApproved ? '৳0 (Saved ৳15,000)' : '≈ ৳15,000'}
            </div>
          </div>
          <div className="risk-stat">
            <div className="risk-stat-label">{copy.customsRisk}</div>
            <div className="risk-stat-val">
              {isApproved ? '৳0 (Saved ৳30,000)' : '≈ ৳30,000'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
