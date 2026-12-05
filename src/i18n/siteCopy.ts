// Site copy (EN + বাংলা) for the shared layout and the marketing pages.
// Layout is inspired by large corporate sites (mega-menu nav, full-width hero,
// facts strip, topic tiles, 3-card grids, dark footer); the words and look are
// Meridian's own, in the paper UI theme.
import type { PaperId } from '../data/demoShipments';
import { Lang } from './copy';

/** A link goes to a route (optionally with #section) or runs an app action. */
export interface SiteLink {
  label: string;
  to?: string;
  action?: 'chat' | 'sample' | 'upload';
}

export interface NavMenu {
  id: string;
  label: string;
  title: string;
  blurb: string;
  to: string;
  groups: { heading: string; links: SiteLink[] }[];
}

interface PageHeader {
  eyebrow: string;
  title: string;
  intro: string;
}

export interface AuthCopy {
  signIn: string;
  signUp: string;
  signOut: string;
  account: string;
  signInTitle: string;
  signInIntro: string;
  signUpTitle: string;
  signUpIntro: string;
  name: string;
  company: string;
  contact: string;
  contactHint: string;
  password: string;
  passwordHint: string;
  showPassword: string;
  hidePassword: string;
  submitSignIn: string;
  submitSignUp: string;
  noAccount: string;
  haveAccount: string;
  demoNote: string;
  demoBtn: string;
  demoHint: string;
  demoBadge: string;
  or: string;
  menuDashboard: string;
  menuSettings: string;
  menuAskCat: string;
  menuLanguage: string;
  errors: { required: string; contact: string; passwordShort: string; mismatch: string; wrongDemoPassword: string };
}

export interface DashboardCopy {
  title: string;
  hello: string;
  saved: string;
  startCheck: string;
  askCat: string;
  listTitle: string;
  pcs: string;
  status: { needs_fixes: string; approved: string };
  open: string;
  emptyTitle: string;
  emptyBody: string;
  detail: {
    back: string;
    buyer: string;
    quantity: string;
    hsCode: string;
    invoice: string;
    lcLimit: string;
    approvedOn: string;
    papersTitle: string;
    papers: Record<PaperId, string>;
    paperOk: string;
    fixesTitle: string;
    noFixes: string;
    notFound: string;
  };
}

export interface SettingsCopy {
  title: string;
  intro: string;
  profile: { title: string; desc: string };
  company: { title: string; desc: string };
  preferences: { title: string; desc: string };
  security: { title: string; desc: string };
  erc: string;
  address: string;
  optional: string;
  language: string;
  alertsEmail: string;
  alertsSms: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  save: string;
  saved: string;
  changePassword: string;
  passwordChanged: string;
  signOutHere: string;
  demoNote: string;
}

export interface SiteCopy {
  nav: NavMenu[];
  /** Signed-in users get this one menu instead of the marketing tabs. */
  helpNav: NavMenu;
  navStart: string;
  menu: string;
  hero: { eyebrow: string; title: string; sub: string; startBtn: string };
  pages: { how: PageHeader; checks: PageHeader; check: PageHeader };
  notFound: { title: string; body: string; homeBtn: string };
  auth: AuthCopy;
  dashboard: DashboardCopy;
  settings: SettingsCopy;
  viewAll: string;
  facts: { value: string; label: string }[];
  feature: { eyebrow: string; title: string; body: string; link: string };
  problems: { title: string; seeAll: string; tiles: { title: string; tag: string }[] };
  checks: {
    title: string;
    intro: string;
    cards: { title: string; desc: string; tone: 'emerald' | 'ochre' | 'terracotta' }[];
    trySample: string;
    askCat: string;
  };
  who: { title: string; cards: { title: string; points: string[] }[] };
  how: { title: string; steps: { title: string; desc: string }[]; stepLabel: (n: number) => string };
  start: {
    title: string;
    sub: string;
    demoTag: string;
    demoTitle: string;
    demoDesc: string;
    demoBtn: string;
    uploadTitle: string;
    uploadDesc: string;
    uploadBtn: string;
    docs: string[];
  };
  footer: {
    tagline: string;
    useTitle: string;
    use: SiteLink[];
    learnTitle: string;
    learn: SiteLink[];
    langTitle: string;
    note: string;
    copyright: string;
  };
}

