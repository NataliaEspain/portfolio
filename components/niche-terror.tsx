"use client"

import { useEffect, useRef, useState } from "react"
import { Play, Pause } from "lucide-react"

/* ============================================================
   NICHE TERROR — ambientación de evento (Halloween, 31/10/2025)
   Fotos en public/images/niche-terror, clips en public/videos/niche-terror.
   Los clips salen de los videos del celular: recortados, sin audio y
   convertidos de HDR a SDR para que el color sea el mismo en todos lados.
   ============================================================ */

const IMG = "/images/niche-terror"
const VID = "/videos/niche-terror"

export type EventGallery = { title: string; eyebrow: string; slides: string[] }

const FLYER: EventGallery = {
  title: "Niche Terror",
  eyebrow: "// EVENT FLYER · 31.10",
  slides: [`${IMG}/flyer.webp`],
}

const NIGHT: { src: string; caption: string }[] = [
  { src: `${IMG}/booth.webp`, caption: "The booth: hanging chains, candles and red light" },
  { src: `${IMG}/syringes.webp`, caption: "Syringes and scribbled creatures on the bar" },
  { src: `${IMG}/makeup.webp`, caption: "The make-up station" },
]

const CLIPS: { name: string; title: string; detail: string }[] = [
  { name: "crime-scene", title: "Crime scene", detail: "Skinned faces, severed hands and a plaid shirt, sealed off with caution tape." },
  { name: "drawings", title: "The wall", detail: "Stretched webs, axes and a row of scribbled creatures along the bar." },
  { name: "tombstone", title: "The stage", detail: "Chains hung from the ceiling and a graveyard at the back." },
  { name: "bar-webs", title: "The bar", detail: "Orange and white webs pulled by hand over every side of the counter." },
]

const BUILD: { src: string; caption: string }[] = [
  { src: `${IMG}/setup.webp`, caption: "Set-up day, placing the drawings" },
  { src: `${IMG}/bar.webp`, caption: "The main bar, webbed and taped" },
]

// Clip mudo en loop: sólo corre mientras está en pantalla, se puede pausar con un
// click, y con "reducir movimiento" activado no arranca solo.
function BuildClip({ clip }: { clip: (typeof CLIPS)[number] }) {
  const ref = useRef<HTMLVideoElement>(null)
  const pausedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    pausedByUser.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!pausedByUser.current) video.play().catch(() => {})
      },
      { threshold: 0.35 }
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    pausedByUser.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <figure className="nt-clip">
      <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} clip: ${clip.title}`}>
        <video
          ref={ref}
          src={`${VID}/${clip.name}.mp4`}
          poster={`${IMG}/${clip.name}.webp`}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <span className="nt-toggle" aria-hidden="true">
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </span>
      </button>
      <figcaption><b>{clip.title}</b>{clip.detail}</figcaption>
    </figure>
  )
}

export default function NicheTerror({ onOpen }: { onOpen: (gallery: EventGallery, start?: number) => void }) {
  const night: EventGallery = {
    title: "Niche Terror",
    eyebrow: "// THE NIGHT",
    slides: NIGHT.map((p) => p.src),
  }
  const build: EventGallery = {
    title: "Niche Terror",
    eyebrow: "// THE BUILD",
    slides: BUILD.map((p) => p.src),
  }

  return (
    <section id="events" className="wrap nt">
      <div className="sec-head">
        <div className="l">
          <span className="eyebrow">// EVENT DESIGN · SET DECORATION</span>
          <h2 data-parx="0.05">NICHE <em>TERROR</em></h2>
        </div>
        <span className="idx reveal">[ HALLOWEEN / 31.10.2025 ]</span>
      </div>

      <div className="nt-intro">
        <button type="button" className="nt-flyer reveal from-s" onClick={() => onOpen(FLYER)} aria-label="Enlarge the event flyer">
          <img src={`${IMG}/flyer.webp`} width={1300} height={1938} loading="lazy"
            alt="Niche Terror flyer, in the style of a vintage horror movie poster" />
        </button>
        <div className="nt-text reveal">
          <h3>I turned a club into a horror film set</h3>
          <p>
            Niche Terror was the Halloween party Niche threw at The Lift. I was in charge of
            <b> all the decoration</b>: the ideas were mine, I built the whole thing myself, and
            <b> most of it was made by hand</b>.
          </p>
          <p>
            Every corner got its own scene: a body behind caution tape, a graveyard on stage, chains
            over the DJ booth, a bar swallowed by webs.
          </p>
          <dl className="nt-facts">
            <div><dt>My role</dt><dd>Concept, set design and build</dd></div>
            <div><dt>Made</dt><dd>Mostly by hand</dd></div>
            <div><dt>Venue</dt><dd>The Lift</dd></div>
          </dl>
        </div>
      </div>

      <div className="nt-night reveal">
        {NIGHT.map((p, i) => (
          <figure key={p.src}>
            <button type="button" onClick={() => onOpen(night, i)} aria-label={`Enlarge photo: ${p.caption}`}>
              <img src={p.src} alt={p.caption} loading="lazy" />
            </button>
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      <h3 className="sub-head reveal">
        The build
        <span className="sub-note">Before the doors opened.</span>
      </h3>
      <div className="nt-clips reveal">
        {CLIPS.map((c) => <BuildClip key={c.name} clip={c} />)}
      </div>
      <div className="nt-build reveal">
        {BUILD.map((p, i) => (
          <figure key={p.src}>
            <button type="button" onClick={() => onOpen(build, i)} aria-label={`Enlarge photo: ${p.caption}`}>
              <img src={p.src} alt={p.caption} loading="lazy" />
            </button>
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      <h3 className="sub-head reveal">
        See it live
        <span className="sub-note">KND&apos;s set, recorded that night inside the decoration.</span>
      </h3>
      <div className="td-view nt-video reveal">
        <iframe
          src="https://www.youtube.com/embed/Wdkhx8B2u9k?rel=0"
          title="KND @ NICHE Terror | 31/10/2025"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </section>
  )
}
