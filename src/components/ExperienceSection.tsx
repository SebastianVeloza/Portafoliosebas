import { useState } from 'react';
import { Briefcase, Calendar, CheckCircle2, ChevronDown, ChevronUp, FolderKanban } from 'lucide-react';
import { Language, portfolioData } from '../data/portfolioData';

interface ExperienceSectionProps {
  lang: Language;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const { experience, ui } = portfolioData;
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    opitech: true,
    'ias-software': true,
    'control-online': true,
    'gestion-asesoria': true,
    'sistemas-computadores': false,
    mintic: false,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="border-b border-slate-800/80 bg-surface-900/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            03 // {experience.title[lang]}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {experience.subtitle[lang]}
          </h2>
        </div>

        <div className="relative mt-12 space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-slate-800 md:before:left-6">
          {experience.items.map((item) => {
            const isExpanded = expandedIds[item.id] ?? true;

            return (
              <article
                key={item.id}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute left-2.5 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-surface-950 md:left-[18px] ${
                    item.current
                      ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]'
                      : 'bg-cyan-500'
                  }`}
                />

                <div
                  className={`rounded-2xl border p-6 transition-colors ${
                    item.current
                      ? 'border-cyan-500/40 bg-surface-900/95'
                      : 'border-slate-800 bg-surface-900/70 hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-bold text-white">{item.company}</h3>
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {ui.presentLabel[lang]}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-cyan-400">
                        <Briefcase className="h-4 w-4 shrink-0" />
                        <span>{item.role[lang]}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-surface-950 px-3 py-1.5 font-mono text-xs text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {item.period[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-surface-950 text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
                        aria-expanded={isExpanded}
                        aria-label={`Toggle details for ${item.company}`}
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.summary[lang]}
                  </p>

                  {isExpanded && (
                    <div className="mt-5 space-y-5 border-t border-slate-800/80 pt-5">
                      <ul className="space-y-2.5">
                        {item.achievements[lang].map((achievement, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>

                      {item.projects && item.projects.length > 0 && (
                        <div className="rounded-xl border border-slate-800 bg-surface-950/75 p-4">
                          <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                            <FolderKanban className="h-3.5 w-3.5" />
                            {ui.keyProjectsLabel[lang]}
                          </h4>
                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {item.projects.map((proj) => (
                              <div
                                key={proj.name}
                                className="rounded-lg border border-slate-800/90 bg-surface-900/90 p-3"
                              >
                                <div className="text-xs font-bold text-white">{proj.name}</div>
                                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                  {proj.description[lang]}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-800 bg-surface-950 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
