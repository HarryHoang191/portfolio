import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { boards, frameCount } from '../data/board'
import { projects } from '../data/projects'
import { prefersReducedMotion } from './hooks'

/*
  The work as a Figma file. Each project is a page; its real screens sit on the canvas as frames
  inside sections. Click a frame to select it (the right panel shows what it is), double-click or
  press Enter to present it full screen, ← → to step through. Drag or scroll to look around,
  ⌘ or Ctrl + scroll to zoom. Only tools that work are on the toolbar.
*/

type Tool = 'move' | 'hand'
const PHONE_H = 196 // display height of a phone frame on the board
const WIDE_H = 168 // display height of a landscape board
const heightOf = (ratio: number) => (ratio > 1 ? WIDE_H : PHONE_H)

const Icon = ({ d, size = 12, fill = false }: { d: string; size?: number; fill?: boolean }) => (
  <svg className={`fg-i${fill ? ' fg-i--fill' : ''}`} viewBox="0 0 16 16" width={size} height={size} aria-hidden>
    <path d={d} />
  </svg>
)
const FRAME_D = 'M5 2v12M11 2v12M2 5h12M2 11h12'
const SECTION_D = 'M2.5 5.5h11v8h-11zM2.5 5.5V3h5v2.5'
const PAGE_D = 'M4 2h6l3 3v9H4zM10 2v3h3'
const MOVE_D = 'M4 2.5l9 5.6-4.1 1-1.9 4.1z'
const HAND_D = 'M5.5 8.5V3.8a1 1 0 0 1 2 0v3.7M7.5 7.5V2.9a1 1 0 0 1 2 0v4.6M9.5 7.5V3.8a1 1 0 0 1 2 0v5c0 2.8-1.7 4.7-4.3 4.7-1.6 0-2.6-.6-3.4-1.9L2.4 9.2a1 1 0 0 1 1.6-1.1l1.5 1.6'
const PLAY_D = 'M5 3v10l8-5z'

