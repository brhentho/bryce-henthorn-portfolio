import type { Metadata } from "next"

// Motion experiments are working files, not portfolio pages: keep them out of search.
export const metadata: Metadata = {
  title: "Experiments",
  robots: { index: false, follow: false },
}

export default function ExperimentsLayout({ children }: { children: React.ReactNode }) {
  return children
}
