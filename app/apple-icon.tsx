import { monogram } from "@/lib/portfolio/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** The touch icon at its native 180px, not an upscaled favicon. */
export default function AppleIcon() {
  return monogram(180)
}
