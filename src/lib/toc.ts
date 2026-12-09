// Table-of-contents helpers. Kept free of Node imports so client components can use them.

export type Heading = {
  id: string
  text: string
  depth: number
}

/** The headlines (##) and sub-headlines (###) that go in the table of contents. */
export function tocEntries(headings: Heading[]): Heading[] {
  return headings.filter((h) => h.depth === 2 || h.depth === 3)
}

/** A table of contents for one or no headline is just noise. */
export function hasToc(headings: Heading[]): boolean {
  return tocEntries(headings).length >= 2
}
