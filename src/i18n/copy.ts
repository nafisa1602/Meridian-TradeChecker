export type Lang = 'en' | 'bn';

export interface Copy {
  brandName: string;
  tagline: string;
  heroBadge: string;
  introHeading: string;
  introSubheading: string;
  seeHowItWorksBtn: string;
  choiceAgentTitle: string;
  choiceAgentDesc: string;
  choiceSelfTitle: string;
  choiceSelfDesc: string;
  choiceOr: string;
  howItWorksTitle: string;
  howSteps: Array<{ title: string; desc: string }>;
  actionSectionTitle: string;
  actionSectionSubtitle: string;
  demoTag: string;
  introOptionDemoTitle: string;
  introOptionDemoDesc: string;
  introOptionDemoBtn: string;
  introOptionUploadTitle: string;
  introOptionUploadDesc: string;
  introOptionUploadBtn: string;
  introTrustNote: string;
  backBtn: string;
  homeBtn: string;
  continueToInspectBtn: string;
  continueToFixesBtn: string;
  toggleSafeguardsShow: string;
  toggleSafeguardsHide: string;
  navUpload: string;
  navDemo: string;
  steps: {
    upload: { title: string };
    verdict: { title: string };
    inspect: { title: string };
    approve: { title: string };
  };
  uploadTitle: string;
  uploadSubtitle: string;
  dragHint: string;
  chooseFile: string;
  takePhoto: string;
  simulateBlurry: string;
  useSampleBatch: string;
  runCheck: string;
  blurryWarning: string;
  retakePhoto: string;
  fileReady: string;
  verdictLikelyRejected: string;
  verdictReview: string;
  verdictReady: string;
  approvedStamp: string;
  reviewHeader: string;
  reviewHeaderResolved: string;
  moneyAtRiskTitle: string;
  moneySavedTitle: string;
  bankFeeRisk: string;
  customsRisk: string;
  riskHelper: string;
  riskSavedHelper: string;
  flag1Title: string;
  flag1Detail: string;
  flag2Title: string;
  flag2Detail: string;
  inspectorTitle: string;
  inspectorSubtitle: string;
  tabHsCheck: string;
  tabLcCheck: string;
  tabAllDocs: string;
  safeguardsTitle: string;
  safeguards: Array<{ title: string; desc: string }>;
  draftedFixesTitle: string;
  draftedFixesSubtitle: string;
  fix1Label: string;
  fix2OptionInvoice: string;
  fix2OptionAmendment: string;
  ownerApprovesLabel: string;
  nothingAppliesHelper: string;
  approveButton: string;
  resetDemoButton: string;
  approvedBannerTitle: string;
  approvedBannerDesc: string;
  verifiedChecks: {
    hsCode: string;
    bondLicence: string;
    invoiceCap: string;
  };
  overLcCallout: string;
  bondMismatchCallout: string;
  bondMatchedCallout: string;
  lcMatchedCallout: string;
}

