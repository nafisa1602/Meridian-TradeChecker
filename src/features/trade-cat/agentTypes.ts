// Message shapes for the Trade Cat chat history.
export type TextBlock = { type: 'text'; text: string };
export type ActionBlock = { type: 'action'; id: string; name: string; input: Record<string, unknown> };
export type ActionResultBlock = { type: 'action_result'; action_id: string; content: string; isError?: boolean };
export type ContentBlock = TextBlock | ActionBlock | ActionResultBlock;
export type AgentMessage = { role: 'user' | 'assistant'; content: string | ContentBlock[] };
