import React, { useEffect, useRef, useState } from 'react';
import type { ContentBlock } from './agentTypes';
import {
  Camera,
  CheckCircle2,
  Lock,
  Maximize2,
  Minimize2,
  PanelRightClose,
  PanelRightOpen,
  Paperclip,
  Plus,
  SendHorizontal,
  MessageSquare,
  X,
  Globe,
} from 'lucide-react';
import { Lang } from '../../i18n/copy';
import { OrigamiCatIcon } from './OrigamiCatIcon';
import { ACCEPTED_TYPES, ChatAttachment, fileToAttachment } from './attachments';
import { AgentError, AgentMessage, ToolOutcome, appStateBlock, runAgent } from './runAgent';
import type { TradeCatMode, TradeCatPane } from '../../context/TradeCatContext';

export { OrigamiCatIcon };

/** Website actions the agent can take that live outside the chat (CheckFlowContext). */
export type AppToolExecutor = (
  name: string,
  input: Record<string, unknown>,
  getAttachment: (id: string) => ChatAttachment | undefined,
) => Promise<ToolOutcome>;

interface Findings {
  verdict: 'ready' | 'review' | 'likely_rejected';
  summary: string;
  issues: { title: string; detail: string; fix: string }[];
}

type DisplayItem =
  | { kind: 'user'; id: string; text: string; attachments: ChatAttachment[] }
  | { kind: 'agent'; id: string; text: string }
  | { kind: 'action'; id: string; text: string }
  | { kind: 'findings'; id: string; findings: Findings }
  | { kind: 'error'; id: string; text: string };

/** One chat in the sidebar. Kept in memory: survives page changes and resizing, not a reload. */
interface Conversation {
  id: string;
  title: string;
  display: DisplayItem[];
  history: AgentMessage[];
  findings: Findings | null;
  approvalShown: boolean;
  ownApproved: boolean;
}

interface TradeCatChatProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  mode: TradeCatMode;
  onModeChange: (mode: TradeCatMode) => void;
  liveView: boolean;
  onLiveViewChange: (on: boolean) => void;
  mobilePane: TradeCatPane;
  onMobilePaneChange: (pane: TradeCatPane) => void;
  getAppState: () => string;
  executeAppTool: AppToolExecutor;
}

