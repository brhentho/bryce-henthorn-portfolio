import type { Metadata } from "next"
import { pageMetadata } from "@/lib/portfolio/meta"
import "../recall/recall.css"

export const metadata: Metadata = pageMetadata("teams")

export default function TeamsForEducationLayout({ children }: { children: React.ReactNode }) {
  return children
}
