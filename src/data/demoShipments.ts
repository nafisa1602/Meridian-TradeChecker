// Made-up shipment history for the demo account's dashboard.
// A-0142 is the live sample: its status follows the check flow's approval and it
// opens the real check screens. The older shipments open a read-only details page.

export type ShipmentStatus = 'needs_fixes' | 'approved';
export type PaperId = 'lc' | 'invoice' | 'packing' | 'exp' | 'bond';

type Text = { en: string; bn: string };

export interface DashboardRow {
  id: string;
  goods: Text;
  qty: number;
  /** ISO date, yyyy-mm-dd */
  date: string;
  status: ShipmentStatus;
  /** true = the live sample, opened in the check flow; false = past shipment details page. */
  live: boolean;
}

export interface ShipmentDetail extends DashboardRow {
  buyer: string;
  lcNo: string;
  hsCode: string;
  invoiceUsd: number;
  lcUsd: number;
  /** ISO date the owner approved the papers. */
  approvedOn: string;
  papers: PaperId[];
  /** What was fixed before approval. Empty = nothing needed fixing. */
  fixes: Text[];
}

const ALL_PAPERS: PaperId[] = ['lc', 'invoice', 'packing', 'exp', 'bond'];

const PAST_SHIPMENTS: ShipmentDetail[] = [
  {
    id: 'A-0139',
    goods: { en: "Ladies' knit cardigan", bn: 'মেয়েদের নিট কার্ডিগান' },
    qty: 2400,
    date: '2026-11-18',
    status: 'approved',
    live: false,
    buyer: 'Nordhavn Retail AS',
    lcNo: 'LC-0912-26',
    hsCode: '6110.20',
    invoiceUsd: 31200,
    lcUsd: 31500,
    approvedOn: '2026-11-19',
    papers: ALL_PAPERS,
    fixes: [
      {
        en: 'Packing list gross weight changed from 612 kg to 621 kg to match the cartons.',
        bn: 'কার্টনের সাথে মেলাতে প্যাকিং লিস্টের মোট ওজন ৬১২ কেজি থেকে ৬২১ কেজি করা হয়েছে।',
      },
    ],
  },
  {
    id: 'A-0137',
    goods: { en: "Boys' cotton T-shirt", bn: 'ছেলেদের কটন টি-শার্ট' },
    qty: 6000,
    date: '2026-11-02',
    status: 'approved',
    live: false,
    buyer: 'Hallbrook Kids Ltd',
    lcNo: 'LC-0874-26',
    hsCode: '6109.10',
    invoiceUsd: 27000,
    lcUsd: 27000,
    approvedOn: '2026-11-03',
    papers: ALL_PAPERS,
    fixes: [],
  },
];

/** Rows for the dashboard list, newest first. New (non-demo) accounts have none. */
export function dashboardRows(account: { isDemo?: boolean } | null, sampleApproved: boolean): DashboardRow[] {
  if (!account?.isDemo) return [];
  return [
    {
      id: 'A-0142',
      goods: { en: "Men's cotton knit polo", bn: 'পুরুষদের কটন নিট পোলো' },
      qty: 4800,
      date: '2026-12-03',
      status: sampleApproved ? 'approved' : 'needs_fixes',
      live: true,
    },
    ...PAST_SHIPMENTS,
  ];
}

/** Details of a past shipment, or null (unknown id, the live sample, or a new account). */
export function shipmentDetail(account: { isDemo?: boolean } | null, id: string): ShipmentDetail | null {
  if (!account?.isDemo) return null;
  return PAST_SHIPMENTS.find((s) => s.id === id) ?? null;
}
