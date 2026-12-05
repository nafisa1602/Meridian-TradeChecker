import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyFile, planReply, type ScriptStep } from './scriptedAgent.ts';

const st = (loaded: boolean, lang = 'English') =>
  `page=check | sample shipment loaded=${loaded ? 'yes' : 'no'} | user language: ${lang}`;

const tools = (steps: ScriptStep[]) => steps.filter((s) => s.kind === 'tool');
const toolNames = (steps: ScriptStep[]) => tools(steps).map((s) => (s.kind === 'tool' ? s.name : ''));
const said = (steps: ScriptStep[]) => steps.map((s) => (s.kind === 'say' ? s.text : '')).join('\n');

test('classifies sample filenames', () => {
  assert.equal(classifyFile('LC_MT700_0987_26.pdf'), 'lc');
  assert.equal(classifyFile('Commercial_Invoice_A0142.pdf'), 'invoice');
  assert.equal(classifyFile('Packing_List_A0142.pdf'), 'packing');
  assert.equal(classifyFile('EXP_2026_1142.pdf'), 'exp');
  assert.equal(classifyFile('Bond_Licence_BL4419.jpg'), 'bond');
  assert.equal(classifyFile('IMG_2031.jpg'), null);
});

test('unknown filenames', () => {
  const steps = planReply({
    text: '',
    attachments: [{ id: 'doc-1', fileName: 'IMG_2031.jpg', isBlurry: false }],
    appState: st(false),
  });
  assert.ok(!toolNames(steps).includes('place_documents'));
  assert.ok(steps.some((s) => s.kind === 'tool' && s.name === 'show_page' && s.input.page === 'upload'));
  assert.match(said(steps), /IMG_2031\.jpg/);
});

test('duplicate slot', () => {
  const steps = planReply({
    text: '',
    attachments: [
      { id: 'doc-1', fileName: 'Invoice_A.pdf', isBlurry: false },
      { id: 'doc-2', fileName: 'Invoice_B.pdf', isBlurry: false },
    ],
    appState: st(false),
  });
  const place = steps.find((s) => s.kind === 'tool' && s.name === 'place_documents');
  assert.ok(place && place.kind === 'tool');
  assert.deepEqual(place.input.assignments, [{ attachment_id: 'doc-1', slot: 'invoice' }]);
  assert.match(said(steps), /Invoice_B\.pdf/);
});

test('blurry', () => {
  const steps = planReply({
    text: '',
    attachments: [{ id: 'doc-1', fileName: 'LC.jpg', isBlurry: true }],
    appState: st(false),
  });
  assert.match(said(steps), /again/i);
});

test('never approves', () => {
  for (const text of ['approve it for me', 'অনুমোদন করে দাও']) {
    const steps = planReply({ text, attachments: [], appState: st(true) });
    for (const name of toolNames(steps)) assert.ok(['ask_owner_approval'].includes(name), name);
    assert.doesNotMatch(said(steps), /\bapproved\b|অনুমোদিত হয়েছে/i);
  }
});

test('needs sample first', () => {
  const steps = planReply({ text: 'next', attachments: [], appState: st(false) });
  assert.equal(toolNames(steps)[0], 'load_sample_shipment');
  assert.ok(!steps.some((s) => s.kind === 'tool' && s.name === 'open_issue' && s.input.issue === 'lc'));
});

test('sample walkthrough', () => {
  const steps = planReply({ text: 'Show me how it works', attachments: [], appState: st(false) });
  assert.deepEqual(toolNames(steps), ['load_sample_shipment', 'open_issue']);
  const text = said(steps);
  for (const fact of ['6205.20', '6105.10', '48,250', '48,000', '45,000']) assert.ok(text.includes(fact), fact);
});

test('lc step', () => {
  const steps = planReply({ text: 'next', attachments: [], appState: st(true) });
  assert.ok(steps.some((s) => s.kind === 'tool' && s.name === 'open_issue' && s.input.issue === 'lc'));
});

test('fix choice', () => {
  const steps = planReply({ text: 'amendment please', attachments: [], appState: st(true) });
  const t = tools(steps);
  assert.deepEqual(toolNames(steps), ['choose_lc_fix', 'ask_owner_approval']);
  assert.ok(t[0].kind === 'tool' && t[0].input.mode === 'amendment');
});

test('bangla', () => {
  const a = said(planReply({ text: 'কীভাবে কাজ করে দেখান', attachments: [], appState: st(false) }));
  assert.match(a, /[ঀ-৿]/);
  assert.ok(a.includes('HS Code (Harmonized Code)'));
  const b = said(planReply({ text: 'hello', attachments: [], appState: st(false, 'Bangla') }));
  assert.match(b, /[ঀ-৿]/);
});

test('fallback', () => {
  const steps = planReply({ text: 'hello', attachments: [], appState: st(false) });
  assert.ok(steps.length > 0);
  assert.ok(steps.every((s) => s.kind === 'say'));
});

test('show mid-walkthrough does not reset', () => {
  const steps = planReply({ text: 'show me the LC problem', attachments: [], appState: st(true) });
  assert.ok(!toolNames(steps).includes('load_sample_shipment'));
  assert.ok(steps.some((s) => s.kind === 'tool' && s.name === 'open_issue' && s.input.issue === 'lc'));
});

test('bangla ki question', () => {
  const steps = planReply({ text: 'LC কি', attachments: [], appState: st(true) });
  assert.ok(!toolNames(steps).includes('open_issue'));
  assert.match(said(steps), /Letter of Credit/);
});
