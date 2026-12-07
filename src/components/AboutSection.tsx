import { Activity, Cloud, Layers, Shield } from 'lucide-react';
import { Language, portfolioData } from '../data/portfolioData';

interface AboutSectionProps {
  lang: Language;
}

const pillarIcons = {
  architecture: Layers,
  cloud: Cloud,
  security: Shield,
  observability: Activity,
};

export function AboutSection({ lang }: AboutSectionProps) {
  const { about, ui } = portfolioData;

  return (
    <section id="about" className="border-b border-slate-800/80 bg-surface-900/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            01 // {about.title[lang]}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {about.subtitle[lang]}
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-slate-300 lg:col-span-7">
            {about.paragraphs[lang].map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="pt-4">
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                {ui.languagesLabel[lang]}
              </h3>
              <div className="flex flex-wrap gap-3">
                {about.languages.map((item) => (
                  <div
                    key={item.name.en}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-surface-900 px-3.5 py-2 text-sm"
                  >
                    <span className="font-semibold text-slate-100">{item.name[lang]}</span>
                    <span className="text-slate-500">·</span>
                    <span className="font-mono text-xs text-cyan-400">{item.level[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {about.pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <div
                  key={pillar.title.en}
                  className="flex gap-4 rounded-xl border border-slate-800 bg-surface-900/80 p-4 transition-colors hover:border-cyan-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{pillar.title[lang]}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {pillar.description[lang]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
