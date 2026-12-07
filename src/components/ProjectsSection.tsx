import { AlertCircle, Cpu, TrendingUp } from 'lucide-react';
import { Language, portfolioData } from '../data/portfolioData';

interface ProjectsSectionProps {
  lang: Language;
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const { projects, ui } = portfolioData;

  return (
    <section id="projects" className="border-b border-slate-800/80 bg-surface-950 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            04 // {projects.title[lang]}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {projects.subtitle[lang]}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.items.map((project, index) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-surface-900/80 p-6 transition-all hover:border-cyan-500/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-400">
                    CASE 0{index + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                    <TrendingUp className="h-3 w-3" />
                    {project.impactMetric[lang]}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug text-white">
                  {project.title[lang]}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {project.clientOrCompany}
                </p>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-slate-800/90 bg-surface-950/70 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{ui.problemLabel[lang]}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {project.problem[lang]}
                    </p>
                  </div>

                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                      <Cpu className="h-3.5 w-3.5" />
                      <span>{ui.solutionLabel[lang]}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {project.architectureSolution[lang]}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5">
                  {project.highlights[lang].map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-700/80 bg-surface-950 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
