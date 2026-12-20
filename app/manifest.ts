import type { MetadataRoute } from "next"
import { SITE_DESCRIPTION, SITE_INK, SITE_NAME } from "@/lib/portfolio/meta"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: SITE_INK,
    theme_color: SITE_INK,
    icons: [
      { src: "/icon/192", sizes: "192x192", type: "image/png" },
      { src: "/icon/512", sizes: "512x512", type: "image/png" },
    ],
  }
}
