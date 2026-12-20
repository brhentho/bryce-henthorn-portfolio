"use client"

import type { ComponentProps } from "react"
import { PortfolioLink } from "./PortfolioLink"

/**
 * The site's one action control. Square, hairline-bordered, mono label with a direction arrow
 * (→ page, ↓ anchor on this page, ↗ external). Hover and focus wipe an ink fill in from the left
 * and carry it out to the right, the same motion as the route transition. The face span carries
 * the label so it can invert along the fill's edge (styles in app/portfolio-interactions.css).
 */
export function PortfolioAction({ href, children, className = "", ...props }: ComponentProps<typeof PortfolioLink>) {
  const target = typeof href === "string" ? href : href.pathname ?? ""
  const arrow = target.startsWith("#") ? "↓" : /^https?:/.test(target) ? "↗" : "→"
  return <PortfolioLink href={href} {...props} className={`pf-action ${className}`.trim()}>
    <span className="pf-action-face"><span className="pf-action-label">{children}</span><span className="pf-action-arrow" aria-hidden="true">{arrow}</span></span>
  </PortfolioLink>
}