export const COPY: Record<Lang, Copy> = {
  en: {
    brandName: 'Meridian TradeChecker',
    tagline: 'Right papers, right code, paid on time.',
    heroBadge: 'For Bangladesh Garment Exporters & C&F Agents',
    introHeading: 'Check your export papers before the bank or customs sees them.',
    introSubheading:
      'Catch wrong HS codes and Letter of Credit mismatches in plain language. Nothing changes until you approve it.',
    seeHowItWorksBtn: 'See How It Works ↓',
    choiceAgentTitle: 'Let Trade Cat do it for me',
    choiceAgentDesc: 'Just chat and send photos of your papers. Trade Cat checks everything.',
    choiceSelfTitle: "I'll do it myself",
    choiceSelfDesc: 'Upload your papers step by step.',
    choiceOr: 'or',
    howItWorksTitle: 'How It Works',
    howSteps: [
      {
        title: 'Upload or Snap Photos',
        desc: 'Drop your 5 core export PDFs or phone photos.',
      },
      {
        title: 'Instant Cross-Check',
        desc: 'Meridian spots wrong HS codes and L/C discrepancies in plain English/Bangla.',
      },
      {
        title: 'Approve & Export Cleanly',
        desc: 'Review every suggested fix; nothing changes until you approve it.',
      },
    ],
    actionSectionTitle: 'Ready to test a shipment?',
    actionSectionSubtitle:
      'Explore a preloaded case with real discrepancies or upload your own 5-document batch.',
    demoTag: '2 Hidden Errors Inside',
    introOptionDemoTitle: 'Try Sample Shipment (A-0142)',
    introOptionDemoDesc:
      'Walk through a real garment export batch with 2 hidden errors and see how Meridian catches them.',
    introOptionDemoBtn: 'Open Sample Shipment →',
    introOptionUploadTitle: 'Upload Your 5 Documents',
    introOptionUploadDesc:
      'Drop PDFs or snap phone photos of your L/C, Commercial Invoice, Packing List, EXP, and Bond Licence.',
    introOptionUploadBtn: 'Start New Upload →',
    introTrustNote: 'Built for Bangladesh garment exporters & C&F agents • EN / বাংলা',
    backBtn: 'Back',
    homeBtn: 'Home',
    continueToInspectBtn: 'Compare the papers',
    continueToFixesBtn: 'Review Drafted Fixes',
    toggleSafeguardsShow: 'How we checked this (4 safeguards)',
    toggleSafeguardsHide: 'Hide 4 safeguards',
    navUpload: 'Upload 5 Documents',
    navDemo: 'Shipment A-0142',
    steps: {
      upload: { title: 'Upload' },
      verdict: { title: 'Results' },
      inspect: { title: 'Compare papers' },
      approve: { title: 'Approve' },
    },
    uploadTitle: 'Upload 5 Export Documents in One Batch',
    uploadSubtitle:
      'Drop PDFs or take phone photos. We check them together before you send anything to the bank or customs.',
    dragHint: 'Drop PDF or photo here',
    chooseFile: 'Choose file',
    takePhoto: 'Camera',
    simulateBlurry: 'Test blurry photo check',
    useSampleBatch: 'Load Sample Shipment A-0142',
    runCheck: 'Run Verification Check',
    blurryWarning:
      'This photo looks blurry — text may be hard to read. Please retake it in brighter light before submitting.',
    retakePhoto: 'Retake / Replace',
    fileReady: 'Clear & readable',
    verdictLikelyRejected: 'Bank may reject',
    verdictReview: 'Review',
    verdictReady: 'Ready',
    approvedStamp: 'APPROVED',
    reviewHeader: '2 problems to fix before you submit',
    reviewHeaderResolved: 'Everything matches. Ready for the bank and customs.',
    moneyAtRiskTitle: 'Money at risk',
    moneySavedTitle: 'Money saved',
    bankFeeRisk: 'Bank fee',
    customsRisk: 'Customs fine or delay',
    riskHelper: 'If you submit the papers as they are.',
    riskSavedHelper: 'No bank fee and no customs hold.',
    flag1Title: '1. Product code looks wrong',
    flag1Detail:
      'Your polo shirt is knitted (100% Cotton Knit), so its customs code should start with 61 (6105.10), not 62 (woven). Heading 6105 is also on your Bond Licence.',
    flag2Title: '2. Invoice is more than the LC allows',
    flag2Detail:
      'Your invoice total is USD 48,250, but the LC allows at most USD 48,000. That is USD 250 too much.',
    inspectorTitle: 'Compare your papers',
    inspectorSubtitle:
      'Click a problem above to see the lines that don\'t match.',
    tabHsCheck: 'HS Code / Customs Check',
    tabLcCheck: 'LC / Bank Check',
    tabAllDocs: 'All 5 Documents',
    safeguardsTitle: '4 Built-in Customs Safeguards',
    safeguards: [
      {
        title: '1. Reads garment details',
        desc: 'Extracts knit vs. woven, fibre mix (100% cotton), garment type (polo), and gender (men’s).',
      },
      {
        title: '2. Applies tariff rules',
        desc: 'Knitted or crocheted garments map to Chapter 61; woven garments map to Chapter 62.',
      },
      {
        title: '3. Official BD Tariff lookup',
        desc: 'Shows top-3 matching Bangladesh Tariff Schedule codes (6105.10, 6105.20, 6205.20) — never invents a code.',
      },
      {
        title: '4. Bond Licence match',
        desc: 'Verifies the code against authorized headings on Bond Licence #BL-4419 (6105, 6109, 6110).',
      },
    ],
    draftedFixesTitle: 'Meridian TradeChecker Drafted Corrections',
    draftedFixesSubtitle: 'Ready for your review',
    fix1Label: 'Commercial Invoice & EXP HS Code: 6205.20 → 6105.10',
    fix2OptionInvoice: 'Adjust Commercial Invoice Total: USD 48,250.00 → USD 48,000.00',
    fix2OptionAmendment: 'Keep USD 48,250.00 & send drafted LC amendment letter (+$250)',
    ownerApprovesLabel: 'Owner approves changes',
    nothingAppliesHelper: 'Nothing applies without approval.',
    approveButton: 'Approve & Apply Changes',
    resetDemoButton: 'Reset Demo',
    approvedBannerTitle: 'APPROVED — READY TO SHIP',
    approvedBannerDesc:
      'Owner-approved corrections have been applied to Shipment A-0142. Documents are aligned for bank & customs submission.',
    verifiedChecks: {
      hsCode: 'HS Code: 6105.10',
      bondLicence: 'Bond Licence Heading: 6105 Matched',
      invoiceCap: 'Invoice FOB / LC Cap: USD 48,000.00',
    },
    overLcCallout: '+$250 OVER LC LIMIT (0% / 0% TOLERANCE)',
    bondMismatchCallout: '6205 NOT LISTED ON BOND LICENCE — CUSTOMS MISMATCH RISK',
    bondMatchedCallout: '6105 AUTHORIZED ON BOND LICENCE #BL-4419',
    lcMatchedCallout: 'WITHIN LC FIELD 32B MAX AMOUNT (USD 48,000.00)',
  },
  bn: {
    brandName: 'মেরিডিয়ান ট্রেডচেকার',
    tagline: 'সঠিক কাগজ, সঠিক কোড, সময়মতো পেমেন্ট।',
    heroBadge: 'বাংলাদেশের গার্মেন্টস রপ্তানিকারক ও C&F এজেন্টদের জন্য',
    introHeading: 'ব্যাংক বা কাস্টমসে জমা দেওয়ার আগেই আপনার রপ্তানি কাগজ যাচাই করুন।',
    introSubheading:
      'সহজ ভাষায় ভুল HS Code (Harmonized Code) ও LC (Letter of Credit)-এর অসঙ্গতি ধরুন। আপনার অনুমোদন ছাড়া কোনো কিছুই পরিবর্তন হবে না।',
    seeHowItWorksBtn: 'কীভাবে কাজ করে দেখুন ↓',
    choiceAgentTitle: 'ট্রেড ক্যাটকে দিয়ে করান',
    choiceAgentDesc: 'শুধু চ্যাট করুন আর কাগজের ছবি পাঠান। বাকিটা ট্রেড ক্যাট যাচাই করবে।',
    choiceSelfTitle: 'আমি নিজেই করব',
    choiceSelfDesc: 'ধাপে ধাপে নিজের কাগজ আপলোড করুন।',
    choiceOr: 'অথবা',
    howItWorksTitle: 'কীভাবে কাজ করে',
    howSteps: [
      {
        title: 'আপলোড বা ছবি তুলুন',
        desc: 'আপনার ৫টি মূল রপ্তানি কাগজের PDF বা ফোনে তোলা ছবি দিন।',
      },
      {
        title: 'তাৎক্ষণিক ক্রস-চেক',
        desc: 'মেরিডিয়ান সহজ বাংলা/ইংরেজিতে ভুল HS Code (Harmonized Code) ও LC (Letter of Credit) অসঙ্গতি ধরে।',
      },
      {
        title: 'অনুমোদন ও নিরাপদ রপ্তানি',
        desc: 'প্রস্তাবিত প্রতিটি সমাধান দেখুন; আপনার অনুমোদন ছাড়া কিছুই বদলাবে না।',
      },
    ],
    actionSectionTitle: 'শিপমেন্ট যাচাই করতে প্রস্তুত?',
    actionSectionSubtitle:
      'বাস্তব অসঙ্গতিসহ একটি স্যাম্পল কেস দেখুন অথবা আপনার নিজের ৫টি কাগজ আপলোড করুন।',
    demoTag: 'ভেতরে ২টি ভুল আছে',
    introOptionDemoTitle: 'স্যাম্পল শিপমেন্ট দেখুন (A-0142)',
    introOptionDemoDesc:
      'একটি বাস্তব গার্মেন্টস শিপমেন্টে থাকা ২টি ভুল কীভাবে ধরা পড়ে তা ধাপে ধাপে দেখুন।',
    introOptionDemoBtn: 'স্যাম্পল শিপমেন্ট খুলুন →',
    introOptionUploadTitle: 'আপনার ৫টি কাগজ আপলোড করুন',
    introOptionUploadDesc:
      'LC (Letter of Credit), ইনভয়েস, প্যাকিং লিস্ট, EXP ও বন্ড লাইসেন্সের PDF বা ফোনের ছবি দিন।',
    introOptionUploadBtn: 'নতুন আপলোড শুরু করুন →',
    introTrustNote: 'বাংলাদেশের গার্মেন্টস রপ্তানিকারক ও C&F এজেন্টদের জন্য • EN / বাংলা',
    backBtn: 'পেছনে যান',
    homeBtn: 'হোম',
    continueToInspectBtn: 'পাশাপাশি কাগজ তুলনা দেখুন',
    continueToFixesBtn: 'প্রস্তাবিত সংশোধন দেখুন',
    toggleSafeguardsShow: 'কীভাবে যাচাই করা হলো (৪টি সুরক্ষা)',
    toggleSafeguardsHide: '৪টি সুরক্ষা লুকান',
    navUpload: '৫টি কাগজ আপলোড',
    navDemo: 'শিপমেন্ট A-0142',
    steps: {
      upload: { title: 'আপলোড' },
      verdict: { title: 'ফলাফল' },
      inspect: { title: 'কাগজ মেলান' },
      approve: { title: 'অনুমোদন' },
    },
    uploadTitle: 'একসাথে ৫টি রপ্তানি কাগজ আপলোড করুন',
    uploadSubtitle:
      'PDF বা ফোনে তোলা ছবি দিন। ব্যাংক বা কাস্টমসে জমা দেওয়ার আগেই আমরা সব কাগজ একসাথে মিলিয়ে দেখি।',
    dragHint: 'এখানে PDF বা ছবি ছাড়ুন',
    chooseFile: 'ফাইল বাছুন',
    takePhoto: 'ক্যামেরা',
    simulateBlurry: 'ঝাপসা ছবি পরীক্ষা করুন',
    useSampleBatch: 'স্যাম্পল শিপমেন্ট A-0142 লোড করুন',
    runCheck: 'যাচাই শুরু করুন',
    blurryWarning:
      'এই ছবিটি ঝাপসা দেখাচ্ছে — লেখা পড়া কঠিন হতে পারে। অনুগ্রহ করে ভালো আলোতে আবার ছবি তুলুন।',
    retakePhoto: 'আবার তুলুন / বদলান',
    fileReady: 'পরিষ্কার ও পাঠযোগ্য',
    verdictLikelyRejected: 'বাতিল হওয়ার ঝুঁকি',
    verdictReview: 'পর্যালোচনা প্রয়োজন',
    verdictReady: 'জমার জন্য প্রস্তুত',
    approvedStamp: 'অনুমোদিত',
    reviewHeader: 'সাবমিট করার আগে ২টি বিষয় যাচাই করুন',
    reviewHeaderResolved: 'সব মিলেছে। ব্যাংক ও কাস্টমসে জমার জন্য প্রস্তুত।',
    moneyAtRiskTitle: 'ঝুঁকিতে থাকা টাকা',
    moneySavedTitle: 'জমার আগেই সুরক্ষিত অর্থ',
    bankFeeRisk: 'ব্যাংক ফি',
    customsRisk: 'কাস্টমস জরিমানা / বিলম্ব',
    riskHelper: 'কাগজ এখন যেমন আছে তেমন জমা দিলে।',
    riskSavedHelper: 'ব্যাংক ফি বা কাস্টমসে আটকে থাকা নেই।',
    flag1Title: '১. পণ্যের HS Code (Harmonized Code) ভুল দেখাচ্ছে',
    flag1Detail:
      '১. আপনার পোলো শার্টটি নিটেড (Knitted), তাই এর HS Code (Harmonized Code) ৬২ নয় — ৬১ দিয়ে শুরু হওয়া উচিত (6105.10)। বন্ড লাইসেন্সেও ৬১০৫ আছে।',
    flag2Title: '২. ইনভয়েসের মূল্য LC (Letter of Credit)-এর সীমা ছাড়িয়েছে',
    flag2Detail:
      '২. ইনভয়েসের মোট মূল্য (USD 48,250) LC (Letter of Credit)-এর সর্বোচ্চ সীমার (USD 48,000) চেয়ে $২৫০ বেশি।',
    inspectorTitle: 'কাগজ মিলিয়ে দেখুন',
    inspectorSubtitle:
      'ওপরের যেকোনো বিষয়ে ক্লিক করলে সংশ্লিষ্ট কাগজের অসঙ্গতিপূর্ণ লাইনগুলো পাশাপাশি দেখাবে।',
    tabHsCheck: 'HS Code (Harmonized Code) ও কাস্টমস যাচাই',
    tabLcCheck: 'LC (Letter of Credit) ও ব্যাংক যাচাই',
    tabAllDocs: 'সব ৫টি কাগজ',
    safeguardsTitle: '৪টি অন্তর্নির্মিত কাস্টমস সুরক্ষা',
    safeguards: [
      {
        title: '১. পোশাকের বিবরণ পড়া',
        desc: 'নিট বনাম ওভেন, সুতার ধরন (১০০% কটন), পোশাকের ধরন (পোলো) ও বিভাগ শনাক্ত করে।',
      },
      {
        title: '২. ট্যারিফ নিয়ম প্রয়োগ',
        desc: 'নিটেড পোশাক Chapter 61 এবং ওভেন পোশাক Chapter 62-এর অধীনে পড়ে।',
      },
      {
        title: '৩. সরকারি ট্যারিফ শিডিউল যাচাই',
        desc: 'বাংলাদেশ ট্যারিফ শিডিউল থেকে সেরা ৩টি HS Code (Harmonized Code) দেখায় (6105.10, 6105.20, 6205.20) — কখনোই মনগড়া কোড দেয় না।',
      },
      {
        title: '৪. বন্ড লাইসেন্স মিলিয়ে দেখা',
        desc: 'বন্ড লাইসেন্স #BL-4419-এর অনুমোদিত কোডের (6105, 6109, 6110) সাথে মিল আছে কিনা তা যাচাই করে।',
      },
    ],
    draftedFixesTitle: 'মেরিডিয়ান ট্রেডচেকারের প্রস্তাবিত সংশোধন',
    draftedFixesSubtitle: 'আপনার পর্যালোচনার জন্য প্রস্তুত',
    fix1Label: 'কমার্শিয়াল ইনভয়েস ও EXP-এর HS Code (Harmonized Code): 6205.20 → 6105.10',
    fix2OptionInvoice: 'কমার্শিয়াল ইনভয়েস মোট মূল্য সমন্বয়: USD 48,250.00 → USD 48,000.00',
    fix2OptionAmendment: 'USD 48,250.00 রেখে LC (Letter of Credit) সংশোধনের খসড়া চিঠি পাঠান (+$২৫০)',
    ownerApprovesLabel: 'মালিক পরিবর্তনগুলো অনুমোদন করেছেন',
    nothingAppliesHelper: 'অনুমোদন ছাড়া কোনো কিছুই পরিবর্তন হবে না।',
    approveButton: 'অনুমোদন ও প্রয়োগ করুন',
    resetDemoButton: 'ডেমো রিসেট করুন',
    approvedBannerTitle: 'APPROVED — READY TO SHIP',
    approvedBannerDesc:
      'মালিকের অনুমোদনে শিপমেন্ট A-0142-এর সংশোধনগুলো প্রয়োগ করা হয়েছে। কাগজগুলো এখন ব্যাংক ও কাস্টমসে জমার জন্য প্রস্তুত।',
    verifiedChecks: {
      hsCode: 'HS Code (Harmonized Code): 6105.10',
      bondLicence: 'বন্ড লাইসেন্স হেডিং: 6105 মিলেছে',
      invoiceCap: 'ইনভয়েস FOB / LC (Letter of Credit) সীমা: USD 48,000.00',
    },
    overLcCallout: 'LC (Letter of Credit) সীমার চেয়ে +$২৫০ বেশি (০% / ০% টলারেন্স)',
    bondMismatchCallout: 'বন্ড লাইসেন্সে 6205 নেই — কাস্টমসে আটকে যাওয়ার ঝুঁকি',
    bondMatchedCallout: 'বন্ড লাইসেন্স #BL-4419-এ 6105 অনুমোদিত আছে',
    lcMatchedCallout: 'LC (Letter of Credit) ফিল্ড 32B সর্বোচ্চ সীমার (USD 48,000.00) মধ্যে আছে',
  },
};
