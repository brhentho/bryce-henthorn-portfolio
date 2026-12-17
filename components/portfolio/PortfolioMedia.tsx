"use client"

import Image from "next/image"
import { useState } from "react"
import { PORTFOLIO_MEDIA } from "@/lib/portfolio/media"
import type { MediaItem } from "./types"
import { PortfolioVideo } from "./PortfolioVideo"
import { PortfolioYouTube } from "./PortfolioYouTube"
import { SurfaceBookFrame } from "./SurfaceBookFrame"

export function PortfolioMedia({ id, number, className="", sizes, linkToOriginal=false, device, caption=false }: { id:string; number?:string; className?:string; sizes?:string; linkToOriginal?:boolean; device?: "surface-book"; caption?:boolean }) {
  const media: MediaItem | undefined = PORTFOLIO_MEDIA[id]
  if (!media) throw new Error(`Unknown portfolio media: ${id}`)
  return <MediaContent key={id} id={id} media={media} number={number} className={className} sizes={sizes} linkToOriginal={linkToOriginal} device={device} caption={caption} />
}

function MediaContent({id,media,number,className,sizes,linkToOriginal,device,caption}:{id:string;media:MediaItem;number?:string;className:string;sizes?:string;linkToOriginal:boolean;device?: "surface-book";caption:boolean}) {
  const [failed,setFailed]=useState(false)
  if(media.kind==="request")return <aside className={`pf-media-request ${className}`} data-media-request={media.requestId} aria-label={`Planned media: ${media.title}`}>
    <p className="fn-label">{number ? `Fig. ${number} / ` : ""}{media.requestId} / Planned media</p><h3>{media.title}</h3><p>{media.description}</p>
    <span className="fn-label">Awaiting cleared artifact</span>
  </aside>
  if(media.kind==="youtube")return <figure className={`pf-media ${className}`} data-media-id={id} data-pf-reveal="evidence">
    <div className="pf-media-frame pf-media-surface"><PortfolioYouTube media={media} sizes={sizes} /></div>
    <p className="pf-caption">{media.caption} <a href={`https://www.youtube.com/watch?v=${media.videoId}`} target="_blank" rel="noreferrer">Watch on YouTube ↗</a></p>
  </figure>
  const image = media.kind === "image" ? <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes={sizes ?? "(max-width: 850px) 92vw, 65vw"} onError={()=>setFailed(true)} /> : null
  const poster = media.kind === "video" && failed
    ? <Image src={media.poster} alt={`Still frame: ${media.title}`} width={media.width} height={media.height} sizes={sizes ?? "90vw"} />
    : null
  return <figure className={`pf-media ${className}`} data-media-id={id} data-pf-reveal="evidence">
    <div className={`pf-media-frame ${media.kind === "image" && media.presentation === "cutout" ? "pf-media-cutout" : "pf-media-surface"}`}>
      {media.kind==="image"
        ? linkToOriginal
          ? <a className="pf-media-original" href={media.src} target="_blank" rel="noreferrer" aria-label={`Open ${media.title} at full size (new tab)`}>{image}</a>
          : image
        : failed ? device === "surface-book" ? <SurfaceBookFrame>{poster}</SurfaceBookFrame> : poster
        : <PortfolioVideo id={id} media={media} device={device} onError={()=>{console.warn(`Portfolio recording unavailable: ${id}`);setFailed(true)}} />}
      {failed && <p className="pf-media-error" role="status">{media.kind==="video"?"Recording":"Image"} unavailable. <a href={media.src}>Open original source ↗</a></p>}
    </div>
    {caption && <p className="pf-caption">{media.caption}</p>}
  </figure>
}
