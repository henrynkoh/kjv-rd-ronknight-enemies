'use client'

import { verseCategories } from '@/data/verses'
import { GITHUB_URL } from '@/config'
import { useState, useEffect } from 'react'

const SIDEBAR_SECTIONS = [
  { id: 'hero', label: 'Home', icon: '🏠' },
  { id: 'about', label: 'About', icon: '📖' },
  { id: 'features', label: 'Features', icon: '✨' },
  ...verseCategories.map((c) => ({ id: c.id, label: c.title.split(' — ')[0], icon: '📜' })),
  { id: 'functions', label: 'How to Use', icon: '⚙️' },
  { id: 'footer', label: 'Source', icon: '📚' },
]

const FEATURES = [
  { title: 'KJV Only', desc: 'King James Version exclusively. No other sources.', icon: '📖', color: 'from-amber-500 to-orange-600' },
  { title: '흠정역 Korean', desc: 'Parallel 흠정역 한글성경전서 for bilingual study.', icon: '🌏', color: 'from-rose-500 to-pink-600' },
  { title: '8 Categories', desc: 'Organized by doctrine: Philippians, Romans, Corinthians, Timothy, Ephesians, Galatians, Colossians, Titus.', icon: '📂', color: 'from-cyan-500 to-blue-600' },
  { title: 'Search', desc: 'Filter by reference, KJV text, or Korean instantly.', icon: '🔍', color: 'from-emerald-500 to-teal-600' },
  { title: 'No Redundancy', desc: 'Each verse appears once. Complete without repetition.', icon: '✓', color: 'from-violet-500 to-purple-600' },
  { title: 'Responsive', desc: 'Works on desktop, tablet, and mobile.', icon: '📱', color: 'from-indigo-500 to-violet-600' },
]

