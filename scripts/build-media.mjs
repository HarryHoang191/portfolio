// Turns the captures in motion/public into the images the case studies use (public/work).
// Usage: npm run media
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(root, 'motion', 'public')
const OUT = path.join(root, 'public', 'work')

/** [source in motion/public, output name, options] — a screen is 390 pt wide, saved at 2×. */
const images = {
  echarge: [
    ['echarge/App-Ext-CameraQR.png', 'scan'],
    ['echarge/Web-Confirm.png', 'web-confirm'],
    ['echarge/Web-Charging.png', 'web-charging'],
    ['echarge/Web-Receipt.png', 'web-receipt'],
    ['echarge/App-Loc-Confirm.png', 'confirm'],
    ['echarge/App-Loc-Starting.png', 'starting'],
    ['echarge/App-Loc-Charging-A.png', 'charging'],
    ['echarge/App-Loc-Charging-AC.png', 'charging-ac'],
    ['echarge/App-Loc-Stale.png', 'stale'],
    ['echarge/App-Loc-Paused.png', 'paused'],
    ['echarge/App-Loc-Fault.png', 'fault'],
    ['echarge/App-Loc-IdleFee.png', 'idle-fee'],
    ['echarge/App-Loc-LockScreen.png', 'lock-screen'],
    ['echarge/App-Loc-Receipt-Guest.png', 'receipt'],
    ['echarge/App-Loc-Map.png', 'map'],
    ['echarge/App-Loc-EvDetails-Plugs-hei4.png', 'site'],
  ],
  // Club Lime: the refined member app (rounds 1a to 4a) and the weekly streak, captured from the
  // design canvases with a sample member (motion/capture/clublime.mjs).
  clublime: [
    ['clublime/refine-4a-home.png', 'home'],
    ['clublime/refine-4a-classes.png', 'classes'],
    ['clublime/refine-4a-club-detail.png', 'club'],
    ['clublime/refine-4a-coach-health.png', 'health'],
    ['clublime/refine-4a-coach-health-ai.png', 'health-ai'],
    ['clublime/refine-4a-edit-profile-sheet.png', 'edit-profile'],
    ['clublime/refine-3a-class-detail.png', 'class-detail'],
    ['clublime/refine-3a-classes.png', 'classes-3a'],
    ['clublime/refine-3a-coach-workouts-accent-fix.png', 'workouts'],
    ['clublime/refine-1a-home.png', 'round-1a'],
    ['clublime/refine-1b-home.png', 'round-1b'],
    ['clublime/refine-1c-home.png', 'round-1c'],
    ['clublime/refine-2a-home.png', 'round-2a'],
    ['clublime/streak-refined-1-revised-homepage.png', 'streak-home'],
    ['clublime/streak-refined-2-streak-detail.png', 'streak-detail'],
    ['clublime/streak-refined-2b-week-selected-visit-records.png', 'streak-week'],
    ['clublime/streak-flow-milestone-history.png', 'streak-milestones'],
    ['clublime/streak-flow-post-visit-update-push.png', 'streak-push'],
    ['clublime/streak-flow-milestone-celebration-dismissible.png', 'streak-celebration'],
    ['clublime/streak-flow-empty-state-new-member.png', 'streak-empty'],
    ['clublime/streak-flow-loading-syncing-stale-error.png', 'streak-states'],
    ['clublime/streak-refined-card-states.png', 'streak-card-states', { width: 1600 }],
  ],
  supp: [
    ['supp/concept/home.png', 'home', { crop: true }],
    ['supp/concept/shop.png', 'shop', { crop: true }],
    ['supp/concept/product.png', 'product', { crop: true }],
    ['supp/concept/coach.png', 'coach'],
    ['supp/concept/cart.png', 'cart'],
    ['supp/onboarding/intro.png', 'onboarding-intro'],
    ['supp/onboarding/goal.png', 'onboarding-goal'],
    ['supp/onboarding/days.png', 'onboarding-days'],
    ['supp/onboarding/avoid.png', 'onboarding-avoid'],
    ['supp/onboarding/ready.png', 'onboarding-ready'],
    ['supp/boards/08-new-sign-in.png', 'sign-in'],
    ['supp/boards/01-dev-welcome-1-of-3.png', 'before-welcome'],
    ['supp/boards/02-new-welcome-1-of-3.png', 'after-welcome'],
    ['supp/boards/13-dev-shop-home.png', 'before-shop', { crop: true }],
    ['supp/boards/14-new-shop-home.png', 'after-shop', { crop: true }],
    ['supp/boards/15-dev-product.png', 'before-product', { crop: true }],
    ['supp/boards/16-new-product.png', 'after-product', { crop: true }],
  ],
}

// `npm run media -- streak-` rebuilds only the images whose name contains "streak-".
const only = process.argv[2]

for (const [slug, list] of Object.entries(images)) {
  fs.mkdirSync(path.join(OUT, slug), { recursive: true })
  for (const [src, name, opts = {}] of list) {
    if (only && !name.includes(only)) continue
    let img = sharp(path.join(SRC, src))
    // `top` cuts that many source pixels off the top of the capture.
    if (opts.top) {
      const { width, height } = await img.metadata()
      img = sharp(await img.extract({ left: 0, top: opts.top, width, height: height - opts.top }).png().toBuffer())
    }
    img = img.resize({ width: opts.width ?? 780 })
    // Long scrolling screens are cut to one phone height.
    if (opts.crop) img = sharp(await img.png().toBuffer()).extract({ left: 0, top: 0, width: 780, height: 1688 })
    const info = await img.webp({ quality: 80 }).toFile(path.join(OUT, slug, `${name}.webp`))
    console.log(`${slug}/${name}.webp`, `${info.width}×${info.height}`, `${Math.round(info.size / 1024)} KB`)
  }
}