const en: SiteCopy = {
  helpNav: {
    id: 'help',
    label: 'Help',
    title: 'Help',
    blurb: 'How Meridian works and what it checks.',
    to: '/how-it-works',
    groups: [
      {
        heading: 'Learn',
        links: [
          { label: 'How it works', to: '/how-it-works' },
          { label: 'What we check', to: '/what-we-check' },
          { label: 'Common problems', to: '/what-we-check#problems' },
        ],
      },
      {
        heading: 'Get help',
        links: [
          { label: 'Ask Trade Cat', action: 'chat' },
          { label: 'Try the sample shipment', action: 'sample' },
        ],
      },
    ],
  },
  nav: [
    {
      id: 'how',
      label: 'How it works',
      title: 'How it works',
      blurb: 'Three simple steps. Nothing changes until you approve it.',
      to: '/how-it-works',
      groups: [
        {
          heading: 'Steps',
          links: [
            { label: '1. Send your 5 papers', to: '/how-it-works' },
            { label: '2. We check them', to: '/how-it-works' },
            { label: '3. You approve the fixes', to: '/how-it-works' },
          ],
        },
        {
          heading: 'Get help',
          links: [
            { label: 'Let Trade Cat do it', action: 'chat' },
            { label: 'Try the sample shipment', action: 'sample' },
          ],
        },
      ],
    },
    {
      id: 'checks',
      label: 'What we check',
      title: 'What we check',
      blurb: 'The mistakes that cost exporters money at the bank and at customs.',
      to: '/what-we-check',
      groups: [
        {
          heading: 'Customs',
          links: [
            { label: 'HS Code (Harmonized Code)', to: '/what-we-check' },
            { label: 'Bond Licence headings', to: '/what-we-check' },
          ],
        },
        {
          heading: 'Bank',
          links: [
            { label: 'LC amount limit', to: '/what-we-check' },
            { label: 'Common problems', to: '/what-we-check#problems' },
          ],
        },
      ],
    },
    {
      id: 'who',
      label: "Who it's for",
      title: "Who it's for",
      blurb: 'Built for people who make and ship garments, not for lawyers.',
      to: '/how-it-works#who',
      groups: [
        {
          heading: 'People',
          links: [
            { label: 'Factory owners', to: '/how-it-works#who' },
            { label: 'Commercial clerks', to: '/how-it-works#who' },
            { label: 'C&F agents', to: '/how-it-works#who' },
          ],
        },
      ],
    },
  ],
  auth: {
    signIn: 'Sign in',
    signUp: 'Sign up',
    signOut: 'Sign out',
    account: 'Your account',
    signInTitle: 'Sign in to Meridian',
    signInIntro: 'Check your export papers and keep track of your shipments.',
    signUpTitle: 'Create your account',
    signUpIntro: 'Free to try. It takes about a minute.',
    name: 'Your name',
    company: 'Factory or company name',
    contact: 'Email or mobile number',
    contactHint: 'For example 01712-345678 or you@factory.com',
    password: 'Password',
    passwordHint: 'At least 8 characters',
    showPassword: 'Show',
    hidePassword: 'Hide',
    submitSignIn: 'Sign in',
    submitSignUp: 'Create account',
    noAccount: 'New to Meridian?',
    haveAccount: 'Already have an account?',
    demoNote: 'Demo: your account stays in this browser tab only. Nothing is saved or sent anywhere yet.',
    demoBtn: 'Use demo account',
    demoHint: 'Demo login: demo@meridian.demo / demo1234',
    demoBadge: 'Demo',
    or: 'or',
    menuDashboard: 'Dashboard',
    menuSettings: 'Profile & settings',
    menuAskCat: 'Ask Trade Cat',
    menuLanguage: 'Language',
    errors: {
      required: 'Please fill this in.',
      contact: 'Enter an email or a Bangladeshi mobile number (01XXXXXXXXX).',
      passwordShort: 'Use at least 8 characters.',
      mismatch: "The two passwords don't match.",
      wrongDemoPassword: 'Wrong password. The demo password is demo1234.',
    },
  },
  dashboard: {
    title: 'Dashboard',
    hello: 'Hello',
    saved: '৳45,000 saved this month',
    startCheck: 'Start a check',
    askCat: 'Ask Trade Cat',
    listTitle: 'Your shipments',
    pcs: 'pcs',
    status: { needs_fixes: 'Needs fixes', approved: 'Approved' },
    open: 'Open',
    emptyTitle: 'No shipments yet',
    emptyBody: "Check your first shipment's papers before you send them to the bank.",
    detail: {
      back: 'Dashboard',
      buyer: 'Buyer',
      quantity: 'Quantity',
      hsCode: 'HS Code',
      invoice: 'Invoice total',
      lcLimit: 'LC limit',
      approvedOn: 'Approved on',
      papersTitle: 'Papers',
      papers: {
        lc: 'LC',
        invoice: 'Commercial invoice',
        packing: 'Packing list',
        exp: 'EXP',
        bond: 'Bond licence',
      },
      paperOk: 'Matches',
      fixesTitle: 'What was fixed',
      noFixes: 'Nothing needed fixing.',
      notFound: "We couldn't find this shipment.",
    },
  },
  settings: {
    title: 'Profile & settings',
    intro: 'Manage your profile, company details and preferences.',
    profile: { title: 'Profile', desc: 'Your name and how we reach you.' },
    company: { title: 'Company', desc: 'Shown on drafted letters and fixes.' },
    preferences: { title: 'Preferences', desc: 'Language and alerts.' },
    security: { title: 'Security', desc: 'Change your password or sign out.' },
    erc: 'Export Registration Certificate (ERC) no.',
    address: 'Factory address',
    optional: 'optional',
    language: 'Language',
    alertsEmail: 'Email me when a check finds a problem',
    alertsSms: 'Send SMS alerts to my mobile',
    currentPassword: 'Current password',
    newPassword: 'New password',
    confirmPassword: 'Confirm new password',
    save: 'Save changes',
    saved: 'Saved',
    changePassword: 'Change password',
    passwordChanged: 'Password changed. (Demo: not actually saved.)',
    signOutHere: 'Sign out of this device',
    demoNote: 'Demo: changes stay in this browser tab only. Nothing is sent or saved anywhere yet.',
  },
  navStart: 'Start a check',
  menu: 'Menu',
  hero: {
    eyebrow: 'For Bangladesh garment exporters',
    title: 'Right papers. Right code. Paid on time.',
    sub: 'Check your LC, invoice and customs papers before the bank or customs sees them. Plain language, English or বাংলা.',
    startBtn: 'Get started',
  },
  pages: {
    how: {
      eyebrow: 'How it works',
      title: 'Three steps. You stay in control.',
      intro: 'Send your papers, let Meridian check them, then approve the fixes. Nothing changes until you say yes.',
    },
    checks: {
      eyebrow: 'What we check',
      title: 'The mistakes that cost exporters money.',
      intro: 'We look for the problems that make banks refuse documents and customs hold shipments.',
    },
    check: {
      eyebrow: 'Start a check',
      title: 'Check a shipment now.',
      intro: 'Try the sample shipment to see how it works, or upload your own 5 papers.',
    },
  },
  notFound: {
    title: 'This page does not exist.',
    body: 'The link may be old or mistyped.',
    homeBtn: 'Go to the homepage',
  },
  viewAll: 'View all →',
  facts: [
    { value: '5', label: 'papers checked together' },
    { value: '2', label: 'checks: customs + bank' },
    { value: 'EN / বাংলা', label: 'plain language' },
    { value: '0', label: 'changes without your approval' },
  ],
  feature: {
    eyebrow: 'Why it matters',
    title: 'One wrong code can hold a whole shipment.',
    body: 'A knit shirt filed under a woven code, or an invoice $250 over the LC limit, can mean bank fees, customs delays and late payment. Meridian finds these before you file.',
    link: 'See the sample shipment',
  },
  problems: {
    title: 'Common problems we catch',
    seeAll: 'See all checks',
    tiles: [
      { title: 'Knit garment filed under a woven code (Ch. 62 instead of 61)', tag: 'Customs' },
      { title: 'Invoice total is over the LC limit', tag: 'Bank' },
      { title: 'HS heading is not on the Bond Licence', tag: 'Customs' },
      { title: 'EXP value or code does not match the invoice', tag: 'Customs' },
    ],
  },
  checks: {
    title: 'What we check',
    intro: 'We read all 5 papers side by side and compare them the way a bank officer or customs officer would.',
    cards: [
      {
        title: 'HS Code check',
        desc: 'Is it knit or woven? Cotton or synthetic? We match your goods to the right customs code and never invent one.',
        tone: 'emerald',
      },
      {
        title: 'LC check',
        desc: 'Does the invoice stay inside the LC amount and tolerance? Do the goods words match the LC?',
        tone: 'ochre',
      },
      {
        title: 'Bond Licence check',
        desc: 'Is your HS heading on your Bond Licence? If not, customs can stop the shipment.',
        tone: 'terracotta',
      },
    ],
    trySample: 'Try it on the sample',
    askCat: 'Ask Trade Cat',
  },
  who: {
    title: "Who it's for",
    cards: [
      {
        title: 'Factory owners',
        points: ['See the money at risk before you file', 'Approve fixes with one tap', 'Works on your phone'],
      },
      {
        title: 'Commercial clerks',
        points: ['Upload all 5 papers at once', 'See the exact wrong line', 'Get the corrected values ready'],
      },
      {
        title: 'C&F agents',
        points: ['Catch code problems before customs', 'Check Bond Licence headings', 'Explain issues to clients in Bangla'],
      },
    ],
  },
  how: {
    title: 'How it works',
    stepLabel: (n) => `STEP 0${n}`,
    steps: [
      { title: 'Send your papers', desc: 'Upload PDFs or take phone photos of your 5 export papers.' },
      { title: 'We check them', desc: 'Meridian compares codes, amounts and words across all papers.' },
      { title: 'You approve', desc: 'Review the drafted fixes. Nothing changes until you approve.' },
    ],
  },
  start: {
    title: 'Ready to check a shipment?',
    sub: 'Try a sample with real mistakes, or upload your own 5 papers.',
    demoTag: '2 hidden mistakes inside',
    demoTitle: 'Try the sample shipment (A-0142)',
    demoDesc: 'A real-looking garment export with 2 mistakes. See how Meridian catches them.',
    demoBtn: 'Open sample →',
    uploadTitle: 'Upload your 5 papers',
    uploadDesc: 'PDFs or phone photos of your LC, invoice, packing list, EXP and Bond Licence.',
    uploadBtn: 'Start upload →',
    docs: ['LC', 'Invoice', 'Packing List', 'EXP', 'Bond Licence'],
  },
  footer: {
    tagline: 'Right papers, right code, paid on time.',
    useTitle: 'Use Meridian',
    use: [
      { label: 'Try the sample', action: 'sample' },
      { label: 'Upload your papers', action: 'upload' },
      { label: 'Chat with Trade Cat', action: 'chat' },
    ],
    learnTitle: 'Learn',
    learn: [
      { label: 'How it works', to: '/how-it-works' },
      { label: 'What we check', to: '/what-we-check' },
      { label: 'Common problems', to: '/what-we-check#problems' },
    ],
    langTitle: 'Language',
    note: 'Meridian gives guidance. Always confirm final codes and amounts with your bank and the Bangladesh Customs Tariff Schedule.',
    copyright: '© 2026 Meridian TradeChecker',
  },
};

