"use client"

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react"
import { flushSync } from "react-dom"
import { PERSON } from "@/lib/explore/content"
import { createVideoPlayback, VIDEO_START_RATIO, VIDEO_STOP_RATIO } from "@/lib/portfolio/video-playback"
import { LAB_BUILDS, LAB_PRINCIPLES, LAB_STUDIES, LAB_YEAR, labHash, labMedia, studyFromHash, type LabStudy } from "@/lib/portfolio/lab"
import { Chapter } from "../explore/final/Shared"

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()
const ms = (name: string) => parseFloat(token(name)) || 0

/**
 * The Lab chapter on the home page. A wall of interaction studies in three columns (the Approach
 * principles), then an index of personal builds. Each study opens in one dialog with its own link
 * (`/#lab-<slug>`), so a piece can be shared, bookmarked and reached with Back and Forward.
 */
export function Lab() {
  const [open, setOpen] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const dialog = useRef<LabDialogHandle | null>(null)
  const wall = useRef<HTMLDivElement>(null)

  // A study beyond the featured four opens the full wall, so its tile is there to return to.
  const showing = useCallback((index: number | null) => {
    if (index !== null && !LAB_STUDIES[index].featured) flushSync(() => setExpanded(true))
    setOpen(index)
  }, [])

  function toggleAll() {
    const opening = !expanded
    flushSync(() => setExpanded(opening))
    if (!opening) {
      document.getElementById("lab-studies")?.scrollIntoView({ block: "start" })
      return
    }
    if (reducedMotion()) return
    // The added studies arrive the way everything else on the page does: left to right behind a clip.
    wall.current?.querySelectorAll<HTMLElement>("li[data-lab-extra]").forEach((tile, order) => tile.animate([
      { opacity: .35, clipPath: token("--reveal-clip-hidden") },
      { opacity: 1, clipPath: token("--reveal-clip-shown") },
    ], { duration: ms("--duration-enter"), delay: (order % 4) * ms("--stagger-word") * 2, easing: token("--ease-out-expo"), fill: "backwards" }))
  }

  const show = useCallback((index: number, from: HTMLElement | null, push: boolean) => {
    if (push) history.pushState(history.state, "", labHash(LAB_STUDIES[index].slug))
    dialog.current?.open(index, from, push)
  }, [])

  // Deep links and history: the hash names the open study.
  useEffect(() => {
    const sync = () => {
      const index = studyFromHash(location.hash)
      if (index >= 0 && !LAB_STUDIES[index].featured) flushSync(() => setExpanded(true))
      if (index >= 0) dialog.current?.open(index, null, false)
      else dialog.current?.dismiss()
    }
    // Outside the effect's own commit, so the dialog can render its study synchronously.
    const initial = window.setTimeout(sync)
    window.addEventListener("popstate", sync)
    window.addEventListener("hashchange", sync)
    return () => {
      window.clearTimeout(initial)
      window.removeEventListener("popstate", sync)
      window.removeEventListener("hashchange", sync)
    }
  }, [])

  function choose(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    show(index, event.currentTarget.querySelector<HTMLElement>(".pf-lab-frame"), true)
  }

  return <Chapter tone="ink" band={[.9, .35]} id="lab" className="pf-lab">
    <div className="pf-lab-heading">
      <p className="fn-label" data-pf-reveal="reading">Lab</p>
      <div data-pf-reveal="reading">
        <h2>Small builds that test how people steer AI.</h2>
        <p className="fn-intro">Interaction studies and side projects, made on my own time. Each one tests a single idea about state, control or trust before it has to survive a roadmap.</p>
      </div>
    </div>

    <div className="pf-lab-wall-head" id="lab-studies" data-pf-reveal="reading">
      <h3 className="fn-label">Interaction studies <span className="pf-lab-count">{String(LAB_STUDIES.length).padStart(2, "0")}</span></h3>
      <button type="button" className="pf-action pf-lab-motion" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        <span className="pf-action-face"><span className="pf-action-label">{paused ? "Play loops" : "Pause loops"}</span><span className="pf-action-arrow" aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span></span>
      </button>
    </div>

    <div className="pf-lab-wall" id="lab-wall" ref={wall} data-expanded={expanded || undefined}>
      {LAB_PRINCIPLES.map((principle, column) => {
        const statement = PERSON.principles.find(item => item.label === principle)?.statement
        return <section key={principle} className="pf-lab-column" aria-labelledby={`lab-${principle.toLowerCase()}`}>
          <header className="pf-lab-column-head" data-pf-reveal="reading">
            <h4 id={`lab-${principle.toLowerCase()}`}><span className="fn-label">0{column + 1}</span>{principle}</h4>
            <p>{statement}</p>
          </header>
          <ol>
            {LAB_STUDIES.map((study, index) => study.principle !== principle ? null :
              <li key={study.slug} id={`lab-${study.slug}`} data-pf-reveal={study.featured ? "evidence" : undefined}
                data-lab-extra={study.featured ? undefined : ""} hidden={!study.featured && !expanded}>
                <a className="pf-lab-tile" href={labHash(study.slug)} onClick={event => choose(event, index)} aria-haspopup="dialog">
                  <span className="pf-lab-frame" data-frame={study.frame}><WallVideo study={study} paused={paused} hidden={open !== null} /></span>
                  <span className="pf-lab-tile-name"><span className="pf-link-line">{study.name}</span></span>
                  <span className="pf-lab-tile-line">{study.line}</span>
                </a>
              </li>)}
          </ol>
        </section>
      })}
    </div>

    <div className="pf-lab-more">
      <button type="button" className="pf-action" aria-expanded={expanded} aria-controls="lab-wall" onClick={toggleAll}>
        <span className="pf-action-face"><span className="pf-action-label">{expanded ? "Show fewer" : `Show all ${LAB_STUDIES.length} studies`}</span><span className="pf-action-arrow" aria-hidden="true">{expanded ? "↑" : "↓"}</span></span>
      </button>
    </div>

    <div className="pf-lab-builds">
      <h3 className="fn-label" data-pf-reveal="reading">Builds</h3>
      <ul>
        {LAB_BUILDS.map((build, index) => <li key={build.name} data-pf-reveal="reading">
          <a className="pf-lab-build" href={build.href} target="_blank" rel="noopener noreferrer">
            <span className="fn-label" aria-hidden="true">0{index + 1}</span>
            <span className="pf-lab-build-name"><span className="pf-link-line">{build.name}</span></span>
            <span className="pf-lab-build-line">{build.line}</span>
            <span className="fn-label pf-lab-build-meta">{build.status} · {build.year}</span>
            <span className="fn-label pf-lab-build-to">{build.destination} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></span>
          </a>
        </li>)}
      </ul>
    </div>

    <LabDialog ref={dialog} onIndex={showing} />
  </Chapter>
}

