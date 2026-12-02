// After `vite build` in artifact mode: writes the page file for the claude.ai preview and a list of the files it needs.
// claude.ai wraps the page in its own <html>/<head>/<body>, so the page is only a title, the stylesheet, the root and the script.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist-artifact')
const html = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8')
const css = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"/)?.[1]
const js = html.match(/<script type="module"[^>]*src="([^"]+)"/)?.[1]
if (!css || !js) throw new Error('Could not find the built stylesheet and script in dist-artifact/index.html')

const page = `<title>Harry Hoang Portfolio</title>
<link rel="stylesheet" crossorigin href="${css}">
<div id="root"></div>
<script type="module" crossorigin src="${js}"></script>
`
fs.writeFileSync(path.join(OUT, 'page.html'), page)

// Every file the page loads, as published path → path on disk (relative to the project).
const files = {}
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name)
    if (fs.statSync(full).isDirectory()) walk(full)
    else {
      const rel = path.relative(OUT, full).split(path.sep).join('/')
      if (['index.html', 'page.html', 'files.json', '_redirects', 'favicon.svg'].includes(rel)) continue
      files[rel] = `dist-artifact/${rel}`
    }
  }
}
walk(OUT)
fs.writeFileSync(path.join(OUT, 'files.json'), JSON.stringify(files, null, 1))
const bytes = Object.values(files).reduce((n, f) => n + fs.statSync(path.join(OUT, '..', f)).size, 0)
console.log(`page.html + ${Object.keys(files).length} files, ${(bytes / 1048576).toFixed(1)} MB`)
