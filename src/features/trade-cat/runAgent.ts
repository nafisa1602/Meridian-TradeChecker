// Trade Cat runner (scripted keyword rules).
// Each turn: read the newest user message, ask scriptedAgent.ts what to do,
// show its messages and run its website tools through the same hooks.
import type { AgentMessage, ContentBlock, TextBlock } from './agentTypes.ts';
import { planReply, type ScriptAttachment } from './scriptedAgent.ts';

export type { AgentMessage };

export interface ToolOutcome {
  text: string;
  isError?: boolean;
}

export type AgentErrorCode = 'failed';

export class AgentError extends Error {
  code: AgentErrorCode;
  constructor(code: AgentErrorCode) {
    super(code);
    this.code = code;
  }
}

interface AgentHooks {
  executeTool: (name: string, input: Record<string, unknown>) => Promise<ToolOutcome>;
  getAppState: () => string;
  onAssistantText: (text: string) => void;
}

const STEP_DELAY_MS = 350;
const ATTACHED = /^\[Attached: (\S+) = "(.*)"(.*)\]$/;
const STATE_PREFIX = '[App state] ';

export function appStateBlock(state: string): TextBlock {
  return { type: 'text', text: `${STATE_PREFIX}${state}` };
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function readUserMessage(message: AgentMessage | undefined) {
  const blocks: ContentBlock[] =
    !message ? [] : typeof message.content === 'string' ? [{ type: 'text', text: message.content }] : message.content;
  const text: string[] = [];
  const attachments: ScriptAttachment[] = [];
  let appState = '';
  for (const block of blocks) {
    if (block.type !== 'text') continue;
    const attached = block.text.match(ATTACHED);
    if (attached) attachments.push({ id: attached[1], fileName: attached[2], isBlurry: /blurry/.test(attached[3]) });
    else if (block.text.startsWith(STATE_PREFIX)) appState = block.text.slice(STATE_PREFIX.length);
    else text.push(block.text);
  }
  return { text: text.join('\n'), attachments, appState };
}

/**
 * Runs one scripted turn. `history` must already end with the new user
 * message. Returns the updated history.
 */
export async function runAgent(history: AgentMessage[], hooks: AgentHooks): Promise<AgentMessage[]> {
  const steps = planReply(readUserMessage(history[history.length - 1]));
  const assistant: ContentBlock[] = [];
  const results: ContentBlock[] = [];
  let toolCount = 0;

  try {
    for (const [i, step] of steps.entries()) {
      if (i > 0) await wait(STEP_DELAY_MS);
      if (step.kind === 'say') {
        hooks.onAssistantText(step.text);
        assistant.push({ type: 'text', text: step.text });
      } else {
        const id = `script-${Date.now()}-${++toolCount}`;
        assistant.push({ type: 'action', id, name: step.name, input: step.input });
        const outcome = await hooks.executeTool(step.name, step.input);
        results.push({
          type: 'action_result',
          action_id: id,
          content: outcome.text,
          ...(outcome.isError ? { isError: true } : {}),
        });
      }
    }
  } catch {
    throw new AgentError('failed');
  }

  const updated: AgentMessage[] = [...history, { role: 'assistant', content: assistant }];
  if (results.length > 0) updated.push({ role: 'user', content: [...results, appStateBlock(hooks.getAppState())] });
  return updated;
}