/** A muted wall loop. Plays only while mostly on screen; reduced motion and Save-Data keep the poster. */
function WallVideo({ study, paused, hidden }: { study: LabStudy; paused: boolean; hidden: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const playback = useRef<ReturnType<typeof createVideoPlayback> | null>(null)
  const media = labMedia(study.slug)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const connection = "connection" in navigator && navigator.connection instanceof EventTarget ? navigator.connection : null
    const saveData = () => Boolean(connection && "saveData" in connection && connection.saveData === true)
    const control = createVideoPlayback(video, {
      reducedMotion: reduced.matches, saveData: saveData(), pageVisible: !document.hidden,
      onBlocked() {}, onManualPlay() {},
    })
    playback.current = control
    const visibility = new IntersectionObserver(([entry]) => control.setVisibility(entry.isIntersecting ? entry.intersectionRatio : 0),
      { threshold: [0, VIDEO_STOP_RATIO, VIDEO_START_RATIO, 1] })
    const prepare = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || saveData() || reduced.matches) return
      video.preload = "auto"
      prepare.unobserve(video)
    }, { rootMargin: "600px 0px" })
    visibility.observe(video)
    prepare.observe(video)
    const page = () => control.setPageVisible(!document.hidden)
    const preferences = () => control.setPreferences({ reducedMotion: reduced.matches, saveData: saveData() })
    document.addEventListener("visibilitychange", page)
    reduced.addEventListener("change", preferences)
    return () => {
      visibility.disconnect()
      prepare.disconnect()
      document.removeEventListener("visibilitychange", page)
      reduced.removeEventListener("change", preferences)
      control.dispose()
      playback.current = null
    }
  }, [])
  // The Lab's own pause, and a rest for the wall while a study is open over it.
  useEffect(() => { playback.current?.setHeld(paused || hidden) }, [paused, hidden])
  return <video ref={ref} src={media.wall} poster={media.poster} width={1280} height={720}
    muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
}

