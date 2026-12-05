// Turns files the user attaches in the chat into chat attachments.
// Files stay in this browser: only the file name, size, preview and blur
// check are used. The file contents are never read or sent anywhere.
import type { ContentBlock } from './agentTypes';
import { checkImageBlurry } from '../check/UploadBatch';

export interface ChatAttachment {
  id: string; // "doc-1", "doc-2", ... (Trade Cat refers to files by this id)
  fileName: string;
  sizeLabel: string;
  isBlurry: boolean;
  previewUrl?: string;
  block: ContentBlock; // empty placeholder; the chat names the file in its own line
}

const MAX_PDF_BYTES = 20 * 1024 * 1024;

export const ACCEPTED_TYPES = 'image/jpeg,image/png,image/webp,application/pdf';

function sizeLabel(bytes: number): string {
  const kb = Math.round(bytes / 1024);
  return kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
}

const EMPTY_BLOCK: ContentBlock = { type: 'text', text: '' };

export async function fileToAttachment(file: File, id: string): Promise<ChatAttachment> {
  const base = { id, fileName: file.name, sizeLabel: sizeLabel(file.size), block: EMPTY_BLOCK };

  if (file.type === 'application/pdf') {
    if (file.size > MAX_PDF_BYTES) throw new Error('too_large');
    return { ...base, isBlurry: false };
  }

  if (file.type.startsWith('image/')) {
    return { ...base, isBlurry: await checkImageBlurry(file), previewUrl: URL.createObjectURL(file) };
  }

  throw new Error('unsupported_type');
}
