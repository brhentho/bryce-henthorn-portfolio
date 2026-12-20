import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { PERSON } from "@/lib/explore/content"
import { PAGE_META, SITE_INK, SITE_PAPER, SITE_URL, type PageKey } from "./meta"

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = "image/png"

// Satori cannot read WOFF2 or variable fonts, so these are static latin instances cut from the
// self-hosted variable files beside them (see "Sharing previews and metadata" in CLAUDE.md).
const font = (path: string) => readFile(join(process.cwd(), "app/fonts", path))
export const displayFont = () => font("inter-tight/InterTight-Medium-latin.ttf")
export const monoFont = () => font("jetbrains-mono/JetBrainsMono-Regular-latin.ttf")

const RULE = "rgba(239, 237, 230, 0.25)"
const SECONDARY = "rgba(239, 237, 230, 0.76)"

/**
 * A route's sharing image in the site's language: ink ground, mono label, the page's own headline
 * in Inter Tight, and a ruled name line. Rendered once at build; it reads nothing at request time.
 */
export async function pageImage(key: PageKey) {
  const page = PAGE_META[key]
  const lines: readonly string[] = "lines" in page ? page.lines : [page.headline]
  const [display, mono] = await Promise.all([displayFont(), monoFont()])
  const long = page.headline.length > 44
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "64px 72px 56px", background: SITE_INK, color: SITE_PAPER, fontFamily: "Inter Tight",
    }}>
      <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 22, letterSpacing: "0.075em", textTransform: "uppercase", color: SECONDARY }}>
        {page.label}
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000, fontSize: long ? 84 : 96, lineHeight: 0.96, letterSpacing: "-0.035em" }}>
        {lines.map(line => <div key={line} style={{ display: "flex" }}>{line}</div>)}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: `1px solid ${RULE}`, paddingTop: 28 }}>
        <div style={{ display: "flex", fontSize: 34, letterSpacing: "-0.025em" }}>{PERSON.name}</div>
        <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 22, letterSpacing: "0.075em", textTransform: "uppercase", color: SECONDARY }}>
          {new URL(SITE_URL).host}
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter Tight", data: display, weight: 500, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  )
}

/** The BH monogram on an ink tile, for the favicon, touch icon and manifest icons. */
export async function monogram(size: number) {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
      background: SITE_INK, color: SITE_PAPER, fontFamily: "Inter Tight", fontSize: size * 0.5, letterSpacing: "-0.03em",
    }}>BH</div>,
    { width: size, height: size, fonts: [{ name: "Inter Tight", data: await displayFont(), weight: 500, style: "normal" }] },
  )
}
