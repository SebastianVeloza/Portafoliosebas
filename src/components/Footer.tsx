import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { Language, portfolioData } from '../data/portfolioData';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const { profile, ui } = portfolioData;

  return (
    <footer className="border-t border-slate-800/80 bg-surface-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <div className="font-mono text-sm font-semibold text-slate-200">
            {profile.fullName}
          </div>
          <p className="mt-1 text-xs text-slate-400">{ui.footerNote[lang]}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-surface-900 text-slate-400 transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-surface-900 text-slate-400 transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-surface-900 text-slate-400 transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/35 bg-cyan-500/10 text-cyan-400 transition-colors hover:bg-cyan-500/20"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
