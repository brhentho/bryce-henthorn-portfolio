/**
 * The Lab: interaction studies and personal builds, made on Bryce's own time. Studies are grouped
 * by the three principles the home page's Approach names (State, Control, Trust), so the Lab reads
 * as the same design questions worked without a roadmap. Lab copy is first person: solo work has no
 * team decision to credit.
 *
 * Studies are deterministic renders of interactions prototyped in code: 1920×1080 at 50 fps on the
 * studio black (`LAB_STAGE`), with a 1280×720 copy for the wall and a poster taken from each loop's
 * hold. Every one is a card on black. In-product loops shown in Windows window chrome are not
 * published here until Bryce clears each one.
 */

export type LabPrinciple = "State" | "Control" | "Trust"

export type LabStudy = {
  slug: string
  name: string
  principle: LabPrinciple
  /** One line under the tile and the dialog title. */
  line: string
  /** What the study explores, shown in the dialog. */
  idea: string
  /** Loop length in seconds, for the dialog's metadata and tests. */
  seconds: number
}

/** The black the loops were rendered on. The tiles and the dialog stage match it so the letterbox disappears. */
export const LAB_STAGE = "#060607"

export const LAB_YEAR = "2026"

export const LAB_STUDIES: readonly LabStudy[] = [
  {
    slug: "agent-status-pill", name: "Agent status pill", principle: "State", seconds: 6.6,
    line: "One small surface for an agent’s whole run.",
    idea: "The label hands over letter by letter while a soft light crosses the pill as it works. It opens up only when the agent needs an answer, then settles back to a single line.",
  },
  {
    slug: "splitting-lanes", name: "Splitting lanes", principle: "State", seconds: 6.7,
    line: "The progress line divides when the work does.",
    idea: "When an agent splits a task into parallel parts, its one progress line divides into lanes. Each lane folds back in as its part finishes, so the line completes only when everything has.",
  },
  {
    slug: "folding-plan", name: "Folding plan", principle: "State", seconds: 6.2,
    line: "Finished steps fold away so the plan shows what’s left.",
    idea: "Each step the agent completes folds up into one quiet summary line. The list keeps only the remaining work in view, and the summary still says what was done.",
  },
  {
    slug: "restart-tap", name: "Restart tap", principle: "Control", seconds: 6.7,
    line: "Redo the last phrase of a dictation, not the whole thing.",
    idea: "Tap restart while dictating and it rewinds to the last natural pause, so you say only that clause again. The discarded take fades out; everything before it stays put.",
  },
  {
    slug: "sorting-results", name: "Sorting results", principle: "Control", seconds: 5.9,
    line: "Results move to their new place as you type.",
    idea: "Each keystroke re-sorts the list in place. Matches glide into their new order, rows that stop matching sink away and the matched letters brighten, so the eye can follow one result instead of rereading the list.",
  },
  {
    slug: "sunken-drafts", name: "Sunken drafts", principle: "Control", seconds: 6.64,
    line: "A draft rises from the page when it’s ready for you.",
    idea: "While an agent writes, its draft sits pressed into the page. It rises as it fills, rests flush while it is checked and lifts when it needs a decision. Place it and it settles back into the page.",
  },
  {
    slug: "receipt-unroll", name: "Receipt unroll", principle: "Trust", seconds: 5.1,
    line: "A finished run keeps a receipt you can open.",
    idea: "When an agent finishes, its work rests as a thin receipt strip. Hover it and every step unrolls with what it touched and how long it took; move away and it rolls back up.",
  },
  {
    slug: "tool-trail", name: "Tool trail", principle: "Trust", seconds: 7,
    line: "Every tool the agent reaches for leaves a trace.",
    idea: "As the agent works, each tool it uses slides into a quiet row under the prompt. The active one carries a thin line of light, finished ones cool to grey, and any of them can be read back.",
  },
  {
    slug: "devils-advocate-hold", name: "Devil’s-advocate hold", principle: "Trust", seconds: 6.2,
    line: "Press and hold a recommendation to see the case against it.",
    idea: "Hold an AI recommendation and it turns over to the strongest argument against it, and who should skip it. Let go and it turns back, so the counterargument is one gesture away instead of a separate request.",
  },
]

export const LAB_PRINCIPLES: readonly LabPrinciple[] = ["State", "Control", "Trust"]

export const labMedia = (slug: string) => ({
  wall: `/lab/${slug}-720.mp4`,
  full: `/lab/${slug}.mp4`,
  poster: `/lab/${slug}.jpg`,
  width: 1920,
  height: 1080,
})

export const labHash = (slug: string) => `#lab-${slug}`

/** The study a location hash names, if any. */
export function studyFromHash(hash: string) {
  const match = /^#lab-(.+)$/.exec(hash)
  if (!match) return -1
  return LAB_STUDIES.findIndex(study => study.slug === decodeURIComponent(match[1]))
}

export type LabBuild = {
  name: string
  line: string
  status: "Live" | "Code"
  year: string
  href: string
  /** Link label, in the action voice. */
  destination: string
}

export const LAB_BUILDS: readonly LabBuild[] = [
  {
    name: "FeelSpec", status: "Live", year: "2026",
    line: "Matches cars to how you want them to feel, drawn from reviews, owner forums and enthusiast talk.",
    href: "https://feelspec.com", destination: "feelspec.com",
  },
  {
    name: "StatSlugger", status: "Code", year: "2026",
    line: "A front office for real MLB rosters, with three visual treatments of the same data.",
    href: "https://github.com/brhentho/MLB_trade_analyzer", destination: "GitHub",
  },
  {
    name: "This site", status: "Code", year: "2026",
    line: "Designed and built in code: one page environment that changes tone as you read, and a wipe between pages.",
    href: "https://github.com/brhentho/bryce-henthorn-portfolio", destination: "GitHub",
  },
]
