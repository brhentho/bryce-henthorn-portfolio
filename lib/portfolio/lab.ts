/**
 * The Lab: interaction studies and personal builds, made on Bryce's own time. Studies are grouped
 * by the three principles the home page's Approach names (State, Control, Trust), so the Lab reads
 * as the same design questions worked without a roadmap. Lab copy is first person: solo work has no
 * team decision to credit.
 *
 * Studies are deterministic renders of interactions prototyped in code: 1920×1080 at 50 fps on the
 * studio black (`LAB_STAGE`), with a 1280×720 copy for the wall and a poster taken from each loop's
 * hold. Cards float alone on black; in-product loops sit in a window on a desktop. Bryce cleared
 * the in-product loops for publication on Dec 20, 2026. Never publish a loop whose sample figures
 * read as real results (counting-impact, live-number-ticker).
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
  /** Card on black, or in product inside a window on a desktop. */
  frame: "card" | "product"
  /** Shown on the wall before “Show all”. */
  featured: boolean
}

/** The black the loops were rendered on. The tiles and the dialog stage match it so the letterbox disappears. */
export const LAB_STAGE = "#060607"

export const LAB_YEAR = "2026"

export const LAB_STUDIES: readonly LabStudy[] = [
  // State: show what the system is doing.
  {
    slug: "agent-status-pill", name: "Agent status pill", principle: "State", frame: "card", featured: true, seconds: 6.6,
    line: "One small surface for an agent’s whole run.",
    idea: "The label hands over letter by letter while a soft light crosses the pill as it works. It opens up only when the agent needs an answer, then settles back to a single line.",
  },
  {
    slug: "splitting-lanes", name: "Splitting lanes", principle: "State", frame: "card", featured: true, seconds: 6.7,
    line: "The progress line divides when the work does.",
    idea: "When an agent splits a task into parallel parts, its one progress line divides into lanes. Each lane folds back in as its part finishes, so the line completes only when everything has.",
  },
  {
    slug: "working-outline", name: "Working outline", principle: "State", frame: "product", featured: true, seconds: 7,
    line: "A line of light traces the window an agent is working in.",
    idea: "While an agent fills a spreadsheet column, a thin line of light runs along the window’s own edge, so you can tell which window is busy without opening it. When the work is done the line closes its loop and gathers into a check in the title bar.",
  },
  {
    slug: "landing-result", name: "Landing result", principle: "State", frame: "product", featured: true, seconds: 5.6,
    line: "A finished file glides from the agent to the app it belongs in.",
    idea: "When the agent finishes, its file lifts off the agent’s window and lands in its app on the taskbar, which takes it in with a slow warm glow. Hover the icon to see what landed.",
  },
  {
    slug: "folding-plan", name: "Folding plan", principle: "State", frame: "card", featured: false, seconds: 6.2,
    line: "Finished steps fold away so the plan shows what’s left.",
    idea: "Each step the agent completes folds up into one quiet summary line. The list keeps only the remaining work in view, and the summary still says what was done.",
  },
  {
    slug: "sunken-drafts", name: "Sunken drafts", principle: "State", frame: "card", featured: false, seconds: 6.64,
    line: "A draft rises from the page when it’s ready for you.",
    idea: "While an agent writes, its draft sits pressed into the page. It rises as it fills, rests flush while it is checked and lifts when it needs a decision. Place it and it settles back into the page.",
  },
  {
    slug: "relief-map", name: "Relief map", principle: "State", frame: "product", featured: false, seconds: 5.16,
    line: "Anything you can act on is raised a hair above the page.",
    idea: "Switch the relief on and every control stands up from the page. Hide the text and the clickable shape of the page is all that’s left, a quick check of whether the actions sit where people will look.",
  },
  {
    slug: "drawn-timeline", name: "Drawn timeline", principle: "State", frame: "product", featured: false, seconds: 5.72,
    line: "A case study’s timeline draws itself as you scroll.",
    idea: "Scroll and the line draws down the page, catching up gently when you pause. Each screenshot lifts as the line reaches its milestone, so your place in the story and the line are the same thing.",
  },
  // Control: put the next meaningful action in reach.
  {
    slug: "quiet-approval", name: "Quiet approval", principle: "Control", frame: "product", featured: true, seconds: 6.2,
    line: "An agent’s request dims everything but the control it wants.",
    idea: "When an agent asks to act, the window quiets around the one button it wants to press, and a soft halo marks it. Enter allows and Escape declines, so the decision takes one keystroke without leaving the work.",
  },
  {
    slug: "restart-tap", name: "Restart tap", principle: "Control", frame: "card", featured: true, seconds: 6.7,
    line: "Redo the last phrase of a dictation, not the whole thing.",
    idea: "Tap restart while dictating and it rewinds to the last natural pause, so you say only that clause again. The discarded take fades out; everything before it stays put.",
  },
  {
    slug: "context-gather", name: "Context gather", principle: "Control", frame: "product", featured: true, seconds: 6.2,
    line: "The windows an agent will read send their context into the prompt.",
    idea: "As you type a task, the windows it needs lift slightly and send small chips into the composer. Windows it doesn’t need stay put, so you can see what the agent will look at before it starts.",
  },
  {
    slug: "rising-search", name: "Rising search", principle: "Control", frame: "product", featured: true, seconds: 5.4,
    line: "The taskbar search field lifts into a results panel.",
    idea: "Click search and the field widens and rises into a frosted panel. Results arrive one row at a time and the keyboard hints slide in last; Escape returns it exactly to where it started.",
  },
  {
    slug: "glass-command-bar", name: "Glass command bar", principle: "Control", frame: "product", featured: false, seconds: 5.5,
    line: "Only the results that changed rise into place.",
    idea: "Frosted glass takes the colour of the page behind it. As you type, rows that stay the same hold still and only the changed ones rise in, one after another, so the list never reshuffles under your eye.",
  },
  {
    slug: "empty-shell-paste", name: "Empty-shell paste", principle: "Control", frame: "product", featured: false, seconds: 6,
    line: "Paste last sprint’s structure without last sprint’s content.",
    idea: "Copy a finished page and paste it into a new one: the headings, checkboxes and table come across empty, with none of the old answers. Keep the content or undo if you wanted all of it.",
  },
  {
    slug: "ripple-select", name: "Ripple select", principle: "Control", frame: "product", featured: false, seconds: 6.54,
    line: "Hold a word and the selection spreads to its clause, then sentence.",
    idea: "Press and hold and the selection flows outward along the text, pausing at each punctuation mark before it spills into the next thought. Let go to keep what’s lit.",
  },
  {
    slug: "pressure-dome", name: "Pressure dome", principle: "Control", frame: "product", featured: false, seconds: 5.9,
    line: "A soft dome follows the pointer and swells over what you can press.",
    idea: "It’s light and shade, not a warp: the dome grows over links and controls and flattens over plain text. The control under it lifts a little more, then presses flush on click.",
  },
  // Trust: expose why an outcome appeared.
  {
    slug: "receipt-unroll", name: "Receipt unroll", principle: "Trust", frame: "card", featured: true, seconds: 5.1,
    line: "A finished run keeps a receipt you can open.",
    idea: "When an agent finishes, its work rests as a thin receipt strip. Hover it and every step unrolls with what it touched and how long it took; move away and it rolls back up.",
  },
  {
    slug: "tool-trail", name: "Tool trail", principle: "Trust", frame: "card", featured: true, seconds: 7,
    line: "Every tool the agent reaches for leaves a trace.",
    idea: "As the agent works, each tool it uses slides into a quiet row under the prompt. The active one carries a thin line of light, finished ones cool to grey, and any of them can be read back.",
  },
  {
    slug: "devils-advocate-hold", name: "Devil’s-advocate hold", principle: "Trust", frame: "card", featured: true, seconds: 6.2,
    line: "Press and hold a recommendation to see the case against it.",
    idea: "Hold an AI recommendation and it turns over to the strongest argument against it, and who should skip it. Let go and it turns back, so the counterargument is one gesture away instead of a separate request.",
  },
  {
    slug: "share-fence", name: "Share fence", principle: "Trust", frame: "product", featured: true, seconds: 5.3,
    line: "Fence off the part of your screen you mean to share.",
    idea: "Before you present, drag a fence around what viewers should see. Everything outside it is blurred for them only, and a small preview shows exactly what they get as you move the fence.",
  },
  {
    slug: "sorting-results", name: "Sorting results", principle: "Trust", frame: "card", featured: false, seconds: 5.9,
    line: "Results move to their new place as you type.",
    idea: "Each keystroke re-sorts the list in place. Matches glide into their new order, rows that stop matching sink away and the matched letters brighten, so you can see why each result is there.",
  },
  {
    slug: "per-unit-lens", name: "Per-unit lens", principle: "Trust", frame: "product", featured: false, seconds: 6.4,
    line: "Hold to see every price per ounce, shipping included.",
    idea: "Press and hold on a shelf and each price turns into its price per ounce, with shipping counted. The cheapest gets a ring; let go and the shelf prices return.",
  },
  {
    slug: "light-seam", name: "Light seam", principle: "Trust", frame: "product", featured: false, seconds: 5.7,
    line: "Drag a seam of light to compare the old screen with the new.",
    idea: "The whole desktop becomes the before and after. Drag the seam across to wipe from the old design to the new one; let go and it eases back to the middle.",
  },
  {
    slug: "exploded-hero", name: "Exploded hero", principle: "Trust", frame: "card", featured: false, seconds: 6.6,
    line: "A screen opens into its layers to show how it’s built.",
    idea: "The product screen separates into its layers, from window to content, holds so each one can be read, then folds back into a single flat screen.",
  },
]

/** The studies shown before “Show all”: four per principle. */
export const LAB_FEATURED_PER_PRINCIPLE = 4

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
