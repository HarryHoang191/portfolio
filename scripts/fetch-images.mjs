// Downloads images from the old Framer site and saves them as WebP:
//   - the LC Pharmacy images and the portrait, into public/images;
//   - the Hamlet and Talent Hub screens and slides, into public/work/<slug>.
// Usage: npm run images            (skips files that already exist)
//        npm run images -- --force (re-download everything)
// To use your own image instead, drop a WebP with the same name into the same folder.
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const force = process.argv.includes('--force')

// name → [Framer image id, output widths]
const manifest = {
  'lc-timeline': ['ZYcMofHi7wbpHPA4wlj7akWnmzM.png', [1600]],
  'lc-user-flow': ['qwvceRyLpqKmS33EPrCxYPX3iU.png', [1600]],
  'lc-heuristics': ['Wa5aWBJHHDaoLKBSe949v41dqk8.png', [1600]],
  'lc-cart': ['4ZwWUsx0mrVqjxe6At9OkqDOstI.png', [1600]],
  'lc-prescription': ['vMeeIvZdotiM7Gu7Ou00Zf2ZVk.png', [1600]],
  'lc-redesign': ['1CKSf2PIz78AZqU5sI3mia1yy8.png', [1600]],
  portrait: ['3mJR2xF4JLDtZ38pxni2Qqrl2w.png', [800]],
}

/*
  The dashboard projects: slug → name → [Framer image id, options].
  `trim` cuts the grey board each Hamlet screen was presented on, so only the interface is left.
  `crop` is [left, top, right, bottom] in pixels of the 2400-wide download: it lifts one window
  of the interface out of a presentation slide.
*/
const HAMLET = {
  bookings: ['fhs1DT8t4rcXzkKgyQDyXIDrKA.png', { trim: true }],
  'book-desk': ['AYDsh7LZuPFlM1L4SlbzujC7Yo.png', { trim: true }],
  'book-repeat': ['UFhtEUbmh6AgWpHir08uXLm8FQ.png', { trim: true }],
  'checkout-details': ['SiMWRFDTCGMV2yyWReujcfKzY.png', { trim: true }],
  'checkout-payment': ['9AefUJ4qcu4kyf6YIrYyNhfZBM.png', { trim: true }],
  'checkout-done': ['6OzZ1LyMe5Gvm3vNanVV7qKwwo.png', { trim: true }],
  'day-pass': ['4f40HY0N1sd4Kzb7mjJoHYE9W3o.png', { trim: true }],
  'day-passes': ['9EH14AOIGTNdrDF8lyQbPeJeI.png', { trim: true }],
  month: ['OVUX8FGY7rPuSDo7Q7SX13KxVVI.png', { trim: true }],
  'my-bookings': ['LvXJcFRy0JnQAqiJ4PBlSle7us.png', { trim: true }],
  'my-bookings-day': ['kuv13vTPqThzOVxDzikBRLlvE.png', { trim: true }],
  'add-single': ['oRhQZmWBc6T21Vfk1s1HdBVTD5w.png', { trim: true }],
  'add-weekly': ['Xdfh0tus7xpTcNJZX21SV9FLgPk.png', { trim: true }],
  'edit-instance': ['jV6KEs1qORU3TpsInsnke30rXA.png', { trim: true }],
  'edit-series': ['vmNpukIASDmdMwTf59tOr1awS2E.png', { trim: true }],
  conflicts: ['qBLze1hyZj9bSloFIMjHzknre0Y.png', { trim: true }],
  'conflicts-resolved': ['SbvyNmzJuzbABy0zQjfvTAZhBo.png', { trim: true }],
  inventory: ['CI7gYB6P0ZuEPxwhdqtErYgMqPE.png', { trim: true }],
  'item-details': ['hCAW4vApKKdkBoifwHaroPBA2Fc.png', { trim: true }],
  'item-leasing': ['JFPx0dzJAJw46eQOyb72DlXYqjY.png', { trim: true }],
  'item-portal': ['E9pP8Pf32cg4nXQT7HKvymQAaDc.png', { trim: true }],
  resources: ['3FqiSHoQ8DkizNvQCpXtcr7NjE.png', { trim: true }],
  'check-ins': ['moMBFUg4ena7ISNXMKFd9NMFsU.png', { trim: true }],
  'check-ins-no-show': ['JncDEUVojQ15Wkk7gL3z4vIFQ.png', { trim: true }],
  'responsive-checkout': ['9GBYuBwdcwrSlNsWV0zLviIQA.png', { trim: true }],
  'responsive-home': ['zYZJpjmx8vH8IDbkJXcv5BCkkNk.png', { trim: true }],
  process: ['WCV0HH93xME0AUVYvtmu6cPbqE0.png', {}],
  'design-system': ['UX8bZGWhPxD7zAlZNZphvtuzAH8.png', {}],
}

