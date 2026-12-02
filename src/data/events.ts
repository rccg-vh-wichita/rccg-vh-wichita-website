/*
 * Events content — the one file to edit when events change.
 *
 * UPCOMING EVENTS
 *   Add an entry to `upcomingEvents`. Each one disappears from the site on its
 *   own once `end` has passed (checked at build time AND in the visitor's
 *   browser, so it hides even if the site isn't redeployed).
 *   Dates use ISO format with the Central-time offset:
 *     -06:00 in winter (CST, Nov–Mar), -05:00 in summer (CDT, Mar–Nov).
 *
 * WEEKLY ANNOUNCEMENTS
 *   `announcementsUrl` is the link behind the weekly announcements QR code.
 *   Update what that link points to each week; the site keeps linking to it.
 */

export type UpcomingEvent = {
  slug: string;
  title: string;
  tagline: string;
  start: string;
  end: string;
  venue: string;
  highlights?: string[];
  dressCode?: string;
  note?: string;
  cta?: { label: string; href: string };
  /** Accent colors for the feature card, so each event can carry its own look */
  theme?: { base: string; accent: string; ink: string };
};

export type RecurringEvent = {
  name: string;
  kind: string;
  when: string;
  description: string;
};

export const announcementsUrl = 'https://qr-codes.io/DAaVi1';

export const upcomingEvents: UpcomingEvent[] = [
  {
    slug: 'married-couples-seminar-2026',
    title: 'Married Couples Seminar',
    tagline: 'Strengthening love, building lasting marriages.',
    start: '2026-12-12T18:00:00-06:00',
    end: '2026-12-12T20:00:00-06:00',
    venue: '1701 S Sedgwick St, Wichita, KS 67213',
    highlights: ['Food', 'Games', 'Lots more'],
    dressCode: 'Date Night Elegance',
    note: 'Attendance is strictly for couples attending together.',
    cta: {
      label: 'Register your interest',
      href: 'https://docs.google.com/forms/d/e/1FAIpQLSfZmCsl0EGDtMSCPgekgIN1SHYahBxhpL6Ws1iPSiynTwFZlg/viewform'
    },
    theme: { base: '#5c1424', accent: '#e2b25a', ink: '#fbf1e4' }
  }
];

/* Shown alongside the monthly services in site.ts, in the same list. */
export const monthlyEvents = [
  {
    name: 'Night Vigil',
    cadence: 'Once a month',
    time: '10:00 PM'
  }
];

export const yearlyEvents: RecurringEvent[] = [
  {
    name: 'Multicultural Praise Sunday',
    kind: 'Worship',
    when: 'Once a year',
    description:
      'A Sunday of praise and worship that celebrates the many cultures and heritages that make up our church family.'
  },
  {
    name: 'Diaper Giveaway',
    kind: 'Outreach',
    when: 'Once a year',
    description:
      'Free diapers, wipes, and baby essentials for local families in Wichita.'
  },
  {
    name: 'Mental Health Sunday',
    kind: 'Wellbeing',
    when: 'Once a year',
    description:
      'An honest conversation about faith, mental health, and getting support.'
  }
];
