import { useState } from 'react';
import { Download, Globe, Menu, Terminal, X } from 'lucide-react';
import { Language, portfolioData } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile, navigation, ui } = portfolioData;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-surface-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-slate-100 transition-colors hover:text-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 transition-colors group-hover:border-cyan-400/60">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight">
            {profile.brandHandle}
            <span className="text-cyan-400">_</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
            >
              {item.label[lang]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-surface-900 px-3 py-1.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>{lang === 'es' ? 'ES → EN' : 'EN → ES'}</span>
          </button>

          <a
            href={profile.cvPdfUrl}
            download={profile.cvDownloadName}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-all hover:bg-cyan-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{ui.downloadCv[lang]}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-surface-900 px-2.5 py-1.5 font-mono text-xs text-slate-300"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>{lang.toUpperCase()}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-surface-900 text-slate-200"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-surface-900/95 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-surface-800 hover:text-cyan-400"
              >
                {item.label[lang]}
              </a>
            ))}
            <a
              href={profile.cvPdfUrl}
              download={profile.cvDownloadName}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <Download className="h-4 w-4" />
              <span>{ui.downloadCv[lang]}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
