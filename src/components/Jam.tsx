import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { site } from '../data/site'
import { useReveal } from './hooks'

/*
  How I work, as a FigJam board: four sticky notes on a dotted board, joined by connectors.
  With a mouse the notes can be dragged around and the connectors follow; "Tidy up" puts them
  back. On touch the board scrolls as usual and the notes stay where they are.
*/

const TILT = [-1.6, 1.2, -0.7, 1.7]
const two = (n: number) => String(n).padStart(2, '0')

type Box = { x: number; y: number; w: number; h: number }
type Offset = [number, number]

/**
 * A FigJam-style curved connector from one note to the next, leaving and entering on the sides
 * that face each other. Returns the line and its arrowhead, which is drawn on its own so it can
 * appear once the line has drawn in.
 */
function connect(a: Box, b: Box): [string, string] {
  const ax = a.x + a.w / 2
  const ay = a.y + a.h / 2
  const bx = b.x + b.w / 2
  const by = b.y + b.h / 2
  if (Math.abs(bx - ax) >= Math.abs(by - ay)) {
    const s = bx > ax ? 1 : -1
    const x1 = s > 0 ? a.x + a.w : a.x
    const x2 = s > 0 ? b.x : b.x + b.w
    const k = Math.max(28, Math.abs(x2 - x1) / 2)
    return [`M${x1} ${ay} C${x1 + s * k} ${ay} ${x2 - s * k} ${by} ${x2} ${by}`, `M${x2 - s * 8} ${by - 4.5} L${x2} ${by} L${x2 - s * 8} ${by + 4.5}`]
  }
  const s = by > ay ? 1 : -1
  const y1 = s > 0 ? a.y + a.h : a.y
  const y2 = s > 0 ? b.y : b.y + b.h
  const k = Math.max(24, Math.abs(y2 - y1) / 2)
  return [`M${ax} ${y1} C${ax} ${y1 + s * k} ${bx} ${y2 - s * k} ${bx} ${y2}`, `M${bx - 4.5} ${y2 - s * 8} L${bx} ${y2} L${bx + 4.5} ${y2 - s * 8}`]
}

export function Jam() {
  const board = useReveal<HTMLDivElement>()
  const notes = useRef<(HTMLLIElement | null)[]>([])
  const steps = site.pipeline
  const [off, setOff] = useState<Offset[]>(() => steps.map(() => [0, 0]))
  const [paths, setPaths] = useState<[string, string][]>([])
  const [held, setHeld] = useState(-1)
  const drag = useRef<{ i: number; x: number; y: number; ox: number; oy: number } | null>(null)
  const moved = off.some(([x, y]) => x || y)

  const box = useCallback((i: number): Box | null => {
    const el = notes.current[i]
    if (!el) return null
    return { x: el.offsetLeft + off[i][0], y: el.offsetTop + off[i][1], w: el.offsetWidth, h: el.offsetHeight }
  }, [off])

  const route = useCallback(() => {
    const next: [string, string][] = []
    for (let i = 0; i < steps.length - 1; i++) {
      const a = box(i)
      const b = box(i + 1)
      if (a && b) next.push(connect(a, b))
    }
    setPaths(next)
  }, [box, steps.length])

  useLayoutEffect(route, [route])
  const reroute = useRef(route)
  useEffect(() => {
    reroute.current = route
  })
  useEffect(() => {
    const el = board.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      // A new layout puts the notes back in their places; old offsets could push them off the board.
      setOff((o) => (o.some(([x, y]) => x || y) ? o.map(() => [0, 0] as Offset) : o))
      reroute.current()
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [board])

  const onDown = (i: number) => (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    e.preventDefault()
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // The pointer is already gone; the drag still follows moves over the note.
    }
    drag.current = { i, x: e.clientX, y: e.clientY, ox: off[i][0], oy: off[i][1] }
    setHeld(i)
  }
  const onMove = (e: PointerEvent<HTMLLIElement>) => {
    const d = drag.current
    const b = board.current
    const el = d && notes.current[d.i]
    if (!d || !b || !el) return
    // Keep the note on the board.
    const minX = 8 - el.offsetLeft
    const maxX = b.clientWidth - 8 - el.offsetLeft - el.offsetWidth
    const minY = 8 - el.offsetTop
    const maxY = b.clientHeight - 8 - el.offsetTop - el.offsetHeight
    const x = Math.min(maxX, Math.max(minX, d.ox + e.clientX - d.x))
    const y = Math.min(maxY, Math.max(minY, d.oy + e.clientY - d.y))
    setOff((o) => o.map((v, j) => (j === d.i ? [x, y] : v)))
  }
  const onUp = () => {
    drag.current = null
    setHeld(-1)
  }

  return (
    <div ref={board} className={`jam${held >= 0 ? ' is-holding' : ''}`}>
      <svg className="jam-lines" aria-hidden>
        {paths.map(([line, head], i) => (
          <g key={i} style={{ '--i': i } as CSSProperties}>
            <path className="jam-line" d={line} pathLength={1} />
            <path className="jam-head" d={head} />
          </g>
        ))}
      </svg>

      <ol className="jam-notes">
        {steps.map((s, i) => (
          <li
            key={s.title}
            ref={(el) => {
              notes.current[i] = el
            }}
            className={`jam-note${held === i ? ' is-held' : ''}`}
            style={{ transform: `translate(${off[i][0]}px, ${off[i][1]}px)`, '--i': i, '--r': `${TILT[i % TILT.length]}deg` } as CSSProperties}
            onPointerDown={onDown(i)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <div className="jam-paper">
              <span className="num">{two(i + 1)}</span>
              <h3 className="h3">{s.title}</h3>
              <p>{s.body}</p>
              <span className="jam-author">{site.short}</span>
            </div>
          </li>
        ))}
      </ol>

      <span className="jam-cursor" aria-hidden>
        <svg viewBox="0 0 14 18" width={14} height={18}>
          <path d="M1 1 L13 11 L7.5 11.6 L4.6 17 Z" />
        </svg>
        <b>{site.principles[0].title}</b>
      </span>

      {moved ? (
        <button type="button" className="jam-tidy" onClick={() => setOff(steps.map(() => [0, 0]))}>
          Tidy up
        </button>
      ) : (
        <span className="jam-hint" aria-hidden>
          Drag the notes
        </span>
      )}
    </div>
  )
}
