import type { Metadata } from "next"
import { pageMetadata } from "@/lib/portfolio/meta"
import { PortfolioHome } from "@/components/portfolio/PortfolioHome"
import { PortfolioScope } from "@/components/portfolio/PortfolioScope"

export const metadata: Metadata = pageMetadata("home")

export default function HomePage() {
  return <PortfolioScope><PortfolioHome /></PortfolioScope>
}
