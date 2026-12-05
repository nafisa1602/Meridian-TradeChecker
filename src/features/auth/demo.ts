// The demo account shown in the Round 1 video and offered on the Sign in page.
export const DEMO_PASSWORD = 'demo1234';

export const DEMO_ACCOUNT = {
  name: 'Rahim Uddin',
  company: 'Rahim Knit Ltd',
  contact: 'demo@meridian.demo',
  erc: 'RA-0123456',
  address: 'Plot 14, BSCIC Industrial Area, Narayanganj',
  isDemo: true,
} as const;

export function isDemoContact(contact: string): boolean {
  return contact.trim().toLowerCase() === DEMO_ACCOUNT.contact;
}
