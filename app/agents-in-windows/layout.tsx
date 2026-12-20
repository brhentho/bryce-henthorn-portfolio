import type { Metadata } from "next"
import { pageMetadata } from "@/lib/portfolio/meta"
import "../recall/recall.css"

export const metadata: Metadata = pageMetadata("agents")

export default function AgentsInWindowsLayout({ children }: { children: React.ReactNode }) {
  return children
}