const bn: SiteCopy = {
  helpNav: {
    id: 'help',
    label: 'সহায়তা',
    title: 'সহায়তা',
    blurb: 'মেরিডিয়ান কীভাবে কাজ করে আর কী যাচাই করে।',
    to: '/how-it-works',
    groups: [
      {
        heading: 'জানুন',
        links: [
          { label: 'কীভাবে কাজ করে', to: '/how-it-works' },
          { label: 'কী যাচাই করি', to: '/what-we-check' },
          { label: 'সাধারণ সমস্যা', to: '/what-we-check#problems' },
        ],
      },
      {
        heading: 'সাহায্য নিন',
        links: [
          { label: 'ট্রেড ক্যাটকে জিজ্ঞাসা করুন', action: 'chat' },
          { label: 'স্যাম্পল শিপমেন্ট দেখুন', action: 'sample' },
        ],
      },
    ],
  },
  nav: [
    {
      id: 'how',
      label: 'কীভাবে কাজ করে',
      title: 'কীভাবে কাজ করে',
      blurb: 'তিনটি সহজ ধাপ। আপনি অনুমোদন না করা পর্যন্ত কিছুই বদলাবে না।',
      to: '/how-it-works',
      groups: [
        {
          heading: 'ধাপ',
          links: [
            { label: '১. ৫টি কাগজ পাঠান', to: '/how-it-works' },
            { label: '২. আমরা যাচাই করি', to: '/how-it-works' },
            { label: '৩. আপনি সংশোধন অনুমোদন করুন', to: '/how-it-works' },
          ],
        },
        {
          heading: 'সাহায্য',
          links: [
            { label: 'ট্রেড ক্যাটকে দিয়ে করান', action: 'chat' },
            { label: 'স্যাম্পল শিপমেন্ট দেখুন', action: 'sample' },
          ],
        },
      ],
    },
    {
      id: 'checks',
      label: 'কী যাচাই করি',
      title: 'কী যাচাই করি',
      blurb: 'যে ভুলগুলোর কারণে ব্যাংক ও কাস্টমসে রপ্তানিকারকের টাকা নষ্ট হয়।',
      to: '/what-we-check',
      groups: [
        {
          heading: 'কাস্টমস',
          links: [
            { label: 'HS Code (Harmonized Code)', to: '/what-we-check' },
            { label: 'বন্ড লাইসেন্সের হেডিং', to: '/what-we-check' },
          ],
        },
        {
          heading: 'ব্যাংক',
          links: [
            { label: 'LC (Letter of Credit)-র সর্বোচ্চ সীমা', to: '/what-we-check' },
            { label: 'সাধারণ সমস্যা', to: '/what-we-check#problems' },
          ],
        },
      ],
    },
    {
      id: 'who',
      label: 'কাদের জন্য',
      title: 'কাদের জন্য',
      blurb: 'যাঁরা পোশাক বানান ও রপ্তানি করেন, তাঁদের জন্য তৈরি — আইনজীবীদের জন্য নয়।',
      to: '/how-it-works#who',
      groups: [
        {
          heading: 'ব্যবহারকারী',
          links: [
            { label: 'কারখানার মালিক', to: '/how-it-works#who' },
            { label: 'কমার্শিয়াল ক্লার্ক', to: '/how-it-works#who' },
            { label: 'C&F এজেন্ট', to: '/how-it-works#who' },
          ],
        },
      ],
    },
  ],
  auth: {
    signIn: 'সাইন ইন',
    signUp: 'সাইন আপ',
    signOut: 'সাইন আউট',
    account: 'আপনার অ্যাকাউন্ট',
    signInTitle: 'মেরিডিয়ানে সাইন ইন করুন',
    signInIntro: 'আপনার রপ্তানি কাগজ যাচাই করুন এবং শিপমেন্টের খোঁজ রাখুন।',
    signUpTitle: 'অ্যাকাউন্ট খুলুন',
    signUpIntro: 'বিনামূল্যে চেষ্টা করুন। প্রায় এক মিনিট লাগে।',
    name: 'আপনার নাম',
    company: 'কারখানা বা কোম্পানির নাম',
    contact: 'ইমেইল বা মোবাইল নম্বর',
    contactHint: 'যেমন 01712-345678 বা you@factory.com',
    password: 'পাসওয়ার্ড',
    passwordHint: 'কমপক্ষে ৮ অক্ষর',
    showPassword: 'দেখান',
    hidePassword: 'লুকান',
    submitSignIn: 'সাইন ইন',
    submitSignUp: 'অ্যাকাউন্ট খুলুন',
    noAccount: 'মেরিডিয়ানে নতুন?',
    haveAccount: 'আগে থেকেই অ্যাকাউন্ট আছে?',
    demoNote: 'ডেমো: আপনার অ্যাকাউন্ট শুধু এই ব্রাউজার ট্যাবে থাকে। এখনও কিছু সংরক্ষণ বা কোথাও পাঠানো হয় না।',
    demoBtn: 'ডেমো অ্যাকাউন্ট ব্যবহার করুন',
    demoHint: 'ডেমো লগইন: demo@meridian.demo / demo1234',
    demoBadge: 'ডেমো',
    or: 'অথবা',
    menuDashboard: 'ড্যাশবোর্ড',
    menuSettings: 'প্রোফাইল ও সেটিংস',
    menuAskCat: 'ট্রেড ক্যাটকে জিজ্ঞাসা করুন',
    menuLanguage: 'ভাষা',
    errors: {
      required: 'এটি পূরণ করুন।',
      contact: 'ইমেইল বা বাংলাদেশি মোবাইল নম্বর দিন (01XXXXXXXXX)।',
      passwordShort: 'কমপক্ষে ৮ অক্ষর দিন।',
      mismatch: 'দুটি পাসওয়ার্ড মিলছে না।',
      wrongDemoPassword: 'ভুল পাসওয়ার্ড। ডেমো পাসওয়ার্ড demo1234।',
    },
  },
  dashboard: {
    title: 'ড্যাশবোর্ড',
    hello: 'হ্যালো',
    saved: 'এই মাসে ৳৪৫,০০০ বাঁচানো গেছে',
    startCheck: 'যাচাই শুরু করুন',
    askCat: 'ট্রেড ক্যাটকে জিজ্ঞাসা করুন',
    listTitle: 'আপনার শিপমেন্ট',
    pcs: 'পিস',
    status: { needs_fixes: 'সংশোধন দরকার', approved: 'অনুমোদিত' },
    open: 'খুলুন',
    emptyTitle: 'এখনো কোনো শিপমেন্ট নেই',
    emptyBody: 'ব্যাংকে পাঠানোর আগে আপনার প্রথম শিপমেন্টের কাগজ যাচাই করুন।',
    detail: {
      back: 'ড্যাশবোর্ড',
      buyer: 'ক্রেতা',
      quantity: 'পরিমাণ',
      hsCode: 'HS Code (Harmonized Code)',
      invoice: 'ইনভয়েসের মোট',
      lcLimit: 'LC (Letter of Credit)-এর সীমা',
      approvedOn: 'অনুমোদনের তারিখ',
      papersTitle: 'কাগজ',
      papers: {
        lc: 'LC (Letter of Credit)',
        invoice: 'কমার্শিয়াল ইনভয়েস',
        packing: 'প্যাকিং লিস্ট',
        exp: 'EXP',
        bond: 'বন্ড লাইসেন্স',
      },
      paperOk: 'মিলেছে',
      fixesTitle: 'যা ঠিক করা হয়েছে',
      noFixes: 'কিছুই ঠিক করতে হয়নি।',
      notFound: 'এই শিপমেন্টটি পাওয়া যায়নি।',
    },
  },
  settings: {
    title: 'প্রোফাইল ও সেটিংস',
    intro: 'আপনার প্রোফাইল, কোম্পানির তথ্য ও পছন্দ ঠিক করুন।',
    profile: { title: 'প্রোফাইল', desc: 'আপনার নাম এবং যোগাযোগের উপায়।' },
    company: { title: 'কোম্পানি', desc: 'খসড়া চিঠি ও সমাধানে দেখানো হয়।' },
    preferences: { title: 'পছন্দ', desc: 'ভাষা ও সতর্কবার্তা।' },
    security: { title: 'নিরাপত্তা', desc: 'পাসওয়ার্ড বদলান বা সাইন আউট করুন।' },
    erc: 'রপ্তানি নিবন্ধন সনদ (ERC) নম্বর',
    address: 'কারখানার ঠিকানা',
    optional: 'ঐচ্ছিক',
    language: 'ভাষা',
    alertsEmail: 'যাচাইয়ে সমস্যা পেলে আমাকে ইমেইল করুন',
    alertsSms: 'আমার মোবাইলে SMS সতর্কবার্তা পাঠান',
    currentPassword: 'বর্তমান পাসওয়ার্ড',
    newPassword: 'নতুন পাসওয়ার্ড',
    confirmPassword: 'নতুন পাসওয়ার্ড আবার দিন',
    save: 'পরিবর্তন সংরক্ষণ',
    saved: 'সংরক্ষিত',
    changePassword: 'পাসওয়ার্ড বদলান',
    passwordChanged: 'পাসওয়ার্ড বদলানো হয়েছে। (ডেমো: আসলে সংরক্ষণ হয়নি।)',
    signOutHere: 'এই ডিভাইস থেকে সাইন আউট',
    demoNote: 'ডেমো: পরিবর্তন শুধু এই ব্রাউজার ট্যাবে থাকে। এখনও কিছু সংরক্ষণ বা কোথাও পাঠানো হয় না।',
  },
  navStart: 'যাচাই শুরু করুন',
  menu: 'মেনু',
  hero: {
    eyebrow: 'বাংলাদেশের গার্মেন্টস রপ্তানিকারকদের জন্য',
    title: 'সঠিক কাগজ। সঠিক কোড। সময়মতো পেমেন্ট।',
    sub: 'ব্যাংক বা কাস্টমসে জমা দেওয়ার আগেই আপনার LC (Letter of Credit), ইনভয়েস ও কাস্টমস কাগজ যাচাই করুন। সহজ ভাষায়, বাংলা বা ইংরেজিতে।',
    startBtn: 'শুরু করুন',
  },
  pages: {
    how: {
      eyebrow: 'কীভাবে কাজ করে',
      title: 'তিনটি ধাপ। নিয়ন্ত্রণ আপনার হাতে।',
      intro: 'কাগজ পাঠান, মেরিডিয়ান যাচাই করবে, তারপর আপনি সংশোধন অনুমোদন করবেন। আপনি “হ্যাঁ” না বলা পর্যন্ত কিছুই বদলাবে না।',
    },
    checks: {
      eyebrow: 'কী যাচাই করি',
      title: 'যে ভুলগুলোতে রপ্তানিকারকের টাকা নষ্ট হয়।',
      intro: 'যে সমস্যার কারণে ব্যাংক কাগজ ফেরত দেয় আর কাস্টমস শিপমেন্ট আটকায়, আমরা সেগুলো খুঁজি।',
    },
    check: {
      eyebrow: 'যাচাই শুরু করুন',
      title: 'এখনই একটি শিপমেন্ট যাচাই করুন।',
      intro: 'কীভাবে কাজ করে দেখতে স্যাম্পল শিপমেন্ট খুলুন, অথবা নিজের ৫টি কাগজ আপলোড করুন।',
    },
  },
  notFound: {
    title: 'এই পাতাটি নেই।',
    body: 'লিংকটি পুরোনো বা ভুল হতে পারে।',
    homeBtn: 'হোমপেজে যান',
  },
  viewAll: 'সব দেখুন →',
  facts: [
    { value: '৫', label: 'টি কাগজ একসাথে যাচাই' },
    { value: '২', label: 'ধরনের যাচাই: কাস্টমস + ব্যাংক' },
    { value: 'EN / বাংলা', label: 'সহজ ভাষা' },
    { value: '০', label: 'আপনার অনুমতি ছাড়া কোনো পরিবর্তন নয়' },
  ],
  feature: {
    eyebrow: 'কেন জরুরি',
    title: 'একটি ভুল কোডেই পুরো শিপমেন্ট আটকে যেতে পারে।',
    body: 'নিট শার্ট যদি ওভেন কোডে জমা হয়, বা ইনভয়েস LC-র সীমার চেয়ে $২৫০ বেশি হয়, তাহলে ব্যাংক ফি, কাস্টমসে দেরি আর পেমেন্টে দেরি হতে পারে। জমা দেওয়ার আগেই মেরিডিয়ান এগুলো ধরে ফেলে।',
    link: 'স্যাম্পল শিপমেন্ট দেখুন',
  },
  problems: {
    title: 'যে সাধারণ সমস্যাগুলো আমরা ধরি',
    seeAll: 'সব যাচাই দেখুন',
    tiles: [
      { title: 'নিট পোশাক ওভেন কোডে জমা (Ch. 61-এর বদলে 62)', tag: 'কাস্টমস' },
      { title: 'ইনভয়েসের মোট মূল্য LC-র সীমার বেশি', tag: 'ব্যাংক' },
      { title: 'HS হেডিং বন্ড লাইসেন্সে নেই', tag: 'কাস্টমস' },
      { title: 'EXP-এর মূল্য বা কোড ইনভয়েসের সাথে মেলে না', tag: 'কাস্টমস' },
    ],
  },
  checks: {
    title: 'কী যাচাই করি',
    intro: 'আমরা ৫টি কাগজ পাশাপাশি পড়ি এবং ব্যাংক বা কাস্টমস কর্মকর্তা যেভাবে মিলিয়ে দেখেন, সেভাবেই মিলাই।',
    cards: [
      {
        title: 'HS Code যাচাই',
        desc: 'নিট নাকি ওভেন? কটন নাকি সিনথেটিক? আমরা আপনার পণ্যের সাথে সঠিক কাস্টমস কোড মিলাই, কখনো বানিয়ে বলি না।',
        tone: 'emerald',
      },
      {
        title: 'LC যাচাই',
        desc: 'ইনভয়েস কি LC-র সীমা ও টলারেন্সের মধ্যে আছে? পণ্যের বিবরণ কি LC-র সাথে মেলে?',
        tone: 'ochre',
      },
      {
        title: 'বন্ড লাইসেন্স যাচাই',
        desc: 'আপনার HS হেডিং কি বন্ড লাইসেন্সে আছে? না থাকলে কাস্টমস শিপমেন্ট আটকে দিতে পারে।',
        tone: 'terracotta',
      },
    ],
    trySample: 'স্যাম্পলে চেষ্টা করুন',
    askCat: 'ট্রেড ক্যাটকে জিজ্ঞাসা করুন',
  },
  who: {
    title: 'কাদের জন্য',
    cards: [
      {
        title: 'কারখানার মালিক',
        points: ['জমা দেওয়ার আগেই ঝুঁকির টাকা দেখুন', 'এক চাপে সংশোধন অনুমোদন', 'ফোনেই চলে'],
      },
      {
        title: 'কমার্শিয়াল ক্লার্ক',
        points: ['৫টি কাগজ একসাথে আপলোড', 'ঠিক কোন লাইনে ভুল তা দেখুন', 'সংশোধিত মান তৈরি পান'],
      },
      {
        title: 'C&F এজেন্ট',
        points: ['কাস্টমসের আগেই কোডের ভুল ধরুন', 'বন্ড লাইসেন্সের হেডিং মিলান', 'ক্লায়েন্টকে বাংলায় বুঝিয়ে বলুন'],
      },
    ],
  },
  how: {
    title: 'কীভাবে কাজ করে',
    stepLabel: (n) => `ধাপ ০${'০১২৩৪৫৬৭৮৯'[n]}`,
    steps: [
      { title: 'কাগজ পাঠান', desc: '৫টি রপ্তানি কাগজের PDF আপলোড করুন বা ফোনে ছবি তুলুন।' },
      { title: 'আমরা যাচাই করি', desc: 'মেরিডিয়ান সব কাগজে কোড, মূল্য ও বিবরণ মিলিয়ে দেখে।' },
      { title: 'আপনি অনুমোদন করুন', desc: 'তৈরি সংশোধন দেখে নিন। আপনি অনুমোদন না করলে কিছুই বদলাবে না।' },
    ],
  },
  start: {
    title: 'শিপমেন্ট যাচাই করতে প্রস্তুত?',
    sub: 'আসল ভুলসহ একটি স্যাম্পল দেখুন, অথবা নিজের ৫টি কাগজ আপলোড করুন।',
    demoTag: 'ভেতরে ২টি লুকানো ভুল',
    demoTitle: 'স্যাম্পল শিপমেন্ট দেখুন (A-0142)',
    demoDesc: 'একটি গার্মেন্টস রপ্তানির উদাহরণ, যাতে ২টি ভুল আছে। দেখুন মেরিডিয়ান কীভাবে ধরে।',
    demoBtn: 'স্যাম্পল খুলুন →',
    uploadTitle: 'আপনার ৫টি কাগজ আপলোড করুন',
    uploadDesc: 'LC, ইনভয়েস, প্যাকিং লিস্ট, EXP ও বন্ড লাইসেন্সের PDF বা ফোনের ছবি।',
    uploadBtn: 'আপলোড শুরু করুন →',
    docs: ['LC', 'ইনভয়েস', 'প্যাকিং লিস্ট', 'EXP', 'বন্ড লাইসেন্স'],
  },
  footer: {
    tagline: 'সঠিক কাগজ, সঠিক কোড, সময়মতো পেমেন্ট।',
    useTitle: 'মেরিডিয়ান ব্যবহার করুন',
    use: [
      { label: 'স্যাম্পল দেখুন', action: 'sample' },
      { label: 'কাগজ আপলোড করুন', action: 'upload' },
      { label: 'ট্রেড ক্যাটের সাথে চ্যাট', action: 'chat' },
    ],
    learnTitle: 'জানুন',
    learn: [
      { label: 'কীভাবে কাজ করে', to: '/how-it-works' },
      { label: 'কী যাচাই করি', to: '/what-we-check' },
      { label: 'সাধারণ সমস্যা', to: '/what-we-check#problems' },
    ],
    langTitle: 'ভাষা',
    note: 'মেরিডিয়ান পরামর্শ দেয়। চূড়ান্ত কোড ও মূল্য সবসময় আপনার ব্যাংক এবং বাংলাদেশ কাস্টমস ট্যারিফ শিডিউলের সাথে মিলিয়ে নিন।',
    copyright: '© ২০২৬ মেরিডিয়ান ট্রেডচেকার',
  },
};

export const SITE_COPY: Record<Lang, SiteCopy> = { en, bn };
