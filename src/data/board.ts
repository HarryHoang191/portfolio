// What the workspace on the homepage lays out for each project: every real screen we have,
// in groups, each with a short caption. Images are the same files the case studies use.

import { asset } from './asset'

/** `w` and `h` are the frame's size in points (the captures are @2x); `ratio` is w / h. */
export type Frame = { src: string; caption: string; w: number; h: number; ratio: number }
export type Group = { name: string; frames: Frame[] }

/** Frame sizes in points: a phone capture, a cropped brand sign-in and a celebration capture (all @2x). */
type Size = [number, number]
const PHONE: Size = [390, 844]
const SIGN_IN: Size = [390, 738]
const MOMENT: Size = [312, 675]
const frame = (src: string, caption: string, [w, h]: Size): Frame => ({ src, caption, w, h, ratio: w / h })

const w = (slug: string, name: string) => asset(`/work/${slug}/${name}.webp`)
const lc = (name: string) => asset(`/images/lc-${name}-1600.webp`)

const phones = (slug: string, list: [string, string][], size = PHONE): Frame[] => list.map(([name, caption]) => frame(w(slug, name), caption, size))

export const boards: Record<string, Group[]> = {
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
  'zoo-fit': [
    {
      name: 'Five brands',
      frames: phones(
        'zoofit',
        [
          ['brand-zoo', 'Zoo Fit'],
          ['brand-plus', 'Plus Fitness'],
          ['brand-clublime', 'Club Lime'],
          ['brand-hiit', 'HIIT Republic'],
          ['brand-worldgym', 'World Gym'],
        ],
        SIGN_IN,
      ),
    },
    {
      name: 'Streaks',
      frames: phones('zoofit', [
        ['home', 'Home and the weekly streak'],
        ['streak', 'Streak calendar'],
        ['achievements', 'Achievements'],
        ['tier', 'Tier'],
      ]),
    },
    {
      name: 'Moments',
      frames: phones(
        'zoofit',
        [
          ['moment-started', 'Streak started'],
          ['moment-milestone', 'Milestone'],
          ['moment-badge', 'Badge unlocked'],
        ],
        MOMENT,
      ),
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