export default function Home() {
  const [search, setSearch] = useState('')
  const [activeSection, setActiveSection] = useState('hero')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.2, rootMargin: '-80px 0px -40% 0px' }
    )
    SIDEBAR_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileNavOpen(false)
  }

  const filteredCategories = verseCategories
    .map((cat) => ({
      ...cat,
      verses: cat.verses.filter(
        (v) =>
          v.kjv.toLowerCase().includes(search.toLowerCase()) ||
          v.kor.includes(search) ||
          v.ref.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((cat) => cat.verses.length > 0)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Left Sidebar - Fixed, Scrollable */}
      <aside className="hidden lg:flex fixed left-0 top-0 z-40 h-screen w-56 flex-shrink-0 flex-col border-r border-slate-700/50 bg-slate-900/95 backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-slate-700/50 p-4">
          <span className="text-lg font-bold bg-gradient-to-r from-amber-400 via-rose-400 to-cyan-400 bg-clip-text text-transparent">
            Enemies of Cross
          </span>
        </div>
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 scrollbar-thin">
          <ul className="space-y-0.5">
            {SIDEBAR_SECTIONS.map(({ id, label, icon }) => (
              <li key={id}>
                <button
                  onClick={() => scrollToSection(id)}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition-all duration-200 ${
                    activeSection === id
                      ? 'bg-gradient-to-r from-amber-500/25 to-rose-500/25 text-amber-400 border-l-2 border-amber-400'
                      : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                  }`}
                >
                  <span className="text-base">{icon}</span>
                  <span className="truncate">{label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Mobile nav overlay + drawer */}
      {mobileNavOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed left-0 top-0 z-50 h-full w-64 lg:hidden flex flex-col border-r border-slate-700/50 bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-700/50 p-4">
              <span className="font-bold bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">Menu</span>
              <button onClick={() => setMobileNavOpen(false)} className="text-slate-400 hover:text-white text-xl">×</button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4 px-3">
              <ul className="space-y-0.5">
                {SIDEBAR_SECTIONS.map(({ id, label, icon }) => (
                  <li key={id}>
                    <button
                      onClick={() => scrollToSection(id)}
                      className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                        activeSection === id ? 'bg-amber-500/20 text-amber-400' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                      }`}
                    >
                      <span>{icon}</span>
                      <span>{label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </>
      )}

      {/* Mobile menu button */}
      <button
        onClick={() => setMobileNavOpen(true)}
        className="fixed left-4 top-4 z-50 lg:hidden rounded-xl bg-slate-800/90 px-4 py-2.5 backdrop-blur border border-slate-600/50 text-sm font-medium flex items-center gap-2"
      >
        <span>☰</span> Menu
      </button>

      {/* Main Content */}
      <main className="flex-1 min-h-screen pl-0 lg:pl-56">
        {/* Hero */}
        <section
          id="hero"
          className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops)] from-amber-500/15 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops)] from-rose-500/10 via-transparent to-transparent" />
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-400 via-rose-400 to-cyan-400 bg-clip-text text-transparent">
              Enemies of the Cross
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-2">
              Philippians 3 Study — KJV & 흠정역
            </p>
            <p className="text-slate-500 mb-10">
              Every verse. Categorized. Searchable. No redundancy.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => scrollToSection('philippians-3')}
                className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-4 font-semibold text-white shadow-lg shadow-amber-500/25 transition hover:shadow-amber-500/40 hover:scale-105"
              >
                View Verses
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className="rounded-xl border border-slate-600 bg-slate-800/50 px-8 py-4 font-semibold text-slate-200 backdrop-blur transition hover:bg-slate-700/50"
              >
                See Features
              </button>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 px-6 bg-slate-900/30 border-y border-slate-700/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
              About This Study
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-4">
              Philippians 3:18 warns that many &ldquo;walk... as the enemies of the cross of Christ.&rdquo; This app collects every verse from that study—from the Apostle Paul&apos;s doctrine—in one place.
            </p>
            <p className="text-slate-400">
              KJV only. 흠정역 한글성경전서 (Korean Revised Version) for parallel study. Organized by theme, searchable, and built for personal study, small groups, or ministry prep.
            </p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Features & Functions
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((f, i) => (
                <div
                  key={i}
                  className="group rounded-2xl border border-slate-700/50 bg-slate-800/30 p-6 backdrop-blur transition hover:border-amber-500/30 hover:bg-slate-800/50 hover:shadow-xl hover:shadow-amber-500/5"
                >
                  <div className={`mb-4 inline-flex rounded-xl bg-gradient-to-r ${f.color} p-3 text-2xl`}>
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-slate-400">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Search bar - sticky before verses */}
        <div className="sticky top-0 z-30 border-b border-slate-700/50 bg-slate-900/95 backdrop-blur-xl px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <input
              type="text"
              placeholder="Search verses (KJV, Korean, reference)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-600 bg-slate-800/50 px-5 py-3 text-slate-100 placeholder-slate-500 focus:border-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory(null)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  activeCategory === null
                    ? 'bg-amber-500/25 text-amber-400 ring-1 ring-amber-500/50'
                    : 'bg-slate-700/50 text-slate-400 hover:bg-slate-600/50'
                }`}
              >
                All
              </button>
              {verseCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    activeCategory === cat.id
                      ? 'bg-amber-500/25 text-amber-400 ring-1 ring-amber-500/50'
                      : 'bg-slate-700/50 text-slate-400 hover:bg-slate-600/50'
                  }`}
                >
                  {cat.title.split(' — ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Verse Tables by Category */}
        <div className="py-12 px-6">
          <div className="max-w-6xl mx-auto space-y-16">
            {filteredCategories
              .filter((cat) => !activeCategory || cat.id === activeCategory)
              .map((category) => (
                <section
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-28"
                >
                  <div className="mb-4">
                    <h2 className="text-2xl font-semibold text-amber-400">
                      {category.title}
                    </h2>
                    <p className="mt-1 text-slate-400">{category.description}</p>
                  </div>
                  <div className="overflow-x-auto rounded-2xl border border-slate-700/50 bg-slate-800/20 shadow-xl">
                    <table className="w-full min-w-[640px]">
                      <thead>
                        <tr className="border-b border-slate-700/50 bg-slate-800/50">
                          <th className="w-28 px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Reference
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-amber-400/90">
                            KJV
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-rose-400/90">
                            흠정역
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.verses.map((verse) => (
                          <tr
                            key={verse.ref}
                            className="border-b border-slate-700/30 last:border-0 hover:bg-slate-700/10 transition"
                          >
                            <td className="whitespace-nowrap px-5 py-4 font-semibold text-cyan-400">
                              {verse.ref}
                            </td>
                            <td className="px-5 py-4 text-sm leading-relaxed text-slate-200">
                              &ldquo;{verse.kjv}&rdquo;
                            </td>
                            <td className="px-5 py-4 text-sm leading-relaxed text-slate-300">
                              {verse.kor}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            {filteredCategories.length === 0 && (
              <div className="py-20 text-center text-slate-500 text-lg">
                No verses match your search.
              </div>
            )}
          </div>
        </div>

        {/* Functions / How to Use */}
        <section id="functions" className="py-20 px-6 bg-slate-900/30 border-t border-slate-700/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              How to Use
            </h2>
            <ul className="space-y-4 text-lg text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-amber-400 mt-1">1.</span>
                <span><strong>Search</strong> — Type a reference (e.g., Philippians 3), KJV word, or Korean in the search bar.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-400 mt-1">2.</span>
                <span><strong>Filter</strong> — Click category pills to show only that group of verses.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-400 mt-1">3.</span>
                <span><strong>Navigate</strong> — Use the left sidebar (desktop) to jump to any section.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-400 mt-1">4.</span>
                <span><strong>Study</strong> — Read KJV and 흠정역 side by side in the tables.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Footer */}
        <footer id="footer" className="py-12 px-6 border-t border-slate-700/50">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-slate-400">
              Source: KJV Bible only. Korean from 흠정역 한글성경전서 (Korean Revised Version).
            </p>
            <p className="mt-2 text-slate-500 text-sm">
              Philippians 3 study — Enemies of the Cross of Christ.
            </p>
          </div>
        </footer>
      </main>

      {/* Bottom Right - GitHub Link (Fixed) */}
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl bg-slate-800/95 px-5 py-3.5 shadow-xl backdrop-blur-xl border border-slate-600/50 hover:border-amber-500/50 hover:bg-slate-700/95 hover:scale-105 transition-all duration-300 group"
      >
        <svg className="h-6 w-6 text-white group-hover:text-amber-400 transition" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
        <span className="font-semibold text-white group-hover:text-amber-400 transition">GitHub</span>
      </a>
    </div>
  )
}
