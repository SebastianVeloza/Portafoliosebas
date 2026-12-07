import { CloudCog, Database, Layout, Server, Sparkles } from 'lucide-react';
import { Language, portfolioData, SkillCategory } from '../data/portfolioData';

interface TechStackSectionProps {
  lang: Language;
}

const categoryIcons: Record<SkillCategory['id'], typeof Server> = {
  backend: Server,
  cloud: CloudCog,
  databases: Database,
  frontend: Layout,
};

export function TechStackSection({ lang }: TechStackSectionProps) {
  const { skills, ui } = portfolioData;

  return (
    <section id="stack" className="border-b border-slate-800/80 bg-surface-950 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            02 // {skills.title[lang]}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {skills.subtitle[lang]}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {skills.categories.map((category) => {
            const Icon = categoryIcons[category.id];
            return (
              <div
                key={category.id}
                className={`rounded-2xl border p-6 transition-colors ${
                  category.isCore
                    ? 'border-cyan-500/45 bg-gradient-to-b from-cyan-500/10 via-surface-900 to-surface-900'
                    : 'border-slate-800 bg-surface-900/75 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                        category.isCore
                          ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300'
                          : 'border-slate-700 bg-surface-850 text-slate-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{category.title[lang]}</h3>
                      <p className="text-xs text-slate-400">{category.subtitle[lang]}</p>
                    </div>
                  </div>

                  {category.isCore && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                      <Sparkles className="h-3 w-3" />
                      {ui.coreBadgeLabel[lang]}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                        category.isCore
                          ? 'border-cyan-500/25 bg-surface-950/80 text-cyan-100'
                          : 'border-slate-700/80 bg-surface-950/70 text-slate-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-800 bg-surface-900/60 px-5 py-4">
          <span className="mr-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            Engineering &amp; Agile:
          </span>
          {skills.methodologies.map((method) => (
            <span
              key={method}
              className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
