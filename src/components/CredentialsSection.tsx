import { Award, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';
import { CertificationItem, Language, portfolioData } from '../data/portfolioData';

interface CredentialsSectionProps {
  lang: Language;
}

const levelStyles: Record<CertificationItem['level'], string> = {
  Expert: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
  Associate: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
  Fundamentals: 'border-slate-600 bg-slate-800/80 text-slate-200',
  Specialty: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
};

export function CredentialsSection({ lang }: CredentialsSectionProps) {
  const { educationAndCerts, ui } = portfolioData;

  return (
    <section id="credentials" className="border-b border-slate-800/80 bg-surface-900/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            05 // {educationAndCerts.title[lang]}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {educationAndCerts.subtitle[lang]}
          </h2>
        </div>

        {/* Education */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {educationAndCerts.education.map((edu) => (
            <div
              key={edu.id}
              className={`rounded-2xl border p-6 ${
                edu.type === 'masters'
                  ? 'border-cyan-500/45 bg-gradient-to-br from-cyan-500/10 via-surface-900 to-surface-900'
                  : 'border-slate-800 bg-surface-900/80'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="rounded-md border border-slate-700 bg-surface-950 px-2.5 py-1 font-mono text-xs text-slate-300">
                  {edu.period}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-white">{edu.degree[lang]}</h3>
              <p className="mt-1 text-sm font-semibold text-cyan-400">{edu.institution}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">{edu.focus[lang]}</p>
            </div>
          ))}
        </div>

        {/* Official Verifiable Certifications */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {educationAndCerts.certifications.map((cert) => (
            <div
              key={cert.id}
              className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                cert.level === 'Expert'
                  ? 'border-cyan-500/40 bg-surface-900/95 hover:border-cyan-400'
                  : 'border-slate-800 bg-surface-900/75 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-white">
                    <Award
                      className={`h-4 w-4 ${
                        cert.level === 'Expert' ? 'text-cyan-400' : 'text-blue-400'
                      }`}
                    />
                    {cert.code}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${levelStyles[cert.level]}`}
                  >
                    {cert.level}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-semibold leading-snug text-slate-100">
                  {cert.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs text-slate-400">
                  {cert.issuer} · {cert.date[lang]}
                </p>
              </div>

              {cert.credentialUrl && (
                <div className="mt-4 border-t border-slate-800 pt-3">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{ui.verifyCredential[lang]}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Complementary Training */}
        <div className="mt-10 rounded-2xl border border-slate-800 bg-surface-900/60 p-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            {ui.complementaryLabel[lang]}
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {educationAndCerts.complementary.map((item) => (
              <div
                key={item.title.en}
                className="rounded-lg border border-slate-800/80 bg-surface-950/60 px-3.5 py-3"
              >
                <div className="text-xs font-semibold text-slate-200">{item.title[lang]}</div>
                <div className="mt-1 font-mono text-[11px] text-slate-400">
                  {item.issuer}
                  {item.date ? ` · ${item.date[lang]}` : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
