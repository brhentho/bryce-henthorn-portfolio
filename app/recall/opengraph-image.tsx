import { OG_CONTENT_TYPE, OG_SIZE, pageImage } from "@/lib/portfolio/og"
import { PAGE_META } from "@/lib/portfolio/meta"

export const alt = PAGE_META.recall.headline
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return pageImage("recall")
}
