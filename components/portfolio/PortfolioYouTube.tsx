"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import type { MediaItem } from "./types"

type YouTubeMedia = Extract<MediaItem, { kind: "youtube" }>

/* The poster is local and the player loads only after a click, so a page view
   makes no request to YouTube until someone chooses to watch. */
export function PortfolioYouTube({ media, sizes }: { media: YouTubeMedia; sizes?: string }) {
  const [playing, setPlaying] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => { if (playing) frame.current?.focus() }, [playing])
  return <div className="pf-youtube">
    {playing
      ? <iframe ref={frame} title={media.title}
          src={`https://www.youtube-nocookie.com/embed/${media.videoId}?autoplay=1&rel=0`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      : <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${media.title}`}>
          <Image src={media.poster} alt="" width={media.width} height={media.height} sizes={sizes ?? "(max-width: 850px) 92vw, 65vw"} />
          <span className="pf-youtube-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" focusable="false"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
        </button>}
  </div>
}
