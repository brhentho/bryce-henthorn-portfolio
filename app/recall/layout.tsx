import type { Metadata } from "next"
import { pageMetadata } from "@/lib/portfolio/meta"
import "./recall.css"

export const metadata: Metadata = pageMetadata("recall")

export default function RecallLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
