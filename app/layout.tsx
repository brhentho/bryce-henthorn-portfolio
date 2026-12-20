import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import {
  PageTransitionOverlay,
  RouteTransitionBoundary,
} from "@/components/manual"
import { PortfolioFrame } from "@/components/portfolio/Navigation"
import "./globals.css"
import "./recall/recall.css"

// All three families are self-hosted (latin subset, the variable files Google Fonts
// serves) so the build never fetches fonts. Licences sit beside each file as OFL.txt.
const inter = localFont({
  src: [
    { path: "./fonts/inter/Inter-latin.woff2", weight: "300", style: "normal" },
    { path: "./fonts/inter/Inter-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter/Inter-latin.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-inter",
})

// Inter Tight is self-hosted (latin subset, the variable file Google Fonts serves)
// so the build does not depend on fetching it. Licence: app/fonts/inter-tight/OFL.txt.
const interTight = localFont({
  src: [
    { path: "./fonts/inter-tight/InterTight-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-tight/InterTight-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-tight/InterTight-latin.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-inter-tight",
})

const jetbrainsMono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono/JetBrainsMono-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono/JetBrainsMono-latin.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Bryce Henthorn | Senior Product Designer, Windows AI",
  description:
    "Designing human-AI systems at enterprise scale in Windows. Product designer focused on interaction architecture, ambient agents, and scalable system design.",
  icons: {
    icon: [
      { url: "/images/projects/favicons/Favicon-Light.png", media: "(prefers-color-scheme: light)" },
      { url: "/images/projects/favicons/Favicon-Dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/images/projects/favicons/Favicon-Light.png",
  },
  openGraph: {
    title: "Bryce Henthorn | Senior Product Designer, Windows AI",
    description:
      "Designing human-AI systems at enterprise scale in Windows. Product designer focused on interaction architecture, ambient agents, and scalable system design.",
    type: "website",
    url: "https://bhenthorn.com",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0C",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased min-h-screen">
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function () {
              if (typeof window === 'undefined') return;
              if (!window.location.hash || window.location.hash.indexOf('figmacapture') === -1) return;
              document.documentElement.classList.add('figma-capture-mode');

              // Inject the Figma html-to-design capture script only when this
              // page is opened with #figmacapture in the URL. Keeps the
              // third-party script off every production visit.
              var external = document.createElement('script');
              external.src = 'https://mcp.figma.com/mcp/html-to-design/capture.js';
              external.async = true;
              document.head.appendChild(external);

              function forceReveal() {
                document.querySelectorAll('[data-reveal]').forEach(function (el) {
                  el.setAttribute('data-revealed', 'true');
                });
                document.querySelectorAll('[style*="opacity: 0"], [style*="opacity:0"]').forEach(function (el) {
                  el.style.opacity = '1';
                  el.style.transform = 'none';
                });
              }

              function autoScroll(done) {
                var step = Math.max(window.innerHeight * 0.5, 300);
                var pos = 0;
                var iv = setInterval(function () {
                  pos += step;
                  window.scrollTo(0, pos);
                  forceReveal();
                  if (pos >= document.documentElement.scrollHeight) {
                    clearInterval(iv);
                    setTimeout(function () {
                      forceReveal();
                      window.scrollTo(0, 0);
                      forceReveal();
                      if (done) done();
                    }, 300);
                  }
                }, 60);
              }

              function start() {
                forceReveal();
                setTimeout(function () {
                  forceReveal();
                  autoScroll(function () {
                    forceReveal();
                    setInterval(forceReveal, 200);
                  });
                }, 600);
              }

              if (document.readyState === 'complete') start();
              else window.addEventListener('load', start);
            })();
          `,
          }}
        />
        <div className="page-glow" aria-hidden="true" />
        <div className="noise" aria-hidden="true" />
        {/* The public header stays mounted here while the pathname-keyed content below is replaced. */}
        <PortfolioFrame />
        <RouteTransitionBoundary>{children}</RouteTransitionBoundary>
        <PageTransitionOverlay />
        <Analytics />
      </body>
    </html>
  )
}
