// Downloads the LC Pharmacy images and the portrait from the old Framer site and saves them as WebP in public/images.
// Usage: npm run images            (skips files that already exist)
//        npm run images -- --force (re-download everything)
// To use your own image instead, drop a WebP with the same name into public/images.
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')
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

mkdirSync(OUT, { recursive: true })
let written = 0
for (const [name, [id, widths]] of Object.entries(manifest)) {
  const targets = widths.map((w) => ({ w, file: join(OUT, `${name}-${w}.webp`) }))
  if (!force && targets.every((t) => existsSync(t.file))) continue
  const res = await fetch(`https://framerusercontent.com/images/${id}?scale-down-to=2400`)
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`)
  const source = Buffer.from(await res.arrayBuffer())
  for (const { w, file } of targets) {
    const info = await sharp(source).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(file)
    console.log(`${name}-${w}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`)
    written++
  }
}
console.log(written ? `Wrote ${written} file(s) to public/images` : 'All images already present.')