export function Workspace() {
  const [cur, setCur] = useState(0)
  const [seen, setSeen] = useState(false)
  const [sel, setSel] = useState<number | null>(null)
  const [tool, setTool] = useState<Tool>('move')
  const [tab, setTab] = useState<'design' | 'prototype'>('design')
  const [scale, setScale] = useState(0.8)
  const [size, setSize] = useState({ w: 1240, h: 600 })
  const [show, setShow] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null)

  const shell = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const sizer = useRef<HTMLDivElement>(null)
  const board = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const fit = useRef(0.8)
  const zoomed = useRef(false)
  const anchor = useRef<{ bx: number; by: number; cx: number; cy: number } | null>(null)
  const drag = useRef<{ x: number; y: number; sl: number; st: number; moved: boolean } | null>(null)
  const dragged = useRef(false)
  const toastTimer = useRef(0)

  const p = projects[cur]
  const groups = useMemo(() => boards[p.slug] ?? [], [p.slug])
  const flat = useMemo(() => groups.flatMap((g) => g.frames.map((f) => ({ ...f, group: g.name }))), [groups])
  const touch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
  const picked = sel !== null ? flat[sel] : null
  const shown = show !== null ? flat[show] : null

  const open = useCallback((i: number) => {
    const q = projects[i]
    setCur(i)
    setSel(null)
    setShow(null)
    setCursor(null)
    zoomed.current = false
    const n = (boards[q.slug] ?? []).length
    window.clearTimeout(toastTimer.current)
    setToast(`${q.title} · ${frameCount(q.slug)} frames in ${n} sections`)
    toastTimer.current = window.setTimeout(() => setToast(null), 2600)
  }, [])

  // Open the first page once the file scrolls into view.
  useEffect(() => {
    const el = shell.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        setSeen(true)
        open(0)
      },
      { rootMargin: '0px 0px -20% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(toastTimer.current)
    }
  }, [open])

  // ── Fitting and zooming ──
  const refit = useCallback(() => {
    const vp = viewport.current
    const b = board.current
    if (!vp || !b) return
    // Lay the sections out at the board's full width, then shrink the board to its widest row so
    // the canvas can centre it. Every row still fits, so nothing moves to another row.
    b.style.width = ''
    const right = Math.max(...Array.from(b.children as HTMLCollectionOf<HTMLElement>, (k) => k.offsetLeft + k.offsetWidth))
    b.style.width = `${Math.ceil(right + 32)}px`
    const w = b.offsetWidth
    const h = b.offsetHeight
    setSize({ w, h })
    const narrow = vp.clientWidth < 700
    const s = narrow ? (vp.clientWidth - 24) / w : Math.min((vp.clientWidth - 80) / w, (vp.clientHeight - 120) / h, 1)
    fit.current = Math.max(0.2, s)
    if (!zoomed.current) {
      anchor.current = null
      setScale(fit.current)
      vp.scrollTo(0, 0)
    }
  }, [])

  useLayoutEffect(() => {
    if (seen) refit()
  }, [seen, cur, refit])

  useEffect(() => {
    const vp = viewport.current
    if (!vp) return
    const ro = new ResizeObserver(() => refit())
    ro.observe(vp)
    return () => ro.disconnect()
  }, [refit])

  const zoomTo = useCallback(
    (next: number, cx?: number, cy?: number) => {
      const vp = viewport.current
      const sz = sizer.current
      if (!vp || !sz) return
      const r = vp.getBoundingClientRect()
      const px = cx ?? r.left + r.width / 2
      const py = cy ?? r.top + r.height / 2
      const sr = sz.getBoundingClientRect()
      anchor.current = { bx: (px - sr.left) / scale, by: (py - sr.top) / scale, cx: px, cy: py }
      zoomed.current = true
      setScale(Math.min(2.4, Math.max(fit.current * 0.6, next)))
    },
    [scale],
  )
  const fitNow = () => {
    zoomed.current = false
    refit()
  }

  // Keep the point under the pointer where it was.
  useLayoutEffect(() => {
    const a = anchor.current
    const vp = viewport.current
    const sz = sizer.current
    if (!a || !vp || !sz) return
    anchor.current = null
    const sr = sz.getBoundingClientRect()
    vp.scrollLeft += sr.left + a.bx * scale - a.cx
    vp.scrollTop += sr.top + a.by * scale - a.cy
  }, [scale])

  useEffect(() => {
    const vp = viewport.current
    if (!vp) return
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return
      e.preventDefault()
      zoomTo(scale * Math.exp(-e.deltaY * 0.0025), e.clientX, e.clientY)
    }
    vp.addEventListener('wheel', onWheel, { passive: false })
    return () => vp.removeEventListener('wheel', onWheel)
  }, [scale, zoomTo])

  // ── Panning with a mouse ──
  const onDown = (e: PointerEvent) => {
    const vp = viewport.current
    if (!vp || e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { x: e.clientX, y: e.clientY, sl: vp.scrollLeft, st: vp.scrollTop, moved: false }
  }
  const onMove = (e: PointerEvent) => {
    const d = drag.current
    const vp = viewport.current
    if (!d || !vp) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.moved && Math.hypot(dx, dy) > 4) {
      d.moved = true
      vp.setPointerCapture(e.pointerId)
      vp.classList.add('is-dragging')
      setCursor(null)
    }
    if (d.moved) {
      vp.scrollLeft = d.sl - dx
      vp.scrollTop = d.st - dy
    }
  }
  const onUp = () => {
    if (drag.current?.moved) {
      dragged.current = true
      window.setTimeout(() => (dragged.current = false), 0)
    }
    drag.current = null
    viewport.current?.classList.remove('is-dragging')
  }

  // ── Selecting ──
  const select = (i: number | null, reveal = false) => {
    setSel(i)
    if (i === null || !reveal) return
    requestAnimationFrame(() => {
      const vp = viewport.current
      const el = board.current?.querySelector<HTMLElement>(`[data-i="${i}"]`)
      if (!vp || !el) return
      const r = el.getBoundingClientRect()
      const v = vp.getBoundingClientRect()
      if (r.left < v.left + 24 || r.right > v.right - 24) vp.scrollLeft += r.left + r.width / 2 - (v.left + v.width / 2)
      if (r.top < v.top + 24 || r.bottom > v.bottom - 80) vp.scrollTop += r.top + r.height / 2 - (v.top + v.height / 2)
    })
  }
  const step = (by: number) => select(sel === null ? 0 : (sel + by + flat.length) % flat.length, true)

  const onFrame = (i: number) => {
    if (dragged.current || tool === 'hand') return
    if (touch) setShow(i)
    else select(i)
  }

  const onKey = (e: KeyboardEvent) => {
    const k = e.key
    if (e.metaKey || e.ctrlKey || e.altKey || show !== null) return
    let done = true
    if (k === 'v' || k === 'V') setTool('move')
    else if (k === 'h' || k === 'H') setTool('hand')
    else if (k === '+' || k === '=') zoomTo(scale * 1.25)
    else if (k === '-' || k === '_') zoomTo(scale / 1.25)
    else if (k === '!' || (e.shiftKey && k === '1')) fitNow()
    else if (k === 'ArrowRight' || k === 'ArrowDown') step(1)
    else if (k === 'ArrowLeft' || k === 'ArrowUp') step(-1)
    else if (k === 'Enter' && (e.target as HTMLElement).tagName !== 'A') setShow(sel ?? 0)
    else if (k === 'Escape') select(null)
    else done = false
    if (done) e.preventDefault()
  }

  // ── A second cursor that wanders between frames, as if someone else had the file open ──
  useEffect(() => {
    if (!seen || touch || prefersReducedMotion()) return
    const id = window.setInterval(() => {
      const b = board.current
      if (!b || document.hidden || drag.current) return
      const frames = b.querySelectorAll<HTMLElement>('.fg-frame')
      const f = frames[Math.floor(Math.random() * frames.length)]
      if (!f) return
      const br = b.getBoundingClientRect()
      const fr = f.getBoundingClientRect()
      setCursor({ x: (fr.left - br.left) / scale + (fr.width / scale) * 0.64, y: (fr.top - br.top) / scale + (fr.height / scale) * 0.58 })
    }, 2800)
    return () => window.clearInterval(id)
  }, [seen, touch, scale, cur])

  // ── Presenting ──
  useEffect(() => {
    if (show === null) return
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setShow(null)
      else if (e.key === 'ArrowRight') setShow((v) => (v === null ? v : (v + 1) % flat.length))
      else if (e.key === 'ArrowLeft') setShow((v) => (v === null ? v : (v - 1 + flat.length) % flat.length))
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      root.style.overflow = before
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [show, flat.length])

  const firstOf = (name: string) => flat.findIndex((f) => f.group === name)
  const zoomLabel = `${Math.round(scale * 100)}%`
  let index = 0
  let layer = 0

  const row = (label: string, value: ReactNode) => (
    <div className="fg-row">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )

  return (
    <div className="fg" ref={shell}>
      <div className="fg-top">
        <span className="fg-lights" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="fg-tab">
          <Icon d={PAGE_D} />
          Portfolio
        </span>
        <span className="fg-top-name">{p.title}</span>
        <span className="fg-avatar" title="Harry Hoang" aria-hidden>
          H
        </span>
      </div>

      <div className="fg-body">
        <aside className="fg-left" aria-label="Pages and layers">
          <div className="fg-file">
            <strong>Portfolio</strong>
            <small>Harry Hoang · {projects.length} pages</small>
          </div>
          <div className="fg-block">
            <p className="fg-h">Pages</p>
            <ul className="fg-pages">
              {projects.map((q, i) => (
                <li key={q.slug}>
                  <button type="button" aria-pressed={i === cur} onClick={() => open(i)}>
                    <span className="fg-check" aria-hidden>
                      {i === cur ? '✓' : ''}
                    </span>
                    {q.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="fg-block fg-layers">
            <p className="fg-h">Layers</p>
            <ul>
              {groups.map((g) => (
                <li key={g.name}>
                  <span className="fg-layer fg-layer--sec">
                    <Icon d={SECTION_D} />
                    {g.name}
                  </span>
                  <ul>
                    {g.frames.map((f) => {
                      const i = layer++
                      return (
                        <li key={f.src}>
                          <button type="button" className="fg-layer" aria-pressed={sel === i} onClick={() => select(i, true)}>
                            <Icon d={FRAME_D} />
                            {f.caption}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="fg-main">
          <ul className="fg-pages-m" aria-label="Pages">
            {projects.map((q, i) => (
              <li key={q.slug}>
                <button type="button" aria-pressed={i === cur} onClick={() => open(i)}>
                  {q.title}
                </button>
              </li>
            ))}
          </ul>

          <div
            ref={viewport}
            className={`fg-canvas is-${tool}`}
            role="region"
            aria-label={`${p.title} canvas`}
            tabIndex={0}
            onKeyDown={onKey}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onClick={(e) => {
              if (!dragged.current && !(e.target as HTMLElement).closest('.fg-frame')) select(null)
            }}
          >
            <div ref={sizer} className="fg-sizer" style={{ width: size.w * scale, height: size.h * scale }}>
              {seen && (
                <div ref={board} key={p.slug} className="fg-board" style={{ transform: `scale(${scale})`, '--s': scale } as CSSProperties}>
                  {groups.map((g) => (
                    <div key={g.name} className="fg-section">
                      <span className="fg-section-name">
                        <Icon d={SECTION_D} />
                        {g.name}
                      </span>
                      <div className="fg-frames">
                        {g.frames.map((f) => {
                          const i = index++
                          const h = heightOf(f.ratio)
                          const w = Math.round(h * f.ratio)
                          return (
                            <button
                              key={f.src}
                              type="button"
                              data-i={i}
                              className={`fg-frame${sel === i ? ' is-sel' : ''}`}
                              style={{ width: w, '--i': i } as CSSProperties}
                              onClick={() => onFrame(i)}
                              onDoubleClick={() => setShow(i)}
                              aria-label={`${f.caption}, ${g.name}`}
                              aria-pressed={sel === i}
                            >
                              <span className="fg-name">{f.caption}</span>
                              <img src={f.src} alt="" width={w} height={h} loading="lazy" decoding="async" draggable={false} />
                              {sel === i && (
                                <span className="fg-sel" aria-hidden>
                                  <i />
                                  <i />
                                  <i />
                                  <i />
                                  <b>
                                    {f.w} × {f.h}
                                  </b>
                                </span>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {cursor && (
                <span className="fg-cursor" style={{ transform: `translate(${cursor.x * scale}px, ${cursor.y * scale}px)` }} aria-hidden>
                  <svg viewBox="0 0 14 18" width={14} height={18}>
                    <path d="M1 1 L13 11 L7.5 11.6 L4.6 17 Z" />
                  </svg>
                  <b>Harry</b>
                </span>
              )}
            </div>
          </div>

          <div className="fg-tools" role="toolbar" aria-label="Canvas tools">
            <button type="button" aria-pressed={tool === 'move'} onClick={() => setTool('move')} title="Move  V" aria-label="Move tool">
              <Icon d={MOVE_D} size={16} fill />
            </button>
            <button type="button" aria-pressed={tool === 'hand'} onClick={() => setTool('hand')} title="Hand  H" aria-label="Hand tool">
              <Icon d={HAND_D} size={16} />
            </button>
            <span className="fg-sep" aria-hidden />
            <button type="button" onClick={() => zoomTo(scale / 1.25)} title="Zoom out  −" aria-label="Zoom out">
              −
            </button>
            <button type="button" className="fg-zoom" onClick={fitNow} title="Zoom to fit  Shift 1" aria-label={`Zoom ${zoomLabel}, fit`}>
              {zoomLabel}
            </button>
            <button type="button" onClick={() => zoomTo(scale * 1.25)} title="Zoom in  +" aria-label="Zoom in">
              +
            </button>
            <span className="fg-sep" aria-hidden />
            <button type="button" className="fg-play" onClick={() => setShow(sel ?? 0)} title="Present  Enter">
              <Icon d={PLAY_D} size={12} fill />
              Present
            </button>
          </div>

          {toast && (
            <p className="fg-toast" role="status">
              {toast}
            </p>
          )}
        </div>

        <aside className="fg-right" aria-label="Inspector">
          <div className="fg-tabs" role="tablist">
            <button type="button" role="tab" aria-selected={tab === 'design'} onClick={() => setTab('design')}>
              Design
            </button>
            <button type="button" role="tab" aria-selected={tab === 'prototype'} onClick={() => setTab('prototype')}>
              Prototype
            </button>
            <span className="fg-zoom-r">{zoomLabel}</span>
          </div>

          {tab === 'design' ? (
            picked ? (
              <>
                <div className="fg-block">
                  <p className="fg-h">Frame</p>
                  <p className="fg-title">
                    <Icon d={FRAME_D} />
                    {picked.caption}
                  </p>
                  {row('Section', picked.group)}
                  {row('Order', `${(sel ?? 0) + 1} of ${flat.length}`)}
                </div>
                <div className="fg-block">
                  <p className="fg-h">Size</p>
                  <div className="fg-wh">
                    <span>
                      <i>W</i>
                      {picked.w}
                    </span>
                    <span>
                      <i>H</i>
                      {picked.h}
                    </span>
                  </div>
                </div>
                <div className="fg-block fg-actions">
                  <button type="button" className="fg-btn" onClick={() => setShow(sel)}>
                    <Icon d={PLAY_D} size={11} fill />
                    Present
                  </button>
                  <Link to={`/work/${p.slug}`} className="fg-btn fg-btn--line" viewTransition>
                    Case study ↗
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="fg-block">
                  <p className="fg-h">Page</p>
                  <p className="fg-title">{p.title}</p>
                  {row('Type', p.short)}
                  {row('Year', p.year)}
                  {row('Frames', `${flat.length} in ${groups.length} sections`)}
                </div>
                <div className="fg-block">
                  <p className="fg-h">Status</p>
                  <p className="fg-text">{p.status}</p>
                </div>
                <div className="fg-block fg-actions">
                  <Link to={`/work/${p.slug}`} className="fg-btn" viewTransition>
                    Read the case study ↗
                  </Link>
                  <p className="fg-tip">Click a frame to inspect it. Double-click or Enter to present.</p>
                </div>
              </>
            )
          ) : (
            <div className="fg-block">
              <p className="fg-h">Flow starting points</p>
              <ul className="fg-flows">
                {groups.map((g) => (
                  <li key={g.name}>
                    <button type="button" onClick={() => setShow(firstOf(g.name))}>
                      <Icon d={PLAY_D} size={10} fill />
                      {g.name}
                      <span>{g.frames.length}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {shown && (
        <div className="fg-show" role="dialog" aria-modal="true" aria-label={`Presenting ${shown.caption}`}>
          <div className="fg-show-bar">
            <span>
              {p.title} / {shown.group}
            </span>
            <strong>{shown.caption}</strong>
            <span>
              {(show ?? 0) + 1} / {flat.length}
            </span>
            <button ref={closeBtn} type="button" onClick={() => setShow(null)} aria-label="Close presentation">
              ✕
            </button>
          </div>
          <div className="fg-show-stage" onClick={() => setShow(null)}>
            <img key={shown.src} src={shown.src} alt={`${p.title}: ${shown.caption}`} onClick={(e) => e.stopPropagation()} />
          </div>
          <div className="fg-show-nav">
            <button type="button" onClick={() => setShow((v) => ((v ?? 0) - 1 + flat.length) % flat.length)} aria-label="Previous frame">
              ←
            </button>
            <span>← → to move · Esc to close</span>
            <button type="button" onClick={() => setShow((v) => ((v ?? 0) + 1) % flat.length)} aria-label="Next frame">
              →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
