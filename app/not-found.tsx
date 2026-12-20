import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { Action } from "@/components/portfolio/Blocks"
import { PortfolioScope } from "@/components/portfolio/PortfolioScope"
import { PortfolioShell } from "@/components/portfolio/PortfolioShell"
import { RevealWords } from "@/components/explore/RevealWords"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
}

/** Unmatched URLs, in the site's own language: document index, resolving headline, one action home. */
export default function NotFound() {
  return <PortfolioScope><PortfolioShell page="not-found">
    <main id="main" className="pf-not-found">
      <p className="fn-label pf-arrive" style={{ "--pf-arrive-step": 0 } as CSSProperties}>404 / Page not found</p>
      <RevealWords as="h1" text="This page isn’t here." />
      <p className="fn-intro pf-arrive">The link may be out of date, or the page may have moved. The work is on the home page.</p>
      <div className="pf-arrive" style={{ "--pf-arrive-step": 2 } as CSSProperties}><Action href="/">Back to home</Action></div>
    </main>
  </PortfolioShell></PortfolioScope>
}
