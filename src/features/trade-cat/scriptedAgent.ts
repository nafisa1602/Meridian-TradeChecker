// Scripted Trade Cat: decides replies with plain keyword rules (EN + বাংলা).
// Each reply is a list of steps: a message to show, or a website tool to run.

export type SlotId = 'lc' | 'invoice' | 'packing' | 'exp' | 'bond';

export interface ScriptAttachment {
  id: string;
  fileName: string;
  isBlurry: boolean;
}

export interface ScriptInput {
  text: string;
  attachments: ScriptAttachment[];
  appState: string;
}

export type ScriptStep =
  | { kind: 'say'; text: string }
  | { kind: 'tool'; name: string; input: Record<string, unknown> };

type Lang = 'en' | 'bn';

const COPY = {
  en: {
    slot: {
      lc: 'LC (Letter of Credit)',
      invoice: 'Commercial Invoice',
      packing: 'Packing List',
      exp: 'Export Permit (EXP)',
      bond: 'Bond Licence',
    } as Record<SlotId, string>,
    placed: (list: string) => `I put these in the right boxes: ${list}.`,
    unknown: (names: string) =>
      `I couldn't tell which paper ${names} is from the file name. Please drag it into the right box on the upload page.`,
    duplicate: (names: string) => `I didn't place ${names}, because I already have that paper.`,
    blurry: (names: string) => `${names} looks blurry. Please take the photo again in good light.`,
    missing: (list: string) => `Still needed: ${list}.`,
    demoNote:
      "Note: this is a demo version of Trade Cat. It can sort papers by file name, but it can't read them yet.",
    approveOwnerOnly:
      "I've opened the approval page. Only you, the owner, can tick the box and press Approve. I can't do that for you.",
    nothingToApprove:
      'There is nothing to approve yet. Tap "Show me how it works" to try the sample shipment, or send me your papers.',
    sampleIntro:
      "I've opened sample shipment A-0142. I found 2 problems that could cost about ৳45,000:",
    hsProblem:
      '1. HS Code: the invoice and EXP say 6205.20 (woven shirts), but the goods are a 100% cotton knit polo, which is 6105.10. Heading 6105 is on the Bond Licence.',
    lcProblem:
      '2. LC limit: the invoice total is USD 48,250, but the LC (Letter of Credit) allows at most USD 48,000 with 0% tolerance. That is USD 250 over.',
    sayNext: 'I\'m showing the HS Code problem side by side now. Say "next" to see the LC problem.',
    lcShown:
      'Here is the LC problem: invoice USD 48,250 against an LC maximum of USD 48,000. Should I draft a lower invoice (USD 48,000), or a letter asking the buyer\'s bank for an LC amendment? Say "invoice" or "amendment".',
    fixChosen: (mode: string) =>
      `OK, I've drafted the fix: ${mode}. The approval page is open. Please read the fixes, then tick the box and press Approve yourself.`,
    fixInvoice: 'lower the invoice to USD 48,000',
    fixAmendment: 'ask for an LC amendment',
    hsAnswer:
      'An HS Code (Harmonized Code) is the number customs uses for the type of goods. Knitted clothes are Chapter 61, woven clothes are Chapter 62. If the code is wrong, customs or the bank can stop your shipment.',
    lcAnswer:
      'An LC (Letter of Credit) is the buyer\'s bank promising to pay you, if your papers match its terms exactly. Even a small mismatch can delay payment or cost a discrepancy fee.',
    sendPapers:
      'Send me photos or PDFs of your 5 papers with the paperclip or camera button: LC, Commercial Invoice, Packing List, EXP and Bond Licence.',
    help:
      'I can help in 3 ways: "Check my papers", "Show me how it works", or "What is an HS Code?". Just tap one or type it.',
  },
  bn: {
    slot: {
      lc: 'LC (Letter of Credit)',
      invoice: 'কমার্শিয়াল ইনভয়েস',
      packing: 'প্যাকিং লিস্ট',
      exp: 'রপ্তানি অনুমতিপত্র (EXP)',
      bond: 'বন্ড লাইসেন্স',
    } as Record<SlotId, string>,
    placed: (list: string) => `এগুলো ঠিক জায়গায় রেখেছি: ${list}।`,
    unknown: (names: string) =>
      `ফাইলের নাম দেখে বুঝতে পারিনি ${names} কোন কাগজ। আপলোড পেজে ঠিক বাক্সে টেনে দিন।`,
    duplicate: (names: string) => `${names} রাখিনি, কারণ এই কাগজটি আগেই পেয়েছি।`,
    blurry: (names: string) => `${names} ঝাপসা দেখাচ্ছে। ভালো আলোতে আবার ছবি তুলুন।`,
    missing: (list: string) => `এখনও দরকার: ${list}।`,
    demoNote:
      'দ্রষ্টব্য: এটি ট্রেড ক্যাটের ডেমো সংস্করণ। ফাইলের নাম দেখে কাগজ সাজাতে পারে, কিন্তু এখনও কাগজ পড়তে পারে না।',
    approveOwnerOnly:
      'অনুমোদনের পেজ খুলে দিয়েছি। শুধু আপনি, মালিক, টিক দিয়ে Approve চাপতে পারবেন। আমি আপনার হয়ে এটা করতে পারি না।',
    nothingToApprove:
      'এখনও অনুমোদনের কিছু নেই। নমুনা শিপমেন্ট দেখতে "কীভাবে কাজ করে দেখান" চাপুন, বা আপনার কাগজ পাঠান।',
    sampleIntro: 'নমুনা শিপমেন্ট A-0142 খুলেছি। ২টি সমস্যা পেয়েছি, যাতে প্রায় ৳45,000 ঝুঁকি আছে:',
    hsProblem:
      '১. HS Code (Harmonized Code): ইনভয়েস ও EXP-এ লেখা 6205.20 (ওভেন শার্ট), কিন্তু পণ্যটি ১০০% কটন নিট পোলো, যার কোড 6105.10। বন্ড লাইসেন্সে 6105 হেডিং আছে।',
    lcProblem:
      '২. LC (Letter of Credit) সীমা: ইনভয়েসের মোট USD 48,250, কিন্তু LC-তে সর্বোচ্চ USD 48,000, ০% টলারেন্স। অর্থাৎ USD 250 বেশি।',
    sayNext: 'এখন HS Code সমস্যাটি পাশাপাশি দেখাচ্ছি। LC সমস্যা দেখতে "পরের" লিখুন।',
    lcShown:
      'এই হলো LC সমস্যা: ইনভয়েস USD 48,250, LC সর্বোচ্চ USD 48,000। ইনভয়েস কমিয়ে USD 48,000 করব, নাকি ক্রেতার ব্যাংকে LC সংশোধনের চিঠি লিখব? "ইনভয়েস" বা "সংশোধন" লিখুন।',
    fixChosen: (mode: string) =>
      `ঠিক আছে, সমাধানের খসড়া করেছি: ${mode}। অনুমোদনের পেজ খোলা আছে। সমাধানগুলো পড়ে নিজে টিক দিয়ে Approve চাপুন।`,
    fixInvoice: 'ইনভয়েস কমিয়ে USD 48,000',
    fixAmendment: 'LC সংশোধনের অনুরোধ',
    hsAnswer:
      'HS Code (Harmonized Code) হলো পণ্যের ধরন বোঝাতে কাস্টমসের নম্বর। নিট পোশাক অধ্যায় ৬১, ওভেন পোশাক অধ্যায় ৬২। কোড ভুল হলে কাস্টমস বা ব্যাংক চালান আটকে দিতে পারে।',
    lcAnswer:
      'LC (Letter of Credit) হলো ক্রেতার ব্যাংকের প্রতিশ্রুতি যে কাগজ শর্তের সাথে হুবহু মিললে আপনাকে টাকা দেবে। ছোট অমিলেও টাকা দেরি হতে পারে বা জরিমানা লাগতে পারে।',
    sendPapers:
      'পেপারক্লিপ বা ক্যামেরা বোতাম দিয়ে ৫টি কাগজের ছবি বা PDF পাঠান: LC, কমার্শিয়াল ইনভয়েস, প্যাকিং লিস্ট, EXP ও বন্ড লাইসেন্স।',
    help:
      'আমি ৩ভাবে সাহায্য করতে পারি: "আমার কাগজ যাচাই করুন", "কীভাবে কাজ করে দেখান", বা "HS Code (Harmonized Code) কী?"। একটি চাপুন বা লিখুন।',
  },
};