type LabDialogHandle = { open: (index: number, from: HTMLElement | null, pushed: boolean) => void; dismiss: () => void }

/**
 * One dialog for every study. Opening from the wall, the scrim wipes in left to right (the route
 * wipe at dialog scale) while the loop travels from its tile to the stage; the title and notes
 * then resolve left to right. Closing reverses it and carries the scrim out to the right. Enlarge
 * moves the same stage to fill the screen. Reduced motion changes state with no travel.
 */
function LabDialog({ ref, onIndex }: { ref: { current: LabDialogHandle | null }; onIndex: (index: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const [index, setIndex] = useState(0)
  const [enlarged, setEnlarged] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [notice, setNotice] = useState("")
  const origin = useRef<HTMLElement | null>(null)
  const pushed = useRef(false)
  const closing = useRef(false)
  const expected = useRef(false)
  const scrim = useRef<HTMLDivElement>(null)
  const study = LAB_STUDIES[index]
  const media = labMedia(study.slug)
  const indexRef = useRef(index)
  indexRef.current = index

  const flight = (from: DOMRect, to: DOMRect) => {
    // Tiles show a 3:2 centre crop of the 16:9 stage: match heights and clip the sides.
    const scale = from.height / to.height
    const crop = Math.max(0, (to.width * scale - from.width) / 2 / scale)
    return {
      transform: `translate(${from.left + from.width / 2 - (to.left + to.width / 2)}px, ${from.top + from.height / 2 - (to.top + to.height / 2)}px) scale(${scale})`,
      clipPath: `inset(0 ${crop}px 0 ${crop}px)`,
    }
  }

  const reveal = (rows = "[data-lab-arrive]") => {
    const element = dialog.current
    if (!element || reducedMotion()) return
    const targets = element.querySelectorAll<HTMLElement>(rows)
    targets.forEach((row, order) => row.animate([
      { opacity: .35, clipPath: token("--reveal-clip-hidden") },
      { opacity: 1, clipPath: token("--reveal-clip-shown") },
    ], { duration: ms("--duration-enter"), delay: 120 + order * ms("--stagger-word") * 2, easing: token("--ease-out-expo"), fill: "backwards" }))
  }

  const open = useCallback((next: number, from: HTMLElement | null, wasPushed: boolean) => {
    const element = dialog.current
    if (!element) return
    if (element.open) {
      flushSync(() => setIndex(next))
      onIndex(next)
      return
    }
    closing.current = false
    origin.current = from ?? document.getElementById(`lab-${LAB_STUDIES[next].slug}`)?.querySelector<HTMLElement>(".pf-lab-frame") ?? null
    pushed.current = wasPushed
    flushSync(() => { setIndex(next); setEnlarged(false); setNotice(""); setPlaying(!reducedMotion()) })
    onIndex(next)
    element.showModal()
    title.current?.focus({ preventScroll: true })
    if (!reducedMotion()) void video.current?.play().catch(() => setPlaying(false))
    if (reducedMotion()) return
    // The scrim, not the dialog, wipes in, so the loop can travel over the page while it does.
    scrim.current?.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      { duration: ms("--duration-route"), easing: token("--ease-travel") })
    const target = stage.current
    if (from && target) {
      const keyframe = flight(from.getBoundingClientRect(), target.getBoundingClientRect())
      target.animate([{ ...keyframe, offset: 0 }, { transform: "none", clipPath: "inset(0 0 0 0)" }],
        { duration: ms("--duration-slow-ui"), easing: token("--ease-out-expo") })
    }
    reveal()
  }, [onIndex])

  const finish = useCallback(() => {
    const element = dialog.current
    if (!element?.open) return
    video.current?.pause()
    expected.current = true
    element.close()
    closing.current = false
    onIndex(null)
    // Back to the tile of the study that was showing, which may not be the one that opened the dialog.
    const tile = document.querySelector<HTMLElement>(`#lab-${CSS.escape(LAB_STUDIES[indexRef.current].slug)} a`) ?? origin.current?.closest("a")
    tile?.focus({ preventScroll: true })
  }, [onIndex])

  const dismiss = useCallback(() => {
    const element = dialog.current
    if (!element?.open || closing.current) return
    closing.current = true
    if (reducedMotion()) { finish(); return }
    const target = stage.current
    const tile = document.getElementById(`lab-${LAB_STUDIES[index].slug}`)?.querySelector<HTMLElement>(".pf-lab-frame")
    const box = tile?.getBoundingClientRect()
    const visible = box && box.bottom > 0 && box.top < innerHeight && !enlarged
    const duration = ms("--duration-normal-ui")
    if (visible && target && box) {
      target.animate([{ transform: "none", clipPath: "inset(0 0 0 0)" }, flight(box, target.getBoundingClientRect())],
        { duration, easing: token("--ease-in-expo"), fill: "forwards" })
    }
    element.querySelectorAll<HTMLElement>("[data-lab-arrive]").forEach(row => row.animate(
      [{ clipPath: token("--reveal-clip-shown") }, { clipPath: "inset(-4rem -4rem -4rem 100%)" }],
      { duration, easing: token("--ease-in-expo"), fill: "forwards" }))
    if (!visible) target?.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }],
      { duration: ms("--duration-route"), easing: token("--ease-travel"), fill: "forwards" })
    const wipe = scrim.current?.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }],
      { duration: ms("--duration-route"), delay: visible ? duration * .4 : 0, easing: token("--ease-travel"), fill: "forwards" })
    if (!wipe) { finish(); return }
    void wipe.finished.then(() => {
      element.getAnimations({ subtree: true }).forEach(animation => animation.cancel())
      finish()
    }, finish)
  }, [enlarged, finish, index])

  /** Leave through history when the dialog put an entry there, so Back never reopens it. */
  const requestClose = useCallback(() => {
    if (pushed.current) { pushed.current = false; history.back(); return }
    history.replaceState(history.state, "", `${location.pathname}${location.search}`)
    dismiss()
  }, [dismiss])

  useEffect(() => { ref.current = { open, dismiss } }, [ref, open, dismiss])

  const step = useCallback((delta: number) => {
    const next = (index + delta + LAB_STUDIES.length) % LAB_STUDIES.length
    history.replaceState(history.state, "", labHash(LAB_STUDIES[next].slug))
    flushSync(() => { setIndex(next); setNotice("") })
    onIndex(next)
    reveal(".pf-lab-notes [data-lab-arrive]")
  }, [index, onIndex])

  function toggleSize() {
    const target = stage.current
    const before = target?.getBoundingClientRect()
    flushSync(() => setEnlarged(value => !value))
    if (!target || !before || reducedMotion()) return
    const after = target.getBoundingClientRect()
    const scale = before.width / after.width
    target.animate([
      { transform: `translate(${before.left + before.width / 2 - (after.left + after.width / 2)}px, ${before.top + before.height / 2 - (after.top + after.height / 2)}px) scale(${scale})` },
      { transform: "none" },
    ], { duration: ms("--duration-slow-ui"), easing: token("--ease-out-expo") })
    if (enlarged) reveal(".pf-lab-notes [data-lab-arrive]")
  }

  function togglePlay() {
    const element = video.current
    if (!element) return
    if (element.paused) void element.play().then(() => setPlaying(true), () => setPlaying(false))
    else { element.pause(); setPlaying(false) }
  }

  async function copy() {
    const link = `${location.origin}${location.pathname}${labHash(study.slug)}`
    try {
      await navigator.clipboard.writeText(link)
      setNotice("Link copied")
    } catch {
      setNotice(link)
    }
  }

  // Keep the stage loop in step with the play state and the open study.
  useEffect(() => {
    const element = video.current
    if (!element || !dialog.current?.open) return
    if (playing) void element.play().catch(() => setPlaying(false))
    else element.pause()
  }, [playing, index])

  return <dialog ref={dialog} className="pf-lab-dialog" data-enlarged={enlarged || undefined}
    aria-labelledby="pf-lab-dialog-title" aria-describedby="pf-lab-dialog-line"
    onCancel={event => { event.preventDefault(); requestClose() }}
    onClose={() => {
      // The browser may close a dialog on its own (a second Escape); leave the same way we would.
      if (expected.current) { expected.current = false; return }
      dialog.current?.getAnimations({ subtree: true }).forEach(animation => animation.cancel())
      video.current?.pause()
      closing.current = false
      onIndex(null)
      if (studyFromHash(location.hash) < 0) return
      if (pushed.current) { pushed.current = false; history.back() }
      else history.replaceState(history.state, "", `${location.pathname}${location.search}`)
    }}
    onKeyDown={event => {
      if (event.target instanceof HTMLElement && event.target.closest("input, textarea")) return
      if (event.key === "ArrowRight") { event.preventDefault(); step(1) }
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1) }
    }}
    onClick={event => { if (event.target === event.currentTarget) requestClose() }}>
    <div className="pf-lab-scrim" ref={scrim} aria-hidden="true" />
    <div className="pf-lab-dialog-bar" data-lab-arrive>
      <p className="fn-label"><span>Lab / {study.principle}</span> <span className="pf-lab-count">{String(index + 1).padStart(2, "0")} of {String(LAB_STUDIES.length).padStart(2, "0")}</span></p>
      <div className="pf-lab-dialog-actions">
        <LabButton label="Previous" glyph="←" onClick={() => step(-1)} />
        <LabButton label="Next" glyph="→" onClick={() => step(1)} />
        <LabButton label={enlarged ? "Reduce" : "Enlarge"} glyph={enlarged ? "↙" : "↗"} pressed={enlarged} onClick={toggleSize} />
        <LabButton label="Close" glyph="×" onClick={requestClose} />
      </div>
    </div>
    <div className="pf-lab-stage" ref={stage}>
      <video key={study.slug} ref={video} src={media.full} poster={media.poster} width={media.width} height={media.height}
        muted loop playsInline preload="auto" autoPlay={playing} aria-label={`${study.name}, a ${Math.round(study.seconds)} second loop`}
        onPlay={() => setPlaying(true)} onPause={event => { if (event.currentTarget.isConnected && !closing.current) setPlaying(false) }} />
    </div>
    <div className="pf-lab-notes">
      <div data-lab-arrive>
        <p className="fn-label">{study.principle} · {PERSON.principles.find(item => item.label === study.principle)?.statement}</p>
        <h2 id="pf-lab-dialog-title" ref={title} tabIndex={-1}>{study.name}</h2>
        <p id="pf-lab-dialog-line" className="pf-lab-line">{study.line}</p>
      </div>
      <div data-lab-arrive>
        <p className="pf-lab-idea">{study.idea}</p>
        <div className="pf-lab-notes-actions">
          <LabButton label={playing ? "Pause" : "Play"} glyph={playing ? "Ⅱ" : "▶"} onClick={togglePlay} />
          <LabButton label="Copy link" glyph="⧉" onClick={copy} />
          <p className="fn-label pf-lab-meta">Interaction study · {LAB_YEAR}</p>
        </div>
        <p className="pf-lab-notice" role="status">{notice}</p>
      </div>
    </div>
  </dialog>
}

function LabButton({ label, glyph, onClick, pressed }: { label: string; glyph: string; onClick: () => void; pressed?: boolean }) {
  return <button type="button" className="pf-action" onClick={onClick} aria-pressed={pressed}>
    <span className="pf-action-face"><span className="pf-action-label">{label}</span><span className="pf-action-arrow" aria-hidden="true">{glyph}</span></span>
  </button>
}
