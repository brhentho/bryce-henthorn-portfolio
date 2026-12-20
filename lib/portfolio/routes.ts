import { PORTFOLIO_PROJECTS } from "./home"

/** The published case studies, in the home page's project order. */
export const CASE_ROUTES = PORTFOLIO_PROJECTS.map((project, index) => ({
  slug: project.slug,
  href: project.productionHref,
  name: project.name,
  thesis: project.title,
  number: String(index + 1).padStart(2, "0"),
}))

export type CaseSlug = (typeof CASE_ROUTES)[number]["slug"]

/** The archived explorations and experiments keep their own chrome; everything else is framed. */
export function isPortfolioFramePath(pathname: string) {
  return !/^\/(explore|experiments)(\/|$)/.test(pathname)
}
