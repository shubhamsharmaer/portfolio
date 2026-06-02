import { GraduationCap, Trophy, MapPin } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { profile, education, achievements } from '../data/content'

export default function About() {
  return (
    <section id="about" className="container-wide py-24">
      <SectionHeading eyebrow="About" title="Engineer at the intersection of AI & fintech" />

      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <p className="text-lg leading-relaxed text-slate-300">{profile.blurb}</p>
          <p className="mt-4 leading-relaxed text-slate-400">
            Over the last couple of years I&apos;ve taken systems from prototype to production —
            turning a trade-reconciliation service into an MCP server LLMs can call directly,
            standing up 20+ Dockerized backends behind Nginx and Cloudflare, and building
            real-time charting platforms that quants and risk teams use every day.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            <MapPin size={16} className="text-brand-400" />
            {profile.location}
          </div>
        </Reveal>

        <div className="space-y-4 lg:col-span-2">
          <Reveal delay={0.1}>
            <div className="glass rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-brand-400">
                <GraduationCap size={20} />
                <h3 className="font-display font-semibold text-white">Education</h3>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.school}>
                    <p className="font-medium text-slate-200">{edu.degree}</p>
                    <p className="mt-1 text-sm text-slate-400">{edu.school}</p>
                    <p className="mt-1 text-xs text-slate-500">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="glass rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-cyan-400">
                <Trophy size={20} />
                <h3 className="font-display font-semibold text-white">Achievements</h3>
              </div>
              <ul className="space-y-3">
                {achievements.map((a, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-400">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
