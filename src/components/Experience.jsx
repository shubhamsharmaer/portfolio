import { Briefcase } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="container-wide py-24">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've shipped"
        description="Building and deploying production systems at a fintech & algo-trading firm."
      />

      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-500/60 via-white/10 to-transparent md:left-2" />

        <div className="space-y-12">
          {experience.map((job, i) => (
            <Reveal key={i} delay={i * 0.1} className="relative pl-10 md:pl-12">
              <span
                className={`absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                  job.current
                    ? 'border-brand-400 bg-brand-500'
                    : 'border-slate-600 bg-ink-800'
                }`}
              >
                {job.current && (
                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-brand-500/50" />
                )}
              </span>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-white">
                  {job.role}
                </h3>
                <span className="font-mono text-xs text-slate-500">{job.period}</span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-brand-400">
                  <Briefcase size={14} />
                  {job.company}
                </span>
                <span className="text-slate-600">•</span>
                <span>{job.type}</span>
                <span className="text-slate-600">•</span>
                <span>{job.location}</span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {job.points.map((p, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400/70" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
