import { ExternalLink, FolderGit2 } from 'lucide-react'
import { Github } from './ui/BrandIcons'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { secondaryProjects } from '../data/projects'

export default function SecondaryProjects() {
  return (
    <section className="container-wide py-12">
      <SectionHeading
        eyebrow="More Projects"
        title="Side projects & experiments"
        description="Smaller builds where I explored new APIs and UI ideas."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {secondaryProjects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <div className="glass group flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-brand-500/30">
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-brand-400">
                  <FolderGit2 size={20} />
                </div>
                <div className="flex gap-1">
                  {p.links?.github && (
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.name} source`}
                      className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {p.links?.live && (
                    <a
                      href={p.links.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.name} live`}
                      className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                {p.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {s}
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
