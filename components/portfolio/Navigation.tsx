"use client"

import { usePathname } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { PERSON } from "@/lib/explore/content"
import { ContinuityListener } from "../explore/ContinuityLink"
import { PortfolioLink } from "./PortfolioLink"
import { CASE_ROUTES, isPortfolioFramePath } from "@/lib/portfolio/routes"

/**
 * The header's visible content. It is drawn twice: once on the page's ground (the live controls,
 * under the wipe panel) and once on ink (`inert`, above the panel), so the route wipe changes the
 * header's ground along its own edge while the header itself never moves or remounts.
 */
function HeaderFace({ pathname, inLab = false, inert = false }: { pathname: string; inLab?: boolean; inert?: boolean }) {
  const project = CASE_ROUTES.find(route => route.href === pathname)
  const current = pathname === "/about" ? "about" : pathname === "/" && inLab ? "lab" : pathname === "/" || pathname === "/copilot-actions" || project ? "work" : undefined
  // From a case study, Work returns to that project on the home page instead of the first one.
  const work = project ? `/#work-${project.slug}` : "/#work"
  const Tag = inert ? "div" : "header"
  return <Tag className="fn-nav pf-header" data-portfolio-route={inert ? undefined : pathname}>
    <PortfolioLink className="fn-brand" href="/"><span className="pf-link-line">{PERSON.name}</span></PortfolioLink>
    <div className="pf-header-controls">
      <nav className="pf-index pf-navigation" aria-label={inert ? undefined : "Portfolio"}>
        {([{ id: "work", href: work, label: "Work" }, { id: "lab", href: "/#lab", label: "Lab" }, { id: "about", href: "/about", label: "About" }] as const).map((item, index) =>
          <PortfolioLink key={item.id} href={item.href} aria-current={current === item.id ? "page" : undefined}>
            <span><span className="pf-index-number" aria-hidden="true">{String(index).padStart(2, "0")}</span>{item.label}</span>
          </PortfolioLink>)}
      </nav>
      <a className="pf-contact" href={`mailto:${PERSON.email}`}><span className="pf-link-line">Contact</span></a>
    </div>
  </Tag>
}

/**
 * The public navigation frame. It lives in the root layout, outside the pathname-keyed route
 * content, so the header stays mounted and in place while pages wipe underneath it. The page's
 * Environment mirrors its ground onto `[data-pf-frame-ground]`. The panel covers that live face;
 * `lib/page-transition.ts` unclips the ink face over the panel in step with it. The header is the
 * first thing in the page and sticks at the top, so the fixed ink face always sits exactly on it.
 */
export function PortfolioFrame() {
  const pathname = usePathname()
  const frame = useRef<HTMLDivElement>(null)
  const [notice, setNotice] = useState("")
  const inLab = useLabInView(pathname)
  const visible = isPortfolioFramePath(pathname)
  useLayoutEffect(() => {
    const element = frame.current
    if (!element) return
    const root = document.documentElement
    const measure = () => root.style.setProperty("--pf-header-height", `${element.getBoundingClientRect().height}px`)
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(element)
    window.addEventListener("pageshow", measure)
    return () => {
      resize.disconnect()
      root.style.removeProperty("--pf-header-height")
      window.removeEventListener("pageshow", measure)
    }
  }, [visible])
  useEffect(() => {
    const status = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === "string") setNotice(event.detail)
    }
    window.addEventListener("portfolio-navigation-status", status)
    return () => window.removeEventListener("portfolio-navigation-status", status)
  }, [])
  if (!visible) return null
  return <>
    <div ref={frame} className="portfolio xr fn pf-frame" data-pf-frame>
      <ContinuityListener />
      <a className="xp-skip" href="#main">Skip to content</a>
      <div className="fn-environment fn-concept fn-synthesis" data-pf-frame-ground data-ground="dark">
        <HeaderFace pathname={pathname} inLab={inLab} />
        {notice && <p className="pf-route-status" role="status">{notice}</p>}
      </div>
    </div>
    <div className="portfolio xr fn fn-environment fn-concept fn-synthesis pf-frame-ink" data-pf-frame-ink data-ground="dark" aria-hidden="true" inert>
      <HeaderFace pathname={pathname} inLab={inLab} inert />
    </div>
  </>
}

/** On the home page, the index holds Lab while the Lab chapter crosses the middle of the viewport. */
function useLabInView(pathname: string) {
  const [inLab, setInLab] = useState(false)
  useEffect(() => {
    setInLab(false)
    if (pathname !== "/") return
    let observer: IntersectionObserver | null = null
    let frame = 0, tries = 0
    // The route content mounts after the frame, so look for the chapter over a few frames.
    const attach = () => {
      const lab = document.getElementById("lab")
      if (!lab) { if (++tries < 60) frame = requestAnimationFrame(attach); return }
      observer = new IntersectionObserver(([entry]) => setInLab(entry.isIntersecting), { rootMargin: "-50% 0px -50% 0px" })
      observer.observe(lab)
    }
    attach()
    return () => { cancelAnimationFrame(frame); observer?.disconnect() }
  }, [pathname])
  return inLab
}

export function PortfolioFooter() {
  return <footer className="pf-footer" id="contact">
    <div className="fn-footer-line">
      <span>{PERSON.name} / {PERSON.location}</span>
      <a href={`mailto:${PERSON.email}`}><span className="pf-link-line">{PERSON.email}</span></a>
    </div>
  </footer>
}
