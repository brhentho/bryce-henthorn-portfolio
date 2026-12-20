import type { Metadata } from "next"
import { PERSON } from "@/lib/explore/content"
import { CASE_ROUTES } from "./routes"

/**
 * One source for every public route's title, description and sharing preview. The headline and
 * description are each page's own on-page copy (tests/portfolio-content.test.mjs holds them in
 * step with the page sources); nothing here is new copy.
 */
export const SITE_URL = "https://bhenthorn.com"
export const SITE_NAME = PERSON.name
/** The one black for browser chrome, the manifest and generated images: `--fn-black`. */
export const SITE_INK = "#0b0d12"
export const SITE_PAPER = "#efede6"
export const HOME_TITLE = `${PERSON.name} | ${PERSON.role}`
export const SITE_DESCRIPTION = `${PERSON.name}, ${PERSON.role}. ${PERSON.secondary}`

type PageMeta = {
  path: string
  /** The `<title>` segment; the root template appends the name. */
  title: string
  /** Mono label on the sharing image. */
  label: string
  /** The page's own headline, drawn on the sharing image. */
  headline: string
  /** The headline's line breaks on the page, where it sets them itself. */
  lines?: readonly string[]
  description: string
}

const caseLabel = (slug: (typeof CASE_ROUTES)[number]["slug"], years: string) => {
  const entry = CASE_ROUTES.find(route => route.slug === slug)!
  return `Work ${entry.number} / ${entry.name} · ${years}`
}

export const PAGE_META = {
  home: {
    path: "/", title: HOME_TITLE, label: PERSON.role,
    headline: PERSON.statement,
    description: SITE_DESCRIPTION,
  },
  about: {
    path: "/about", title: "About", label: `${PERSON.name} / About`,
    headline: "A systems thinker. A hands-on designer.", lines: ["A systems thinker.", "A hands-on designer."],
    description: `${PERSON.name}, ${PERSON.role} at Microsoft. Working approach, selected experience, and contact.`,
  },
  agents: {
    path: "/agents-in-windows", title: "Agents in Windows", label: caseLabel("agents", "2025–present"),
    headline: "Making AI agents visible and interruptible in Windows.",
    description: "Agent work was scattered across apps, chats and notifications. Windows needed a reliable place to find it, and a clear way to step in.",
  },
  recall: {
    path: "/recall", title: "Windows Recall", label: caseLabel("recall", "2023–2025"),
    headline: "Finding remembered moments, not exact filenames.",
    description: "A chart, a conversation, a half-remembered page. Recall’s search experience had to work with fragments and make its matches understandable.",
  },
  teams: {
    path: "/teams-for-education", title: "Teams for Education", label: caseLabel("teams", "2020–2021"),
    headline: "A classroom needs more than a video grid.",
    description: "Broadcast-style classes made participation and belonging difficult. We explored a more persistent structure for small-group learning.",
  },
} as const satisfies Record<string, PageMeta>

export type PageKey = keyof typeof PAGE_META

/**
 * Metadata for one public route. Open Graph and Twitter fields do not merge across layouts, so
 * each route states its own in full. The image comes from the route's `opengraph-image.tsx`.
 */
export function pageMetadata(key: PageKey): Metadata {
  const page = PAGE_META[key]
  const title = key === "home" ? HOME_TITLE : `${page.title} | ${SITE_NAME}`
  return {
    title: key === "home" ? { absolute: HOME_TITLE } : page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { title, description: page.description, url: page.path, siteName: SITE_NAME, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description: page.description },
  }
}
