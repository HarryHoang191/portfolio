// Turns the captures in motion/public into the images and clips the case studies use (public/work).
// Usage: npm run media
import { execFileSync } from 'node:child_process'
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
  zoofit: [
    ['zoofit/Main.png', 'home'],
    ['zoofit/Streak.png', 'streak'],
    ['zoofit/Tier.png', 'tier'],
    ['zoofit/Achievements.png', 'achievements'],
    // The five brands from the current Flutter build (brand preview, 2026-12-01). The top is cut off
    // below the debug environment chip, which only the development build shows.
    ['zoofit/brands/zoo-signin.png', 'brand-zoo', { top: 340 }],
    ['zoofit/brands/plus-signin.png', 'brand-plus', { top: 340 }],
    ['zoofit/brands/clublime-signin.png', 'brand-clublime', { top: 340 }],
    ['zoofit/brands/hiit-signin.png', 'brand-hiit', { top: 340 }],
    ['zoofit/brands/worldgym-signin.png', 'brand-worldgym', { top: 340 }],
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

// `npm run media -- brand-` rebuilds only the images whose name contains "brand-" and skips the clips.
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
    img = img.resize({ width: 780 })
    // Long scrolling screens are cut to one phone height.
    if (opts.crop) img = sharp(await img.png().toBuffer()).extract({ left: 0, top: 0, width: 780, height: 1688 })
    const info = await img.webp({ quality: 80 }).toFile(path.join(OUT, slug, `${name}.webp`))
    console.log(`${slug}/${name}.webp`, `${info.width}×${info.height}`, `${Math.round(info.size / 1024)} KB`)
  }
}

// Zoo Fit celebration moments: the captured frames of the real CSS animation, as short clips.
const moments = [
  ['started', 135],
  ['milestone', 165],
  ['badge', 120],
]
for (const [name, count] of only ? [] : moments) {
  const dir = path.join(SRC, 'zoofit', name)
  const base = path.join(OUT, 'zoofit', `moment-${name}`)
  const input = ['-v', 'error', '-y', '-framerate', '30', '-i', path.join(dir, '%04d.jpg'), '-vf', 'scale=624:-2', '-an', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
  execFileSync('ffmpeg', [...input, '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', `${base}.mp4`])
  execFileSync('ffmpeg', [...input, '-c:v', 'libsvtav1', '-preset', '5', '-crf', '34', `${base}.av1.mp4`])
  await sharp(path.join(dir, `${String(count - 1).padStart(4, '0')}.jpg`)).resize({ width: 624 }).webp({ quality: 78 }).toFile(`${base}.webp`)
  console.log(`zoofit/moment-${name}`, `${Math.round(fs.statSync(`${base}.mp4`).size / 1024)} KB h264`, `${Math.round(fs.statSync(`${base}.av1.mp4`).size / 1024)} KB av1`)
}