const SLOT_ORDER: SlotId[] = ['lc', 'invoice', 'packing', 'exp', 'bond'];

export function classifyFile(fileName: string): SlotId | null {
  const tokens = fileName.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const has = (...words: string[]) => tokens.some((t) => words.includes(t));
  if (has('lc', 'mt700') || tokens.some((t) => t.includes('credit'))) return 'lc';
  if (has('invoice', 'inv')) return 'invoice';
  if (has('packing')) return 'packing';
  if (has('exp')) return 'exp';
  if (has('bond')) return 'bond';
  return null;
}

const say = (text: string): ScriptStep => ({ kind: 'say', text });
const tool = (name: string, input: Record<string, unknown> = {}): ScriptStep => ({ kind: 'tool', name, input });

function languageOf(text: string, appState: string): Lang {
  if (/[ঀ-৿]/.test(text)) return 'bn';
  return /user language: Bangla/.test(appState) ? 'bn' : 'en';
}

/** Filled slots from "upload slots filled: lc, invoice; empty: ..." in the app state. */
function filledSlots(appState: string): SlotId[] {
  const m = appState.match(/upload slots filled: ([^;|]*)/);
  if (!m) return [];
  return m[1].split(',').map((s) => s.trim()).filter((s): s is SlotId => SLOT_ORDER.includes(s as SlotId));
}