const TALENT_HUB = {
  // Windows of the interface, lifted out of the slides.
  'sign-in': ['PStCeLAbRkfknDAJ1Wt0cWvD5M.png', { crop: [40, 640, 2360, 2120] }],
  dashboard: ['wqMupS5HGovFUoT9Kw0nROKJE.png', { crop: [160, 490, 1490, 1365] }],
  candidates: ['HGFKWGLClmMrBgfibNheuq177k.png', { crop: [1100, 190, 2400, 1340] }],
  quickview: ['HRL2XeERLvRK25ApRWc8Wd9x5s8.png', { crop: [0, 100, 1340, 1700] }],
  employees: ['YupFdTXQNRaLaHU3hZZrPE3bg.png', { crop: [1210, 625, 2400, 1650] }],
  // The slides themselves.
  challenge: ['1TQ7xgBuWZorRnFA8NZJSfjKIg.png', {}],
  timeline: ['a0uWLs9u4E1g7BCggQRVq6BX0C4.png', {}],
  benchmark: ['tLAA4xudjwpSSVaAFCuxfG1MyZk.png', {}],
  findings: ['JcX78k3UWqe5lR2XyExreQ5Q.png', {}],
  stories: ['2TefXBXFg5VgIDTaLd2CQEakrs.png', {}],
  flows: ['GnP60xSxpqvukHKNoQZF4woU.png', {}],
  wireframe: ['6RAiXQNpIYkpqn2h6Tpje8ySrx4.png', {}],
  grid: ['pStIu1y6atCML8KFi8kLY0RJ9jM.png', {}],
  type: ['a9pHEOWZDCdGq71ZQUl6FVE.png', {}],
  'sign-up': ['DbyqUC0SWSy7LSSbWvYYugVzGA.png', {}],
  'dashboard-slide': ['wqMupS5HGovFUoT9Kw0nROKJE.png', {}],
  overview: ['ukrJPi8cBXbQc1cLKMW1kDTQ.png', {}],
  'create-job': ['dp3AI2V6bQ5527FqBzWS6uAf4uQ.png', {}],
  'sign-in-slide': ['PStCeLAbRkfknDAJ1Wt0cWvD5M.png', {}],
  'candidates-slide': ['HGFKWGLClmMrBgfibNheuq177k.png', {}],
  'quickview-slide': ['HRL2XeERLvRK25ApRWc8Wd9x5s8.png', {}],
  'employees-slide': ['YupFdTXQNRaLaHU3hZZrPE3bg.png', {}],
  navbar: ['Pkryv5QPrM70MoyC4WOd4SpiVc0.png', {}],
  components: ['mkiKhdJJAShwCrEE3zxr1w0.png', {}],
}

const download = async (id) => {
  const res = await fetch(`https://framerusercontent.com/images/${id}?scale-down-to=2400`)
  if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

let written = 0
mkdirSync(join(PUBLIC, 'images'), { recursive: true })
for (const [name, [id, widths]] of Object.entries(manifest)) {
  const targets = widths.map((w) => ({ w, file: join(PUBLIC, 'images', `${name}-${w}.webp`) }))
  if (!force && targets.every((t) => existsSync(t.file))) continue
  const source = await download(id)
  for (const { w, file } of targets) {
    const info = await sharp(source).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(file)
    console.log(`images/${name}-${w}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`)
    written++
  }
}

for (const [slug, list] of Object.entries({ hamlet: HAMLET, 'talent-hub': TALENT_HUB })) {
  mkdirSync(join(PUBLIC, 'work', slug), { recursive: true })
  for (const [name, [id, opts]] of Object.entries(list)) {
    const file = join(PUBLIC, 'work', slug, `${name}.webp`)
    if (!force && existsSync(file)) continue
    let img = sharp(await download(id))
    if (opts.crop) {
      const [l, t, r, b] = opts.crop
      const { width, height } = await img.metadata()
      img = img.extract({ left: l, top: t, width: Math.min(r, width) - l, height: Math.min(b, height) - t })
    }
    // Two passes: the first takes off a 1px light edge, the second the grey board inside it.
    if (opts.trim) for (let i = 0; i < 2; i++) img = sharp(await img.trim({ threshold: 14 }).png().toBuffer())
    const info = await img.resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(file)
    console.log(`work/${slug}/${name}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`)
    written++
  }
}
console.log(written ? `Wrote ${written} file(s)` : 'All images already present.')
