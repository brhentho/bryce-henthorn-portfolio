import { monogram } from "@/lib/portfolio/og"

const SIZES = [32, 192, 512] as const

export function generateImageMetadata() {
  return SIZES.map(size => ({ id: String(size), size: { width: size, height: size }, contentType: "image/png" }))
}

/** Favicon (32) and the manifest's install icons (192, 512), each drawn at its real size. */
export default async function Icon({ id }: { id: Promise<string | number> }) {
  return monogram(Number(await id))
}