const T = {
  en: {
    launcher: 'Ask Trade Cat',
    maximize: 'Open full page',
    restore: 'Make smaller',
    showLive: 'Show the website',
    hideLive: 'Hide the website',
    newChat: 'New chat',
    chats: 'Chats',
    untitled: 'New chat',
    chatTab: 'Chat',
    liveTab: 'Website',
    heroTitle: 'What should I check?',
    heroSub: 'Send me your papers and I will check them. Nothing changes until you approve.',
    welcome:
      "Hi, I'm Trade Cat. Send me photos or PDFs of your export papers and I'll check them, or tap a button below.",
    starters: ['Check my papers', 'Show me how it works', 'What is an HS Code?'],
    placeholder: 'Type a message…',
    working: 'Trade Cat is working',
    attach: 'Attach papers',
    camera: 'Take a photo',
    send: 'Send',
    close: 'Close chat',
    blurry: 'blurry',
    approveTitle: 'Your approval',
    approveCheck: 'I have read these fixes and I approve them',
    approveBtn: 'Approve',
    approvedNote: 'Approved by you. Now update your papers with these fixes.',
    onlyYou: 'Only you can approve. Trade Cat cannot press this for you.',
    verdict: { ready: 'Ready', review: 'Needs review', likely_rejected: 'Likely rejected' },
    errors: {
      failed: 'Something went wrong. Please try again.',
      file: "I couldn't open this file. Please send a photo (JPG/PNG) or a PDF under 20 MB.",
    },
    actions: {
      load_sample_shipment: 'Opened the sample shipment',
      show_page: 'Opened another page',
      place_documents: 'Put your papers in place',
      open_issue: 'Opened the papers side by side',
      choose_lc_fix: 'Chose how to fix the LC limit',
      report_findings: 'Finished checking your papers',
      ask_owner_approval: 'Waiting for your approval',
    } as Record<string, string>,
  },
  bn: {
    launcher: 'ট্রেড ক্যাটকে জিজ্ঞাসা করুন',
    maximize: 'পুরো পাতায় খুলুন',
    restore: 'ছোট করুন',
    showLive: 'ওয়েবসাইট দেখান',
    hideLive: 'ওয়েবসাইট লুকান',
    newChat: 'নতুন চ্যাট',
    chats: 'চ্যাট',
    untitled: 'নতুন চ্যাট',
    chatTab: 'চ্যাট',
    liveTab: 'ওয়েবসাইট',
    heroTitle: 'কী যাচাই করব?',
    heroSub: 'আপনার কাগজ পাঠান, আমি যাচাই করে দেব। আপনি অনুমোদন না দেওয়া পর্যন্ত কিছুই বদলাবে না।',
    welcome:
      'হ্যালো, আমি ট্রেড ক্যাট। আপনার রপ্তানি কাগজের ছবি বা PDF পাঠান, আমি যাচাই করে দেব। অথবা নিচের একটি বোতামে চাপ দিন।',
    starters: ['আমার কাগজ যাচাই করুন', 'কীভাবে কাজ করে দেখান', 'HS Code (Harmonized Code) কী?'],
    placeholder: 'এখানে লিখুন…',
    working: 'ট্রেড ক্যাট কাজ করছে',
    attach: 'কাগজ যুক্ত করুন',
    camera: 'ছবি তুলুন',
    send: 'পাঠান',
    close: 'চ্যাট বন্ধ করুন',
    blurry: 'ঝাপসা',
    approveTitle: 'আপনার অনুমোদন',
    approveCheck: 'আমি এই সংশোধনগুলো পড়েছি এবং অনুমোদন করছি',
    approveBtn: 'অনুমোদন করুন',
    approvedNote: 'আপনি অনুমোদন করেছেন। এখন এই সংশোধন অনুযায়ী কাগজ ঠিক করুন।',
    onlyYou: 'শুধু আপনিই অনুমোদন করতে পারবেন। ট্রেড ক্যাট এটি চাপতে পারে না।',
    verdict: { ready: 'প্রস্তুত', review: 'যাচাই দরকার', likely_rejected: 'বাতিল হতে পারে' },
    errors: {
      failed: 'কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।',
      file: 'ফাইলটি খোলা গেল না। ছবি (JPG/PNG) বা ২০ MB-এর কম PDF পাঠান।',
    },
    actions: {
      load_sample_shipment: 'স্যাম্পল শিপমেন্ট খোলা হলো',
      show_page: 'অন্য পাতা খোলা হলো',
      place_documents: 'আপনার কাগজ জায়গামতো রাখা হলো',
      open_issue: 'কাগজগুলো পাশাপাশি খোলা হলো',
      choose_lc_fix: 'LC সীমার সমস্যার সমাধান বেছে নেওয়া হলো',
      report_findings: 'আপনার কাগজ যাচাই শেষ',
      ask_owner_approval: 'আপনার অনুমোদনের অপেক্ষায়',
    } as Record<string, string>,
  },
};

let idCounter = 0;
const nextId = (prefix: string) => `${prefix}-${++idCounter}`;

const newConversation = (): Conversation => ({
  id: nextId('chat'),
  title: '',
  display: [],
  history: [],
  findings: null,
  approvalShown: false,
  ownApproved: false,
});

