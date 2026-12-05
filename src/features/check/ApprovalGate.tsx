import React from 'react';
import { CheckCircle2, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { Copy } from '../../i18n/copy';

interface ApprovalGateProps {
  copy: Copy;
  ownerChecked: boolean;
  onToggleOwnerChecked: (checked: boolean) => void;
  lcFixMode: 'invoice' | 'amendment';
  onChangeLcFixMode: (mode: 'invoice' | 'amendment') => void;
  isApproved: boolean;
  onApprove: () => void;
  onReset: () => void;
}

export const ApprovalGate: React.FC<ApprovalGateProps> = ({
  copy,
  ownerChecked,
  onToggleOwnerChecked,
  lcFixMode,
  onChangeLcFixMode,
  isApproved,
  onApprove,
  onReset,
}) => {
  return (
    <section
      className={`paper-sheet approval-gate ${isApproved ? 'is-approved' : ''}`}
      aria-label="Human Approval Gate"
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: isApproved ? 'var(--accent-teal)' : 'var(--ink-secondary)',
            }}
          >
            {copy.draftedFixesSubtitle}
          </span>
          <h2 style={{ margin: '2px 0 0', fontSize: '23px' }}>{copy.draftedFixesTitle}</h2>
        </div>

        <span className={`ink-stamp ${isApproved ? 'ink-stamp--teal' : 'ink-stamp--amber'}`}>
          {isApproved ? copy.approvedStamp : 'HUMAN-IN-THE-LOOP'}
        </span>
      </div>

      <div className="drafted-fixes-list">
        {/* Fix 1 */}
        <div className="draft-fix-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2
              size={18}
              color={isApproved ? 'var(--accent-teal)' : 'var(--ink-muted)'}
            />
            <span className="font-mono" style={{ fontSize: '13.5px', fontWeight: 600 }}>
              1. {copy.fix1Label}
            </span>
          </div>
          <span
            className="font-mono"
            style={{
              fontSize: '11.5px',
              fontWeight: 600,
              color: isApproved ? 'var(--accent-teal)' : 'var(--ink-secondary)',
            }}
          >
            {isApproved ? 'APPLIED' : 'PENDING APPROVAL'}
          </span>
        </div>

        {/* Fix 2 with choice */}
        <div className="draft-fix-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <div style={{ fontSize: '13.5px', fontWeight: 600, marginBottom: '4px' }}>
            2. {lcFixMode === 'invoice' ? copy.fix2OptionInvoice : copy.fix2OptionAmendment}
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                cursor: isApproved ? 'default' : 'pointer',
              }}
            >
              <input
                type="radio"
                name="lcFixMode"
                checked={lcFixMode === 'invoice'}
                disabled={isApproved}
                onChange={() => onChangeLcFixMode('invoice')}
              />
              {copy.fix2OptionInvoice}
            </label>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                cursor: isApproved ? 'default' : 'pointer',
              }}
            >
              <input
                type="radio"
                name="lcFixMode"
                checked={lcFixMode === 'amendment'}
                disabled={isApproved}
                onChange={() => onChangeLcFixMode('amendment')}
              />
              {copy.fix2OptionAmendment}
            </label>
          </div>
        </div>
      </div>

      {!isApproved ? (
        <div className="gate-controls">
          <div>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={ownerChecked}
                onChange={(e) => onToggleOwnerChecked(e.target.checked)}
              />
              <span>{copy.ownerApprovesLabel}</span>
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12.5px',
                color: 'var(--ink-secondary)',
                marginTop: '4px',
                marginLeft: '30px',
              }}
            >
              <Lock size={12} />
              <span>{copy.nothingAppliesHelper}</span>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary"
            disabled={!ownerChecked}
            onClick={onApprove}
          >
            <ShieldCheck size={17} />
            {copy.approveButton}
          </button>
        </div>
      ) : (
        <div
          style={{
            marginTop: '16px',
            padding: '18px',
            borderRadius: '10px',
            background: 'var(--accent-teal-bg)',
            border: '1px solid var(--accent-teal-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShieldCheck size={22} color="var(--accent-teal)" />
              <strong className="font-mono" style={{ fontSize: '15px', color: 'var(--accent-teal)' }}>
                {copy.approvedBannerTitle}
              </strong>
            </div>
            <button type="button" className="btn-secondary" onClick={onReset}>
              <RotateCcw size={14} />
              {copy.resetDemoButton}
            </button>
          </div>

          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink-primary)' }}>
            {copy.approvedBannerDesc}
          </p>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {[
              copy.verifiedChecks.hsCode,
              copy.verifiedChecks.bondLicence,
              lcFixMode === 'invoice'
                ? copy.verifiedChecks.invoiceCap
                : 'LC Amendment Letter Drafted (+$250)',
            ].map((badge) => (
              <span
                key={badge}
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  background: '#FFFFFF',
                  color: 'var(--accent-teal)',
                  border: '1px solid var(--accent-teal-border)',
                  padding: '5px 10px',
                  borderRadius: '6px',
                }}
              >
                <CheckCircle2 size={14} />
                {badge}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
