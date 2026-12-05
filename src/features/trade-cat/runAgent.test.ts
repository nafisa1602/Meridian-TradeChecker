import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AgentError, appStateBlock, runAgent } from './runAgent.ts';

function fakeHooks(fail = false) {
  const calls: { name: string; input: Record<string, unknown> }[] = [];
  const texts: string[] = [];
  return {
    calls,
    texts,
    hooks: {
      executeTool: async (name: string, input: Record<string, unknown>) => {
        if (fail) throw new Error('boom');
        calls.push({ name, input });
        return { text: 'ok' };
      },
      getAppState: () => 'page=verdict | sample shipment loaded=yes',
      onAssistantText: (t: string) => {
        texts.push(t);
      },
    },
  };
}

test('walks the sample', async () => {
  const f = fakeHooks();
  const history = [
    {
      role: 'user' as const,
      content: [
        { type: 'text' as const, text: 'Show me how it works' },
        appStateBlock('page=home | sample shipment loaded=no | user language: English'),
      ],
    },
  ];
  const out = await runAgent(history, f.hooks);
  assert.deepEqual(
    f.calls.map((c) => c.name),
    ['load_sample_shipment', 'open_issue'],
  );
  assert.deepEqual(f.calls[1].input, { issue: 'hs' });
  assert.ok(f.texts.length >= 1);
  assert.ok(out.length > history.length);
});

test('parses attachments', async () => {
  const f = fakeHooks();
  await runAgent(
    [
      {
        role: 'user',
        content: [
          { type: 'text', text: '[Attached: doc-1 = "Commercial_Invoice_A0142.pdf"]' },
          appStateBlock('page=check | sample shipment loaded=no | upload slots filled: none; empty: lc'),
        ],
      },
    ],
    f.hooks,
  );
  assert.equal(f.calls[0].name, 'place_documents');
  assert.deepEqual(f.calls[0].input, { assignments: [{ attachment_id: 'doc-1', slot: 'invoice' }] });
});

test('hook failure', async () => {
  const f = fakeHooks(true);
  await assert.rejects(
    runAgent([{ role: 'user', content: [{ type: 'text', text: 'Show me how it works' }] }], f.hooks),
    (err) => err instanceof AgentError,
  );
});