function planAttachments(input: ScriptInput, lang: Lang): ScriptStep[] {
  const c = COPY[lang];
  const sampleLoaded = /sample shipment loaded=yes/.test(input.appState);
  // Real papers replace the sample, so the sample's slots don't count.
  const taken = new Set<SlotId>(sampleLoaded ? [] : filledSlots(input.appState));
  const placedNow = new Set<SlotId>();
  const assignments: { attachment_id: string; slot: SlotId }[] = [];
  const unknown: string[] = [];
  const duplicate: string[] = [];

  for (const a of input.attachments) {
    const slot = classifyFile(a.fileName);
    if (!slot) unknown.push(a.fileName);
    else if (placedNow.has(slot)) duplicate.push(a.fileName);
    else {
      placedNow.add(slot);
      taken.add(slot);
      assignments.push({ attachment_id: a.id, slot });
    }
  }

  const steps: ScriptStep[] = [];
  const lines: string[] = [];
  if (assignments.length > 0) {
    steps.push(tool('place_documents', { assignments }));
    lines.push(c.placed(assignments.map((x) => c.slot[x.slot]).join(', ')));
  } else {
    steps.push(tool('show_page', { page: 'upload' }));
  }
  if (unknown.length) lines.push(c.unknown(unknown.join(', ')));
  if (duplicate.length) lines.push(c.duplicate(duplicate.join(', ')));
  const blurry = input.attachments.filter((a) => a.isBlurry).map((a) => a.fileName);
  if (blurry.length) lines.push(c.blurry(blurry.join(', ')));
  const missing = SLOT_ORDER.filter((s) => !taken.has(s));
  if (missing.length) lines.push(c.missing(missing.map((s) => c.slot[s]).join(', ')));
  lines.push(c.demoNote);
  steps.push(say(lines.join('\n\n')));
  return steps;
}

export function planReply(input: ScriptInput): ScriptStep[] {
  const lang = languageOf(input.text, input.appState);
  const c = COPY[lang];
  const text = input.text.toLowerCase();
  const sampleLoaded = /sample shipment loaded=yes/.test(input.appState);
  const words = (re: RegExp) => re.test(text);

  // 1. Papers attached
  if (input.attachments.length > 0) return planAttachments(input, lang);

  // 2. Approval requests: show the button, never press it
  if (words(/approve|অনুমোদন/)) {
    if (!sampleLoaded) return [say(c.nothingToApprove)];
    return [tool('ask_owner_approval'), say(c.approveOwnerOnly)];
  }

  // 3. LC fix choice (sample only)
  const wantsInvoice = words(/invoice|ইনভয়েস/);
  const wantsAmendment = words(/amend|সংশোধন/);
  if (sampleLoaded && (wantsInvoice || wantsAmendment)) {
    const mode = wantsAmendment ? 'amendment' : 'invoice';
    return [
      tool('choose_lc_fix', { mode }),
      tool('ask_owner_approval'),
      say(c.fixChosen(mode === 'amendment' ? c.fixAmendment : c.fixInvoice)),
    ];
  }

  // Questions about terms come before walkthrough words, so "what is an LC?" gets an answer.
  const asksHs = words(/hs\s*code|hs কোড|hs code/);
  const asksLc = words(/\blc\b|letter of credit/);
  const isQuestion = words(/what|\?|কী|কি(\s|\?|।|$)/);
  const walkWords = words(/\bnext\b|\blc\b|limit|পরের|পরে/);
  const sampleWords = words(/how it works|sample|demo|show|কীভাবে|নমুনা|দেখান/);

  // 6 (early). Term questions
  if (isQuestion && (asksHs || asksLc)) {
    const out: ScriptStep[] = [];
    if (asksHs) out.push(say(c.hsAnswer));
    if (asksLc) out.push(say(c.lcAnswer));
    return out;
  }

  // 5. Next walkthrough step (checked first, so "show me the LC problem" doesn't restart the sample)
  if (walkWords && sampleLoaded) return [tool('open_issue', { issue: 'lc' }), say(c.lcShown)];

  // 4. Sample walkthrough start (also when walkthrough words come before the sample is loaded)
  if (sampleWords || (walkWords && !sampleLoaded)) {
    return [
      tool('load_sample_shipment'),
      say([c.sampleIntro, c.hsProblem, c.lcProblem].join('\n\n')),
      tool('open_issue', { issue: 'hs' }),
      say(c.sayNext),
    ];
  }

  // "Check my papers" with nothing attached
  if (words(/check|papers|কাগজ|যাচাই/)) return [say(c.sendPapers)];

  // 6. Remaining HS/LC mentions
  if (asksHs) return [say(c.hsAnswer)];

  // 7. Fallback
  return [say(c.help)];
}
