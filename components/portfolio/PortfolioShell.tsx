"use client"

import type { ReactNode } from "react"
import { Environment } from "./Environment"
import { PortfolioFooter } from "./Navigation"
import type { PortfolioPage } from "./types"

/** A public page body: its own environment and footer. The header and skip link live in `PortfolioFrame`. */
export function PortfolioShell({ page, children }: { page: PortfolioPage; children: ReactNode }) {
  return <Environment className={`fn-concept fn-synthesis pf-${page}`}>
    {children}
    <PortfolioFooter />
  </Environment>
}
