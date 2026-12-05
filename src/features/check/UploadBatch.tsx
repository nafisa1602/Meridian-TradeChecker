import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  FileText,
  AlertTriangle,
  Upload,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { Copy, Lang } from '../../i18n/copy';
import { DOC_SLOTS, DocSlotId } from '../../data/seedShipment';

export interface UploadedSlotState {
  fileName: string;
  sizeLabel: string;
  isBlurry: boolean;
  previewUrl?: string;
}

interface UploadBatchProps {
  lang: Lang;
  copy: Copy;
  slots: Partial<Record<DocSlotId, UploadedSlotState>>;
  onUpdateSlot: (id: DocSlotId, state: UploadedSlotState | undefined) => void;
  onLoadSample: () => void;
  onRunCheck: () => void;
}

/**
 * Lightweight client-side image sharpness check using a downsampled canvas
 * gradient variance so blurry phone photos trigger a plain-language retake prompt.
 */
export async function checkImageBlurry(file: File): Promise<boolean> {
  if (!file.type.startsWith('image/')) return false;
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      try {
        const w = 160;
        const h = Math.max(1, Math.round((img.height / img.width) * w));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          resolve(false);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const { data } = ctx.getImageData(0, 0, w, h);
        let sumSq = 0;
        let count = 0;
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = (y * w + x) * 4;
            const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
            const rightIdx = (y * w + (x + 1)) * 4;
            const lumR =
              0.299 * data[rightIdx] + 0.587 * data[rightIdx + 1] + 0.114 * data[rightIdx + 2];
            const diff = lum - lumR;
            sumSq += diff * diff;
            count++;
          }
        }
        URL.revokeObjectURL(url);
        const variance = count > 0 ? sumSq / count : 100;
        resolve(variance < 35);
      } catch {
        URL.revokeObjectURL(url);
        resolve(false);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(false);
    };
    img.src = url;
  });
}

export const UploadBatch: React.FC<UploadBatchProps> = ({
  lang,
  copy,
  slots,
  onUpdateSlot,
  onLoadSample,
  onRunCheck,
}) => {
  const [dragTarget, setDragTarget] = useState<DocSlotId | null>(null);

  const handleFile = async (id: DocSlotId, file: File) => {
    const isBlurry = await checkImageBlurry(file);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    onUpdateSlot(id, {
      fileName: file.name,
      sizeLabel: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`,
      isBlurry,
    });
  };

  const simulateBlurryPhoto = () => {
    onUpdateSlot('invoice', {
      fileName: 'IMG_20261201_invoice_blurry.jpg',
      sizeLabel: '420 KB',
      isBlurry: true,
    });
  };

  const uploadedCount = Object.values(slots).filter(Boolean).length;
  const hasBlurry = Object.values(slots).some((s) => s?.isBlurry);

  return (
    <section className="paper-sheet" style={{ padding: '24px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '18px',
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '24px' }}>{copy.uploadTitle}</h2>
          <p style={{ margin: '4px 0 0', color: 'var(--ink-secondary)', fontSize: '14px' }}>
            {copy.uploadSubtitle}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-secondary" onClick={simulateBlurryPhoto}>
            <AlertTriangle size={15} color="var(--accent-amber)" />
            {copy.simulateBlurry}
          </button>
          <button type="button" className="btn-secondary" onClick={onLoadSample}>
            <Sparkles size={15} color="var(--accent-teal)" />
            {copy.useSampleBatch}
          </button>
        </div>
      </div>

      <div className="upload-grid">
        {DOC_SLOTS.map((slot) => {
          const current = slots[slot.id];
          const isDragOver = dragTarget === slot.id;
          const slotClass = [
            'upload-slot',
            isDragOver ? 'is-dragover' : '',
            current && current.isBlurry ? 'is-blurry' : '',
            current && !current.isBlurry ? 'is-ready' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div
              key={slot.id}
              className={slotClass}
              onDragOver={(e) => {
                e.preventDefault();
                setDragTarget(slot.id);
              }}
              onDragLeave={() => setDragTarget(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragTarget(null);
                const file = e.dataTransfer.files?.[0];
                if (file) void handleFile(slot.id, file);
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <strong style={{ fontSize: '13.5px', lineHeight: 1.3 }}>
                  {lang === 'en' ? slot.titleEn : slot.titleBn}
                </strong>
                <span
                  className="font-mono"
                  style={{ fontSize: '11px', color: 'var(--ink-muted)', flexShrink: 0 }}
                >
                  {slot.refSample}
                </span>
              </div>

              <div style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                {lang === 'en' ? slot.hintEn : slot.hintBn}
              </div>

              {current ? (
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '8px',
                    borderTop: '1px solid var(--border-hairline)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {current.isBlurry ? (
                      <AlertTriangle size={16} color="var(--accent-amber)" style={{ flexShrink: 0 }} />
                    ) : (
                      <CheckCircle2 size={16} color="var(--accent-teal)" style={{ flexShrink: 0 }} />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {current.fileName}
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--ink-secondary)' }}>
                        {current.sizeLabel} ·{' '}
                        {current.isBlurry ? (
                          <span style={{ color: 'var(--accent-amber)', fontWeight: 600 }}>
                            Blurry
                          </span>
                        ) : (
                          <span style={{ color: 'var(--accent-teal)', fontWeight: 600 }}>
                            {copy.fileReady}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {current.isBlurry && (
                    <div
                      style={{
                        fontSize: '12px',
                        color: 'var(--ink-primary)',
                        background: '#FFFFFF',
                        padding: '8px 10px',
                        borderRadius: '6px',
                        border: '1px solid var(--accent-amber-border)',
                      }}
                    >
                      {copy.blurryWarning}
                    </div>
                  )}

                  <label className="btn-secondary" style={{ justifyContent: 'center', cursor: 'pointer' }}>
                    <RefreshCw size={13} />
                    {copy.retakePhoto}
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      capture="environment"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleFile(slot.id, f);
                      }}
                    />
                  </label>
                </div>
              ) : (
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    <Upload size={14} />
                    {copy.dragHint}
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <label
                      className="btn-secondary"
                      style={{ flex: 1, justifyContent: 'center', cursor: 'pointer', fontSize: '12px', padding: '6px 8px' }}
                    >
                      <FileText size={13} />
                      {copy.chooseFile}
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) void handleFile(slot.id, f);
                        }}
                      />
                    </label>
                    <label
                      className="btn-secondary"
                      style={{ flex: 1, justifyContent: 'center', cursor: 'pointer', fontSize: '12px', padding: '6px 8px' }}
                    >
                      <Camera size={13} />
                      {copy.takePhoto}
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) void handleFile(slot.id, f);
                        }}
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: '20px',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-hairline)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
          <strong className="font-mono" style={{ color: 'var(--ink-primary)' }}>
            {uploadedCount}/5
          </strong>{' '}
          {lang === 'en' ? 'documents attached' : 'টি কাগজ সংযুক্ত হয়েছে'}
          {hasBlurry && (
            <span style={{ color: 'var(--accent-amber)', fontWeight: 600, marginLeft: '10px' }}>
              · {lang === 'en' ? 'Retake blurry photo to continue' : 'ঝাপসা ছবিটি আবার তুলুন'}
            </span>
          )}
        </div>

        <button
          type="button"
          className="btn-primary"
          disabled={uploadedCount === 0 || hasBlurry}
          onClick={onRunCheck}
        >
          <CheckCircle2 size={16} />
          {copy.runCheck}
        </button>
      </div>
    </section>
  );
};
