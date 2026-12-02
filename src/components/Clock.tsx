import { useEffect, useState } from 'react'
import { site } from '../data/site'

const now = () =>
  new Intl.DateTimeFormat('en-AU', { timeZone: site.timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())

/** The time in Sydney, e.g. "18:14", updated every half minute. */
export function SydneyTime() {
  const [time, setTime] = useState(now)
  useEffect(() => {
    const id = setInterval(() => setTime(now()), 30_000)
    return () => clearInterval(id)
  }, [])
  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{time}</span>
}