function asFindings(input: Record<string, unknown>): Findings | null {
  const verdict = input.verdict;
  if (verdict !== 'ready' && verdict !== 'review' && verdict !== 'likely_rejected') return null;
  if (typeof input.summary !== 'string' || !Array.isArray(input.issues)) return null;
  const issues = input.issues.filter(
    (i): i is Findings['issues'][number] =>
      i && typeof i.title === 'string' && typeof i.detail === 'string' && typeof i.fix === 'string',
  );
  return { verdict, summary: input.summary, issues };
}

const FindingsCard: React.FC<{
  findings: Findings;
  lang: Lang;
  showApproval: boolean;
  approved: boolean;
  onApprove: () => void;
}> = ({ findings, lang, showApproval, approved, onApprove }) => {
  const t = T[lang];
  const [checked, setChecked] = useState(false);
  const badge =
    findings.verdict === 'ready'
      ? 'traffic-badge--green'
      : findings.verdict === 'review'
        ? 'traffic-badge--amber'
        : 'traffic-badge--red';

  return (
    <div className="chat-findings">
      <span className={`traffic-badge ${badge}`}>
        <span className="traffic-dot" />
        {t.verdict[findings.verdict]}
      </span>
      <p className="chat-findings-summary">{findings.summary}</p>
      {findings.issues.length > 0 && (
        <ol className="chat-findings-list">
          {findings.issues.map((issue, i) => (
            <li key={i}>
              <strong>{issue.title}</strong>
              <span>{issue.detail}</span>
              <span className="chat-findings-fix font-mono">{issue.fix}</span>
            </li>
          ))}
        </ol>
      )}
      {showApproval && findings.issues.length > 0 && (
        <div className="chat-approval">
          <div className="chat-approval-title">
            <Lock size={14} /> {t.approveTitle}
          </div>
          {approved ? (
            <p className="chat-approval-done">
              <CheckCircle2 size={16} /> {t.approvedNote}
            </p>
          ) : (
            <>
              <label className="checkbox-label">
                <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
                {t.approveCheck}
              </label>
              <button type="button" className="btn-primary" disabled={!checked} onClick={onApprove}>
                {t.approveBtn}
              </button>
              <p className="chat-approval-note">{t.onlyYou}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export const TradeCatChat: React.FC<TradeCatChatProps> = ({
  lang,
  onLangChange,
  mode,
  onModeChange,
  liveView,
  onLiveViewChange,
  mobilePane,
  onMobilePaneChange,
  getAppState,
  executeAppTool,
}) => {
  const t = T[lang];
  const full = mode === 'full';

  // All chats. The ref mirrors state so an agent turn (async) always sees the
  // latest values, even before React re-renders.
  const [convs, setConvs] = useState<Conversation[]>(() => [newConversation()]);
  const convsRef = useRef(convs);
  const [activeId, setActiveId] = useState(convs[0].id);
  const active = convs.find((c) => c.id === activeId) ?? convs[0];

  const [input, setInput] = useState('');
  const [pending, setPending] = useState<ChatAttachment[]>([]);
  const [busy, setBusy] = useState(false);

  const attachmentsRef = useRef(new Map<string, ChatAttachment>());
  const attachCount = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [active.display, busy, mode, activeId]);

  const updateConv = (id: string, fn: (c: Conversation) => Conversation) => {
    convsRef.current = convsRef.current.map((c) => (c.id === id ? fn(c) : c));
    setConvs(convsRef.current);
  };
  const getConv = (id: string) => convsRef.current.find((c) => c.id === id);
  const push = (id: string, item: DisplayItem) => updateConv(id, (c) => ({ ...c, display: [...c.display, item] }));

  const startNewChat = () => {
    if (busy) return;
    setPending([]);
    setInput('');
    if (active.display.length === 0) {
      textRef.current?.focus();
      return;
    }
    const conv = newConversation();
    convsRef.current = [conv, ...convsRef.current];
    setConvs(convsRef.current);
    setActiveId(conv.id);
  };

  const switchChat = (id: string) => {
    if (busy || id === activeId) return;
    setPending([]);
    setInput('');
    setActiveId(id);
    onMobilePaneChange('chat');
  };

  const fullAppState = (convId: string) => {
    const conv = getConv(convId);
    const own = conv?.findings ? ` | own papers checked: yes, own papers approved=${conv.ownApproved}` : '';
    return `${getAppState()}${own} | user language: ${lang === 'bn' ? 'Bangla' : 'English'}`;
  };

  const executeTool = (convId: string) => async (name: string, toolInput: Record<string, unknown>): Promise<ToolOutcome> => {
    if (t.actions[name]) push(convId, { kind: 'action', id: nextId('a'), text: t.actions[name] });

    if (name === 'report_findings') {
      const findings = asFindings(toolInput);
      if (!findings) return { text: 'Invalid findings input.', isError: true };
      updateConv(convId, (c) => ({ ...c, findings, ownApproved: false, approvalShown: false }));
      push(convId, { kind: 'findings', id: nextId('f'), findings });
      return { text: 'Shown to the user as a result card in the chat.' };
    }
    if (name === 'ask_owner_approval' && getConv(convId)?.findings) {
      updateConv(convId, (c) => ({ ...c, approvalShown: true }));
      return {
        text: 'Approve button shown on the result card. Waiting for the owner; you cannot approve for them.',
      };
    }
    return executeAppTool(name, toolInput, (id) => attachmentsRef.current.get(id));
  };

  const send = async (text: string) => {
    const trimmed = text.trim();
    if ((!trimmed && pending.length === 0) || busy) return;
    const convId = active.id;

    const attachments = pending;
    setPending([]);
    setInput('');
    const title = trimmed || attachments[0]?.fileName || '';
    updateConv(convId, (c) => ({ ...c, title: c.title || title.slice(0, 48) }));
    push(convId, { kind: 'user', id: nextId('u'), text: trimmed, attachments });

    const content: ContentBlock[] = [];
    for (const a of attachments) {
      content.push({
        type: 'text',
        text: `[Attached: ${a.id} = "${a.fileName}"${a.isBlurry ? ' (our blur check says this photo may be blurry)' : ''}]`,
      });
      content.push(a.block);
    }
    if (trimmed) content.push({ type: 'text', text: trimmed });
    content.push(appStateBlock(fullAppState(convId)));

    setBusy(true);
    try {
      const history = getConv(convId)?.history ?? [];
      const updated = await runAgent([...history, { role: 'user', content }], {
        executeTool: executeTool(convId),
        getAppState: () => fullAppState(convId),
        onAssistantText: (reply) => push(convId, { kind: 'agent', id: nextId('c'), text: reply }),
      });
      updateConv(convId, (c) => ({ ...c, history: updated }));
    } catch (err) {
      const code = err instanceof AgentError ? err.code : 'failed';
      push(convId, { kind: 'error', id: nextId('e'), text: t.errors[code] });
    } finally {
      setBusy(false);
    }
  };

  const addFiles = async (files: FileList | null) => {
    if (!files) return;
    for (const file of Array.from(files)) {
      try {
        const attachment = await fileToAttachment(file, `doc-${++attachCount.current}`);
        attachmentsRef.current.set(attachment.id, attachment);
        setPending((prev) => [...prev, attachment]);
      } catch {
        push(active.id, { kind: 'error', id: nextId('e'), text: `${file.name}: ${t.errors.file}` });
      }
    }
  };

  const approveOwn = () => updateConv(active.id, (c) => ({ ...c, ownApproved: true }));

  if (mode === 'closed') {
    return (
      <button type="button" className="tradecat-launcher" onClick={() => onModeChange('drawer')} aria-label={t.launcher}>
        <div className="tradecat-peek-wrap">
          <OrigamiCatIcon size={58} />
        </div>
        <span className="tradecat-folder-tab">{t.launcher}</span>
      </button>
    );
  }

  const lastFindingsId = [...active.display].reverse().find((d) => d.kind === 'findings')?.id;
  const isEmpty = active.display.length === 0 && !busy;

  const langSwitch = (
    <div className="chat-lang" role="group" aria-label={lang === 'en' ? 'Language' : 'ভাষা'}>
      <button type="button" className={lang === 'en' ? 'is-active' : ''} aria-pressed={lang === 'en'} onClick={() => onLangChange('en')}>
        EN
      </button>
      <button type="button" className={lang === 'bn' ? 'is-active' : ''} aria-pressed={lang === 'bn'} onClick={() => onLangChange('bn')}>
        বাংলা
      </button>
    </div>
  );

  const iconBtn = (label: string, icon: React.ReactNode, onClick: () => void, extra = '') => (
    <button type="button" className={`tc-ctrl ${extra}`} onClick={onClick} aria-label={label} title={label}>
      {icon}
    </button>
  );

  const header = (
    <div className="tradecat-header">
      <div className="tc-head-who">
        <OrigamiCatIcon size={34} />
        <div>
          <div className="tc-head-name">Trade Cat</div>
          {busy && <div className="tc-head-sub">{t.working}…</div>}
        </div>
      </div>
      <div className="tc-head-ctrls">
        {langSwitch}
        {full &&
          iconBtn(
            liveView ? t.hideLive : t.showLive,
            liveView ? <PanelRightClose size={17} /> : <PanelRightOpen size={17} />,
            () => onLiveViewChange(!liveView),
            'tc-ctrl--live',
          )}
        {full
          ? iconBtn(t.restore, <Minimize2 size={16} />, () => onModeChange('drawer'))
          : iconBtn(t.maximize, <Maximize2 size={16} />, () => {
              onMobilePaneChange('chat');
              onModeChange('full');
            })}
        {iconBtn(t.close, <X size={17} />, () => onModeChange('closed'))}
      </div>
    </div>
  );

  const mobileTabs = full && liveView && (
    <div className="tc-mobile-tabs" role="tablist">
      <button type="button" role="tab" aria-selected={mobilePane === 'chat'} onClick={() => onMobilePaneChange('chat')}>
        <MessageSquare size={15} aria-hidden="true" /> {t.chatTab}
      </button>
      <button type="button" role="tab" aria-selected={mobilePane === 'live'} onClick={() => onMobilePaneChange('live')}>
        <Globe size={15} aria-hidden="true" /> {t.liveTab}
      </button>
    </div>
  );

  const messages = (
    <div className="tradecat-messages" ref={scrollRef} aria-live="polite">
      {full && isEmpty ? (
        <div className="tc-hero">
          <OrigamiCatIcon size={72} />
          <h2 className="font-serif">{t.heroTitle}</h2>
          <p>{t.heroSub}</p>
          <div className="tc-hero-cards">
            {t.starters.map((s) => (
              <button key={s} type="button" className="tc-hero-card" onClick={() => send(s)}>
                <strong>{s}</strong>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="chat-slip-agent">
          <OrigamiCatIcon size={24} />
          <div className="chat-bubble-agent">{t.welcome}</div>
        </div>
      )}

      {active.display.map((item) => {
        switch (item.kind) {
          case 'user':
            return (
              <div key={item.id} className="chat-bubble-user">
                {item.attachments.length > 0 && (
                  <div className="chat-attach-row">
                    {item.attachments.map((a) => (
                      <AttachmentThumb key={a.id} attachment={a} blurryLabel={t.blurry} />
                    ))}
                  </div>
                )}
                {item.text}
              </div>
            );
          case 'agent':
            return (
              <div key={item.id} className="chat-slip-agent">
                <OrigamiCatIcon size={24} />
                <div className="chat-bubble-agent">{item.text}</div>
              </div>
            );
          case 'action':
            return (
              <div key={item.id} className="chat-action">
                <CheckCircle2 size={13} /> {item.text}
              </div>
            );
          case 'findings':
            return (
              <FindingsCard
                key={item.id}
                findings={item.findings}
                lang={lang}
                showApproval={active.approvalShown && item.id === lastFindingsId}
                approved={active.ownApproved}
                onApprove={approveOwn}
              />
            );
          case 'error':
            return (
              <div key={item.id} className="chat-error">
                {item.text}
              </div>
            );
        }
      })}

      {busy && (
        <div className="chat-slip-agent">
          <OrigamiCatIcon size={24} />
          <div className="chat-bubble-agent chat-typing" aria-label={t.working}>
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
    </div>
  );

  const composer = (
    <div className="tc-composer">
      {!full && isEmpty && (
        <div className="tradecat-chips">
          {t.starters.map((s) => (
            <button key={s} type="button" className="chat-chip" onClick={() => send(s)}>
              {s}
            </button>
          ))}
        </div>
      )}

      {pending.length > 0 && (
        <div className="chat-pending">
          {pending.map((a) => (
            <div key={a.id} className="chat-pending-item">
              <AttachmentThumb attachment={a} blurryLabel={t.blurry} />
              <button type="button" aria-label="Remove" onClick={() => setPending((prev) => prev.filter((p) => p.id !== a.id))}>
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <form
        className="tradecat-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_TYPES}
          multiple
          hidden
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <button type="button" className="chat-icon-btn" onClick={() => fileInputRef.current?.click()} aria-label={t.attach} title={t.attach} disabled={busy}>
          <Paperclip size={18} />
        </button>
        <button type="button" className="chat-icon-btn" onClick={() => cameraInputRef.current?.click()} aria-label={t.camera} title={t.camera} disabled={busy}>
          <Camera size={18} />
        </button>
        <textarea
          ref={textRef}
          rows={1}
          className="tradecat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send(input);
            }
          }}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          disabled={busy}
        />
        <button type="submit" className="btn-primary chat-send-btn" disabled={busy || (!input.trim() && pending.length === 0)} aria-label={t.send}>
          <SendHorizontal size={17} />
        </button>
      </form>
    </div>
  );

  if (!full) {
    return (
      <aside className="tradecat-drawer" aria-label="Trade Cat chat">
        {header}
        {messages}
        {composer}
      </aside>
    );
  }

  return (
    <aside className="tradecat-full" aria-label="Trade Cat chat">
      <nav className="tc-sidebar" aria-label={t.chats}>
        <button type="button" className="tc-new-chat" onClick={startNewChat} disabled={busy}>
          <Plus size={16} aria-hidden="true" /> {t.newChat}
        </button>
        <div className="tc-sidebar-label">{t.chats}</div>
        <ul className="tc-chat-list">
          {convs.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className={`tc-chat-item ${c.id === activeId ? 'is-active' : ''}`}
                aria-current={c.id === activeId ? 'true' : undefined}
                onClick={() => switchChat(c.id)}
                disabled={busy && c.id !== activeId}
              >
                <MessageSquare size={14} aria-hidden="true" />
                <span>{c.title || t.untitled}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <section className="tc-main">
        {header}
        {mobileTabs}
        <div className="tc-column">
          {messages}
          {composer}
        </div>
      </section>
    </aside>
  );
};

const AttachmentThumb: React.FC<{ attachment: ChatAttachment; blurryLabel: string }> = ({
  attachment,
  blurryLabel,
}) => (
  <div className={`chat-thumb ${attachment.isBlurry ? 'is-blurry' : ''}`} title={attachment.fileName}>
    {attachment.previewUrl ? (
      <img src={attachment.previewUrl} alt={attachment.fileName} />
    ) : (
      <span className="chat-thumb-pdf font-mono">PDF</span>
    )}
    {attachment.isBlurry && <span className="chat-thumb-flag">{blurryLabel}</span>}
  </div>
);
