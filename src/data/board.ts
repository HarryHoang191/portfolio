// What the workspace on the homepage lays out for each project: every real screen we have,
// in groups, each with a short caption. Images are the same files the case studies use.

import { asset } from './asset'

/** `w` and `h` are the frame's size in points (the captures are @2x); `ratio` is w / h. */
export type Frame = { src: string; caption: string; w: number; h: number; ratio: number }
export type Group = { name: string; frames: Frame[] }

/** Frame sizes in points: a phone capture (@2x) and a Club Lime canvas screen (402 × 874 pt, saved 390 wide). */
type Size = [number, number]
const PHONE: Size = [390, 844]
const LIME: Size = [390, 848]
const frame = (src: string, caption: string, [w, h]: Size): Frame => ({ src, caption, w, h, ratio: w / h })

const w = (slug: string, name: string) => asset(`/work/${slug}/${name}.webp`)
const lc = (name: string) => asset(`/images/lc-${name}-1600.webp`)

const phones = (slug: string, list: [string, string][], size = PHONE): Frame[] => list.map(([name, caption]) => frame(w(slug, name), caption, size))
/** Desktop screens and slides, at their pixel size. */
const screens = (slug: string, list: [string, string, number, number][]): Frame[] => list.map(([name, caption, fw, fh]) => frame(w(slug, name), caption, [fw, fh]))

