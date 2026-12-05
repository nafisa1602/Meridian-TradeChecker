import React, { createContext, useContext, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DOC_SLOTS, DocSlotId } from '../data/seedShipment';
import { useAuth } from './AuthContext';
import { UploadedSlotState } from '../features/check/UploadBatch';
import { FlagId } from '../features/check/VerdictDashboard';
import { InspectorTab } from '../features/check/DocumentInspector';
import type { AppToolExecutor } from '../features/trade-cat/TradeCatChat';

/** Every page the agent can move to, and its route. */
export const PAGE_PATHS = {
  home: '/',
  how_it_works: '/how-it-works',
  what_we_check: '/what-we-check',
  check: '/check',
  upload: '/check/upload',
  verdict: '/check/verdict',
  inspect: '/check/inspect',
  approve: '/check/approve',
} as const;

export type PageName = keyof typeof PAGE_PATHS;
export type CheckStep = 'upload' | 'verdict' | 'inspect' | 'approve';
type Slots = Partial<Record<DocSlotId, UploadedSlotState>>;
type LcFixMode = 'invoice' | 'amendment';

const SLOT_IDS = DOC_SLOTS.map((d) => d.id);
const SAMPLE_ONLY: PageName[] = ['verdict', 'inspect', 'approve'];

const SAMPLE_SLOTS: Record<DocSlotId, UploadedSlotState> = {
  lc: { fileName: 'LC_MT700_0987_26.pdf', sizeLabel: '312 KB', isBlurry: false },
  invoice: { fileName: 'Commercial_Invoice_A0142.pdf', sizeLabel: '248 KB', isBlurry: false },
  packing: { fileName: 'Packing_List_A0142.pdf', sizeLabel: '194 KB', isBlurry: false },
  exp: { fileName: 'EXP_2026_1142.pdf', sizeLabel: '176 KB', isBlurry: false },
  bond: { fileName: 'Bond_Licence_BL4419.jpg', sizeLabel: '640 KB', isBlurry: false },
};

function pageFromPath(pathname: string): PageName | 'unknown' {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const hit = (Object.keys(PAGE_PATHS) as PageName[]).find((name) => PAGE_PATHS[name] === clean);
  return hit ?? 'unknown';
}

interface CheckFlowValue {
  slots: Slots;
  sampleLoaded: boolean;
  selectedFlag: FlagId;
  inspectorTab: InspectorTab;
  lcFixMode: LcFixMode;
  ownerChecked: boolean;
  isApproved: boolean;
  setSlot: (id: DocSlotId, state: UploadedSlotState | undefined) => void;
  setInspectorTab: (tab: InspectorTab) => void;
  setLcFixMode: (mode: LcFixMode) => void;
  setOwnerChecked: (checked: boolean) => void;
  approve: () => void;
  startDemo: () => void;
  startUpload: () => void;
  runCheck: () => void;
  selectFlag: (flag: FlagId) => void;
  resetDemo: () => void;
  goToStep: (step: CheckStep) => void;
  /** For Trade Cat: one-line description of what is on screen. */
  getAppState: () => string;
  /** For Trade Cat: run a website action the agent asked for. */
  executeAppTool: AppToolExecutor;
}

const CheckFlowContext = createContext<CheckFlowValue | null>(null);

