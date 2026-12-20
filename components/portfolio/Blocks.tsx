"use client"

import type { ReactNode } from "react"
import type { DecisionItem } from "./types"
import { PortfolioAction } from "./PortfolioAction"
import { CASE_ROUTES, type CaseSlug } from "@/lib/portfolio/routes"
export { WorkingDemo as AgentDemo } from "../explore/round-two/Demo"
export { FrameSelector as AgentKeyframes } from "../explore/round-two/CaseParts"
export { PortfolioAction as Action } from "./PortfolioAction"

export function CaseSection({ id, title, eyebrow, tone, children, className="" }: {
  id:string; title?:string; eyebrow?:string; tone?:string; children:ReactNode; className?:string
}) {
  return <section id={id} className={`fn-case-section fn-chapter pf-section ${className}`} data-env={tone} data-env-start={tone?1:undefined} data-env-end={tone?.startsWith("paper") ? .45 : tone ? .4 : undefined}>
    {eyebrow && <p className="fn-label">{eyebrow}</p>}{title && <h2 data-pf-reveal="reading">{title}</h2>}{children}
  </section>
}
export function Prose({ children, className="" }: { children:ReactNode; className?:string }) {
  return <div className={`xr-prose pf-prose ${className}`} data-pf-reveal="reading">{children}</div>
}
export function Split({ children, className="" }: { children:ReactNode; className?:string }) {
  return <div className={`pf-split ${className}`}>{children}</div>
}
export function Pair({ children }: { children:ReactNode }) { return <div className="pf-pair">{children}</div> }
export function Decisions({ items }: { items:readonly DecisionItem[] }) {
  return <div className="pf-decisions">{items.map(item=><article key={item.title} data-pf-reveal="reading" data-chosen={item.chosen||undefined}>
    <p className="fn-label">{item.chosen?"Selected direction":"Alternative"}</p><h3>{item.title}</h3><p>{item.tradeoff}</p><p>{item.disposition}</p>
  </article>)}</div>
}
export function EvidenceReveal({ children }: { children:ReactNode }) {
  return <div className="pf-evidence" data-pf-reveal="evidence"><div className="pf-motion">{children}</div></div>
}

/**
 * The close of a case study: a compact plate for the next project in the home page order (its name
 * and home-page thesis) and the way back to this project in the index. The last case leads to About.
 */
export function NextCase({ from }: { from: CaseSlug }) {
  const next = CASE_ROUTES[CASE_ROUTES.findIndex(route => route.slug === from) + 1]
  return <nav className="pf-next" aria-label="Continue" data-pf-reveal="reading">
    <p className="fn-label">{next ? `Next / Work ${next.number}` : "Next"}</p>
    <h3>{next ? next.name : "About"}</h3>
    <p className="pf-next-thesis">{next ? next.thesis : "A systems thinker. A hands-on designer."}</p>
    <div className="pf-next-actions">
      <PortfolioAction href={next ? next.href : "/about"}>{next ? "Read the case study" : "How I work"}</PortfolioAction>
      <PortfolioAction href={`/#work-${from}`}>All work</PortfolioAction>
    </div>
  </nav>
}