export const boards: Record<string, Group[]> = {
  hamlet: [
    {
      name: 'Booking and checkout',
      frames: screens('hamlet', [
        ['bookings', 'Bookings grid', 1321, 789],
        ['book-desk', 'Book a flexi desk', 581, 538],
        ['book-repeat', 'Repeat booking', 583, 536],
        ['add-weekly', 'Weekly series', 557, 526],
        ['edit-instance', 'This instance', 563, 502],
        ['edit-series', 'The whole series', 557, 527],
        ['checkout-details', 'Checkout: your information', 1212, 735],
        ['checkout-payment', 'Payment', 684, 303],
        ['checkout-done', 'Done', 668, 379],
      ]),
    },
    {
      name: 'Calendars',
      frames: screens('hamlet', [
        ['day-passes', 'Day passes', 1311, 844],
        ['day-pass', 'A day pass, by hour', 1536, 1152],
        ['month', 'My bookings, month', 1426, 910],
        ['my-bookings', 'My bookings, week', 1422, 904],
        ['my-bookings-day', 'A day selected', 1398, 878],
      ]),
    },
    {
      name: 'Operations',
      frames: screens('hamlet', [
        ['conflicts', 'Clashes found', 624, 402],
        ['conflicts-resolved', 'None left', 668, 430],
        ['check-ins', 'Check-ins', 696, 372],
        ['check-ins-no-show', 'A no-show', 684, 368],
        ['inventory', 'Inventory', 1400, 828],
        ['item-details', 'New item: details', 707, 498],
        ['item-leasing', 'New item: controls', 633, 504],
        ['item-portal', 'New item: portal', 633, 496],
        ['resources', 'Resources by week', 1400, 828],
      ]),
    },
    {
      name: 'Responsive and system',
      frames: screens('hamlet', [
        ['responsive-checkout', 'Checkout on three devices', 1600, 683],
        ['responsive-home', 'Home on three devices', 1600, 648],
        ['process', 'Process', 1600, 1024],
        ['design-system', 'Design system V2', 1600, 900],
      ]),
    },
  ],
  'talent-hub': [
    {
      name: 'Screens',
      frames: screens('talent-hub', [
        ['dashboard', 'Dashboard', 1330, 875],
        ['sign-in', 'Sign in', 1600, 1021],
        ['candidates', 'Candidates by stage', 1300, 1150],
        ['quickview', 'Quickview', 1340, 1600],
        ['employees', 'Employees', 1190, 1025],
      ]),
    },
    {
      name: 'Features',
      frames: screens('talent-hub', [
        ['overview', 'Three views', 1600, 1115],
        ['create-job', 'Create a job', 1600, 1015],
        ['sign-up', 'Sign up', 1600, 2030],
        ['navbar', 'Navigation', 1600, 1206],
        ['components', 'Reused components', 1600, 1380],
      ]),
    },
    {
      name: 'Research',
      frames: screens('talent-hub', [
        ['challenge', 'Challenge and goal', 1600, 1104],
        ['timeline', 'Timeline', 1600, 1110],
        ['benchmark', 'Benchmark', 1600, 1102],
        ['findings', 'Key findings', 1600, 943],
        ['stories', 'User stories', 1600, 1811],
        ['flows', 'Flows', 1576, 2400],
        ['wireframe', 'Wireframe', 1600, 2316],
        ['grid', 'Grid', 1600, 1115],
        ['type', 'Manrope', 1600, 1058],
      ]),
    },
  ],
  'club-lime': [
    {
      name: 'Round 4 · Campaign',
      frames: phones(
        'clublime',
        [
          ['home', 'Home'],
          ['classes', 'Book classes'],
          ['club', 'Club detail'],
          ['health', 'Coach Health'],
          ['health-ai', 'AI insights, empty'],
          ['edit-profile', 'Edit profile'],
        ],
        LIME,
      ),
    },
    {
      name: 'Round 3 · iOS layouts',
      frames: phones(
        'clublime',
        [
          ['classes-3a', 'Classes'],
          ['class-detail', 'Class detail'],
          ['workouts', 'Inset accent bar'],
        ],
        LIME,
      ),
    },
    {
      name: 'Rounds 1 and 2',
      frames: phones(
        'clublime',
        [
          ['round-1a', '1 · Layered'],
          ['round-1b', '1 · Tiles'],
          ['round-1c', '1 · Club glow'],
          ['round-2a', '2 · No glow'],
        ],
        LIME,
      ),
    },
    {
      name: 'Weekly streak',
      frames: [
        ...phones('clublime', [
          ['streak-home', 'Home'],
          ['streak-detail', 'Streak detail'],
          ['streak-week', 'A week’s visits'],
          ['streak-milestones', 'Milestones'],
          ['streak-celebration', 'Eight weeks straight'],
          ['streak-push', 'After the visit'],
          ['streak-empty', 'A new member'],
          ['streak-states', 'Card states'],
        ]),
        frame(w('clublime', 'streak-card-states'), 'Every state of the card', [1244, 1337]),
      ],
    },
  ],
  'viva-echarge': [
    {
      name: 'One scan',
      frames: phones('echarge', [
        ['scan', 'Scan the bay'],
        ['site', 'Site and chargers'],
        ['confirm', 'Rates and the hold, up front'],
        ['starting', 'What happens next'],
        ['charging', 'Charging, DC fast'],
        ['receipt', 'Receipt, hold released'],
      ]),
    },
    {
      name: 'When it goes wrong',
      frames: phones('echarge', [
        ['stale', 'Reconnecting'],
        ['paused', 'Paused by the car'],
        ['fault', 'Charger fault'],
        ['idle-fee', 'Idle fees, after the warning'],
        ['charging-ac', 'AC: no invented percentage'],
      ]),
    },
    {
      name: 'Around it',
      frames: phones('echarge', [
        ['map', 'Map of free bays'],
        ['lock-screen', 'Live Activity'],
      ]),
    },
    {
      name: 'No app, on the web',
      frames: phones('echarge', [
        ['web-confirm', 'Pay in the browser'],
        ['web-charging', 'Live progress'],
        ['web-receipt', 'App offered after'],
      ]),
    },
  ],
  'supp-society': [
    {
      name: 'Before',
      frames: phones('supp', [
        ['before-welcome', 'Old welcome'],
        ['before-shop', 'Old shop'],
        ['before-product', 'Old product page'],
      ]),
    },
    {
      name: 'After, in Flutter',
      frames: phones('supp', [
        ['after-welcome', 'New welcome'],
        ['after-shop', 'New shop'],
        ['after-product', 'New product page'],
      ]),
    },
    {
      name: 'Shop and cart',
      frames: phones('supp', [
        ['sign-in', 'No password field'],
        ['home', 'Home'],
        ['shop', 'Shop'],
        ['product', 'Product and a Coach pick'],
        ['cart', 'Cart'],
      ]),
    },
    {
      name: 'Coach concept',
      frames: phones('supp', [
        ['onboarding-intro', 'Four questions'],
        ['onboarding-goal', 'Goal'],
        ['onboarding-days', 'Days a week'],
        ['onboarding-avoid', 'Anything to avoid'],
        ['onboarding-ready', 'Picks are ready'],
        ['coach', 'Ask Coach'],
      ]),
    },
  ],
  'lc-pharmacy': [
    {
      name: 'Research',
      frames: [
        frame(lc('timeline'), 'Timeline', [1600, 1138]),
        frame(lc('user-flow'), 'User flow', [1600, 743]),
        frame(lc('heuristics'), 'Heuristic analysis', [1600, 1179]),
      ],
    },
    {
      name: 'Redesign',
      frames: [
        frame(lc('redesign'), 'Home, onboarding, prescription', [1600, 1014]),
        frame(lc('cart'), 'Checkout in three steps', [1600, 984]),
        frame(lc('prescription'), 'Prescriptions, app and web', [1600, 984]),
      ],
    },
  ],
}

export const frameCount = (slug: string) => (boards[slug] ?? []).reduce((n, g) => n + g.frames.length, 0)
