import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <section className="container-wide py-12">
      <SectionHeading eyebrow="Toolkit" title="Skills & technologies" />

      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.08}>
            <div className="glass h-full rounded-2xl p-6 transition-colors hover:border-brand-500/30">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-brand-400">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
