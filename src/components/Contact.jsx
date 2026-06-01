import { Mail, Code2, ArrowUpRight } from 'lucide-react'
import { Github, Linkedin } from './ui/BrandIcons'
import Reveal from './ui/Reveal'
import { profile } from '../data/content'

export default function Contact() {
  const channels = [
    { Icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { Icon: Linkedin, label: 'LinkedIn', value: '/shubhamsharmaer', href: profile.socials.linkedin },
    { Icon: Github, label: 'GitHub', value: '/shubhamsharmaer', href: profile.socials.github },
    { Icon: Code2, label: 'LeetCode', value: '/shubhamsharmaer', href: profile.socials.leetcode },
  ]

  return (
    <section id="contact" className="container-wide py-24">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-600/30 blur-[100px]" />

          <p className="relative font-mono text-xs uppercase tracking-[0.25em] text-brand-400">
            Get in touch
          </p>
          <h2 className="relative mx-auto mt-4 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s build something <span className="text-gradient">great</span> together
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-slate-400">
            I&apos;m open to engineering roles and interesting problems in AI tooling and
            fintech. The fastest way to reach me is email.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-transform hover:-translate-y-0.5"
          >
            Say hello
            <ArrowUpRight size={18} />
          </a>

          <div className="relative mx-auto mt-12 grid max-w-2xl gap-3 sm:grid-cols-2">
            {channels.map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left transition-colors hover:border-brand-500/30 hover:bg-white/10"
              >
                <span className="rounded-lg bg-white/5 p-2 text-brand-400">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-slate-500">{label}</span>
                  <span className="block truncate text-sm text-slate-200">{value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
