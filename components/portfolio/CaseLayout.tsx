"use client"

import Image from "next/image"
import { useMemo, type CSSProperties, type ReactNode } from "react"
import { useActiveSection } from "../explore/useActiveSection"
import { RevealWords } from "../explore/RevealWords"
import { PortfolioShell } from "./PortfolioShell"
import { SurfaceBookFrame } from "./SurfaceBookFrame"
import { CASE_ROUTES } from "@/lib/portfolio/routes"
import type { CasePage, ChapterLink, LedgerItem } from "./types"

type HeroImage = { src: string; alt: string; width: number; height: number; caption: string; linkToOriginal?: boolean }
const CASE_LABELS = {
  agents: "Agents in Windows",
  recall: "Windows Recall",
  teams: "Teams for Education",
  "copilot-actions": "Copilot Actions",
} satisfies Record<CasePage, string>

export function CaseLayout({ page, title, deck, call, ledger, hero, chapters, children }: {
  page: CasePage; title: string; deck: string; call: string;
  ledger: readonly LedgerItem[]; hero: HeroImage; chapters: readonly ChapterLink[]; children: ReactNode
}) {
  const ids = useMemo(() => chapters.map(chapter => chapter.id), [chapters])
  const active = useActiveSection(ids,.3)
  const image = <SurfaceBookFrame laptop><Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="80vw" priority /></SurfaceBookFrame>
  // The document index: the project's place in the home page order and the years from its own ledger.
  const entry = CASE_ROUTES.find(route => route.slug === page)
  const years = ledger.find(item => item.label === "Years")?.value
  return <PortfolioShell page={page}>
    <main id="main">
      <header id="overview" className="fn-case-hero">
        {entry && <p className="fn-label pf-case-index pf-arrive" style={{ "--pf-arrive-step": 0 } as CSSProperties}>
          Work {entry.number} / {CASE_LABELS[page]}{years ? ` · ${years}` : ""}
        </p>}
        <RevealWords as="h1" className="fn-case-title" text={title} />
        <p className="fn-intro pf-arrive">{deck}</p>
        <div className="fn-case-product-view"><figure className="fn-case-product pf-arrive" style={{ "--pf-arrive-step": 2 } as CSSProperties}>
          {hero.linkToOriginal
            ? <a className="pf-hero-image-link" href={hero.src} target="_blank" rel="noreferrer" aria-label={`Open ${CASE_LABELS[page]} image at full size (new tab)`}>{image}</a>
            : image}
        </figure></div>
        <div className="fn-case-intro" data-pf-reveal="reading"><p>{call}</p><dl className="xr-ledger">{ledger.map(item=><div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></div>
      </header>
      <div className="fn-reading-grid">
        <aside className="fn-rail pf-number-rail"><nav className="pf-index" aria-label="Case progress">{chapters.map((chapter,index)=>{
          const number = String(index + 1).padStart(2, "0")
          return <a key={chapter.id} href={`#${chapter.id}`}
            aria-label={`${number} of ${String(chapters.length).padStart(2, "0")}: ${chapter.label}`}
            aria-current={active===chapter.id?"location":undefined}><span>{number}</span></a>
        })}</nav></aside>
        <div className="fn-reading-body">{children}</div>
      </div>
    </main>
  </PortfolioShell>
}