export const CheckFlowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [slots, setSlots] = useState<Slots>({});
  const [sampleLoaded, setSampleLoaded] = useState(false);
  const [selectedFlag, setSelectedFlag] = useState<FlagId>('hs');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('hs');
  const [lcFixMode, setLcFixMode] = useState<LcFixMode>('invoice');
  const [ownerChecked, setOwnerChecked] = useState(false);
  const [isApproved, setIsApproved] = useState(false);

  // Agent tools run in the middle of async work, so they read the latest
  // values from this ref instead of from a stale render.
  const page = pageFromPath(location.pathname);
  const live = useRef({ page, slots, sampleLoaded, isApproved, lcFixMode });
  live.current = { page, slots, sampleLoaded, isApproved, lcFixMode };

  const goTo = (name: PageName) => {
    live.current = { ...live.current, page: name };
    navigate(PAGE_PATHS[name]);
  };

  const clearApproval = () => {
    setIsApproved(false);
    setOwnerChecked(false);
  };

  // The sample and upload are for signed-in users only; guests go to sign in.
  const { user } = useAuth();

  const startDemo = () => {
    if (!user) return navigate('/sign-in');
    setSampleLoaded(true);
    setSlots(SAMPLE_SLOTS);
    clearApproval();
    setLcFixMode('invoice');
    setSelectedFlag('hs');
    setInspectorTab('hs');
    live.current = { ...live.current, slots: SAMPLE_SLOTS, sampleLoaded: true, isApproved: false, lcFixMode: 'invoice' };
    goTo('verdict');
  };

  const startUpload = () => {
    if (!user) return navigate('/sign-in');
    setSampleLoaded(false);
    setSlots({});
    clearApproval();
    live.current = { ...live.current, slots: {}, sampleLoaded: false, isApproved: false };
    goTo('upload');
  };

  const selectFlag = (flag: FlagId) => {
    setSelectedFlag(flag);
    setInspectorTab(flag);
    goTo('inspect');
  };

  const resetDemo = () => {
    clearApproval();
    setLcFixMode('invoice');
    setSelectedFlag('hs');
    setInspectorTab('hs');
    goTo('verdict');
  };

  const runCheck = () => {
    clearApproval();
    goTo('verdict');
  };

  const getAppState = () => {
    const st = live.current;
    const filled = SLOT_IDS.filter((id) => st.slots[id]);
    const empty = SLOT_IDS.filter((id) => !st.slots[id]);
    return [
      `page=${st.page}`,
      `sample shipment loaded=${st.sampleLoaded ? 'yes' : 'no'}`,
      `upload slots filled: ${filled.join(', ') || 'none'}; empty: ${empty.join(', ') || 'none'}`,
      st.sampleLoaded ? `sample LC fix choice=${st.lcFixMode}, sample approved=${st.isApproved}` : '',
    ]
      .filter(Boolean)
      .join(' | ');
  };

  const executeAppTool: AppToolExecutor = async (name, input, getAttachment) => {
    const st = live.current;
    switch (name) {
      case 'load_sample_shipment':
        startDemo();
        return {
          text: 'Sample shipment A-0142 loaded. The results page shows 2 problems: hs (wrong HS Code) and lc (invoice over LC limit).',
        };

      case 'show_page': {
        const target = input.page as PageName;
        if (!(target in PAGE_PATHS)) return { text: 'Unknown page.', isError: true };
        if (SAMPLE_ONLY.includes(target) && !st.sampleLoaded) {
          return {
            text: "Those pages only show the sample shipment. For the user's own papers, use report_findings.",
            isError: true,
          };
        }
        goTo(target);
        return { text: `Now showing the ${target} page.` };
      }

      case 'place_documents': {
        const assignments = Array.isArray(input.assignments) ? input.assignments : [];
        // Real papers replace the sample.
        const next: Slots = st.sampleLoaded ? {} : { ...st.slots };
        const problems: string[] = [];
        for (const a of assignments) {
          const slot = a?.slot as DocSlotId;
          const attachment = getAttachment(String(a?.attachment_id));
          if (!SLOT_IDS.includes(slot) || !attachment) {
            problems.push(`${a?.attachment_id} → ${a?.slot}: unknown attachment or slot`);
            continue;
          }
          next[slot] = {
            fileName: attachment.fileName,
            sizeLabel: attachment.sizeLabel,
            isBlurry: attachment.isBlurry,
            previewUrl: attachment.previewUrl,
          };
        }
        if (st.sampleLoaded) clearApproval();
        setSampleLoaded(false);
        setSlots(next);
        live.current = { ...st, slots: next, sampleLoaded: false, isApproved: false };
        goTo('upload');
        const empty = SLOT_IDS.filter((id) => !next[id]);
        return {
          text: `Placed. Filled: ${SLOT_IDS.filter((id) => next[id]).join(', ') || 'none'}. Still empty: ${empty.join(', ') || 'none'}.${problems.length ? ` Problems: ${problems.join('; ')}` : ''}`,
          isError: problems.length > 0 && problems.length === assignments.length,
        };
      }

      case 'open_issue': {
        const issue = input.issue as FlagId;
        if (!st.sampleLoaded) return { text: 'open_issue only works for the sample shipment.', isError: true };
        if (issue !== 'hs' && issue !== 'lc') return { text: 'Unknown issue.', isError: true };
        selectFlag(issue);
        return { text: `Showing the ${issue} problem side by side.` };
      }

      case 'choose_lc_fix': {
        const mode = input.mode;
        if (mode !== 'invoice' && mode !== 'amendment') return { text: 'Unknown mode.', isError: true };
        setLcFixMode(mode);
        live.current = { ...live.current, lcFixMode: mode };
        return { text: `LC fix set to ${mode}.` };
      }

      case 'ask_owner_approval':
        if (!st.sampleLoaded) {
          return { text: 'Nothing to approve yet. Check the papers and call report_findings first.', isError: true };
        }
        goTo('approve');
        return {
          text: 'The approval page is open with the drafted fixes. Waiting for the owner to tick the box and press Approve; you cannot do it for them.',
        };

      default:
        return { text: `Unknown tool ${name}.`, isError: true };
    }
  };

  const value: CheckFlowValue = {
    slots,
    sampleLoaded,
    selectedFlag,
    inspectorTab,
    lcFixMode,
    ownerChecked,
    isApproved,
    setSlot: (id, state) => setSlots((prev) => ({ ...prev, [id]: state })),
    setInspectorTab,
    setLcFixMode,
    setOwnerChecked,
    approve: () => {
      if (ownerChecked) setIsApproved(true);
    },
    startDemo,
    startUpload,
    runCheck,
    selectFlag,
    resetDemo,
    goToStep: (step) => goTo(step),
    getAppState,
    executeAppTool,
  };

  return <CheckFlowContext.Provider value={value}>{children}</CheckFlowContext.Provider>;
};

export function useCheckFlow(): CheckFlowValue {
  const value = useContext(CheckFlowContext);
  if (!value) throw new Error('useCheckFlow must be used inside CheckFlowProvider');
  return value;
}
