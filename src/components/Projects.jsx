import { Check, ExternalLink, Lock, KeyRound, SlidersHorizontal } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import DemoFrame from './DemoFrame'
import { featuredProjects } from '../data/projects'

export default function Projects() {
  return (
    <section id="work" className="container-wide py-24">
      <SectionHeading
        eyebrow="Featured Work"
        title="Things I've built in production"
        description="Real systems shipped at Mudraksh & McShaw — explore the live demos inline where security allows."
      />

      <div className="space-y-24">
        {featuredProjects.map((p, i) => (
          <article
            key={p.id}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
          >
            {/* Demo — alternate sides on large screens */}
            <Reveal y={32} className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <DemoFrame demo={p.demo} name={p.name} accent={p.accent} />
            </Reveal>

            {/* Details */}
            <Reveal delay={0.1} className={i % 2 === 1 ? 'lg:order-1' : ''}>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full bg-gradient-to-r ${p.accent} bg-clip-text font-mono text-xs font-semibold uppercase tracking-wider text-transparent`}
                >
                  {p.kind}
                </span>
                <span className="text-xs text-slate-600">{p.period}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {p.name}
              </h3>

              <p className="mt-3 leading-relaxed text-slate-400">{p.summary}</p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {p.highlights.map((h, j) => (
                  <li key={j} className="flex gap-2 text-sm text-slate-300">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {p.demo.sampleQuery && (
                <div className="mt-6 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm">
                  <span className="mb-2 inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                    <SlidersHorizontal size={15} />
                    Try this query
                  </span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs">
                    {Object.entries(p.demo.sampleQuery).map(([k, v]) => (
                      <span key={k} className="text-slate-400">
                        {k}: <span className="text-emerald-200">{v}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {p.demo.credentials && (
                <div className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                    <KeyRound size={15} />
                    Demo login
                  </span>
                  <span className="text-slate-300">
                    user&nbsp;
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-amber-200">
                      {p.demo.credentials.user}
                    </code>
                    &nbsp;·&nbsp;password&nbsp;
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-amber-200">
                      {p.demo.credentials.password}
                    </code>
                  </span>
                </div>
              )}

              {p.demo.url && (
                <a
                  href={p.demo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition-colors hover:text-cyan-400"
                >
                  {p.demo.type === 'link' && <Lock size={14} />}
                  {p.demo.label || 'Open live demo'}
                  <ExternalLink size={14} />
                </a>
              )}
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  )
}
