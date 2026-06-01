import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container-wide flex flex-col items-center justify-between gap-3 py-8 text-sm text-slate-500 sm:flex-row">
        <p>© {profile.name} · Built with React, Vite &amp; Tailwind</p>
        <a href="#top" className="transition-colors hover:text-white">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
