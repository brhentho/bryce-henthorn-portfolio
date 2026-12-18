import localFont from "next/font/local"
import "../round-two.css"
import "../round-three.css"
import "./e.css"

const indexFont = localFont({
  src: "../../fonts/inter-tight/InterTight-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Arial",
  variable: "--font-index-variable",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`xr x3 xe ${indexFont.variable}`}>{children}</div>
}
