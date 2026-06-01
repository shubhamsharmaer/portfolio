import { useRef, useState, useEffect } from 'react'
import { ExternalLink, Lock, Loader2, MonitorPlay } from 'lucide-react'

// Renders a project's live demo according to its `demo` config:
//   iframe + url  → lazy-loaded embedded live demo with browser chrome
//   iframe, no url → poster / "deploying soon" placeholder
//   link          → outbound button only (security-sensitive demos)
export default function DemoFrame({ demo, name, accent = 'from-brand-500 to-cyan-500' }) {
  const wrapRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [posterOk, setPosterOk] = useState(Boolean(demo.poster))

  // Lazy-mount the iframe only once the block scrolls near the viewport.
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const hasUrl = Boolean(demo.url)
  const isIframe = demo.type === 'iframe' && hasUrl

  return (
    <div
      ref={wrapRef}
      className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/40"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-ink-800/80 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
        <span className="h-3 w-3 rounded-full bg-green-400/80" />
        <div className="mx-auto flex max-w-[60%] items-center gap-1.5 truncate rounded-md bg-ink-900/80 px-3 py-1 font-mono text-[11px] text-slate-400">
          {demo.type === 'link' ? <Lock size={11} /> : null}
          <span className="truncate">
            {hasUrl ? prettyHost(demo.url) : `${slug(name)}.demo`}
          </span>
        </div>
        {hasUrl && (
          <a
            href={demo.url}
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 transition-colors hover:text-white"
            aria-label="Open in new tab"
          >
            <ExternalLink size={15} />
          </a>
        )}
      </div>

      {/* Body */}
      <div className="relative aspect-[16/10] w-full bg-ink-950 sm:aspect-[16/9]">
        {isIframe ? (
          <>
            {!loaded && <FrameLoader />}
            {inView && (
              <iframe
                title={`${name} live demo`}
                src={demo.url}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                className={`h-full w-full border-0 transition-opacity duration-500 ${
                  loaded ? 'opacity-100' : 'opacity-0'
                }`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            )}
          </>
        ) : (
          <Placeholder
            demo={demo}
            name={name}
            accent={accent}
            posterOk={posterOk}
            onPosterError={() => setPosterOk(false)}
          />
        )}
      </div>
    </div>
  )
}

function Placeholder({ demo, name, accent, posterOk, onPosterError }) {
  const isLinkType = demo.type === 'link'
  return (
    <div className="absolute inset-0">
      {posterOk && demo.poster ? (
        <img
          src={demo.poster}
          alt={`${name} preview`}
          onError={onPosterError}
          className="h-full w-full object-cover object-top opacity-80"
        />
      ) : (
        <div className={`h-full w-full bg-gradient-to-br ${accent} opacity-[0.12]`} />
      )}

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink-950/55 px-6 text-center backdrop-blur-[2px]">
        <div className="rounded-full border border-white/10 bg-white/5 p-3 text-white">
          {isLinkType ? <Lock size={22} /> : <MonitorPlay size={22} />}
        </div>
        {demo.url ? (
          <a
            href={demo.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-transform hover:-translate-y-0.5"
          >
            {demo.label || 'Open live demo'}
            <ExternalLink size={15} />
          </a>
        ) : (
          <p className="font-display text-sm font-semibold text-white">
            Live demo deploying soon
          </p>
        )}
        {demo.note && (
          <p className="max-w-sm text-xs leading-relaxed text-slate-400">{demo.note}</p>
        )}
      </div>
    </div>
  )
}

function FrameLoader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-500">
      <Loader2 className="animate-spin" size={26} />
      <span className="font-mono text-xs">loading live demo…</span>
    </div>
  )
}

function prettyHost(url) {
  try {
    return new URL(url).host
  } catch {
    return url
  }
}
function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}
