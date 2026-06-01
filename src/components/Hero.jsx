import { motion } from 'framer-motion'
import { ArrowDown, Code2, Mail } from 'lucide-react'
import { Github, Linkedin } from './ui/BrandIcons'
import { profile, stats } from '../data/content'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative grid-bg flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Animated gradient blobs */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-brand-600/25 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-cyan-500/20 blur-[120px]"
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="container-wide relative"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs text-slate-300"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Available for new opportunities
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-4 font-display text-2xl font-semibold text-gradient sm:text-3xl"
        >
          {profile.role}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
        >
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-transform hover:-translate-y-0.5"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Get in touch
          </a>

          <div className="ml-1 flex items-center gap-1">
            {[
              { href: profile.socials.github, Icon: Github, label: 'GitHub' },
              { href: profile.socials.linkedin, Icon: Linkedin, label: 'LinkedIn' },
              { href: profile.socials.leetcode, Icon: Code2, label: 'LeetCode' },
              { href: `mailto:${profile.email}`, Icon: Mail, label: 'Email' },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="rounded-full p-2.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={item}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl font-bold text-white">{s.value}</div>
              <div className="mt-1 text-xs leading-snug text-slate-400">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-white"
      >
        <ArrowDown className="animate-bounce" size={22} />
      </a>
    </section>
  )
}
