// Dev-only notes for Hieu, read from notes.local.ts when that file exists. It is kept out of the public
// repo, so a fresh clone simply has no notes; production builds never include them.
type Notes = { notes: Record<string, string[]> }

const local = import.meta.env.DEV ? import.meta.glob<Notes>('./notes.local.ts', { eager: true }) : {}
const notes = Object.values(local)[0]?.notes ?? {}

export const notesFor = (key: string): string[] => notes[key] ?? []
