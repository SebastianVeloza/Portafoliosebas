import {
  ArrowRight,
  Award,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { Language, portfolioData } from '../data/portfolioData';

interface HeroProps {
  lang: Language;
}

export function Hero({ lang }: HeroProps) {
  const { profile, metrics, educationAndCerts, ui } = portfolioData;
  const featuredCerts = educationAndCerts.certifications.filter((c) => c.featured);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800/80 bg-surface-950 bg-grid-pattern bg-grid-40"
    >
      {/* Subtle engineering ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Main Positioning */}
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>{profile.availabilityBadge[lang]}</span>
            </div>

            <p className="font-mono text-sm font-medium text-cyan-400">
              {profile.role[lang]}
            </p>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              {profile.fullName}
            </h1>

            <p className="mt-4 text-lg font-semibold text-slate-200 sm:text-xl">
              {profile.headline[lang]}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
              {profile.valueProposition[lang]}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={profile.cvPdfUrl}
                download={profile.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-400"
              >
                <Download className="h-4 w-4" />
                <span>{ui.downloadCv[lang]}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-surface-900 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-500/60 hover:text-cyan-300"
              >
                <span>{ui.contactMe[lang]}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-surface-900 text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-surface-900 text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-surface-900 text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-surface-900 text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Azure Official Certification Badges */}
            <div className="mt-8">
              <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                <span>Microsoft Certified · Verify Credentials</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {featuredCerts.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-all ${
                      cert.level === 'Expert'
                        ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200 hover:border-cyan-400 hover:bg-cyan-500/15'
                        : 'border-slate-700/80 bg-surface-900/90 text-slate-200 hover:border-blue-400/60'
                    }`}
                  >
                    <Award
                      className={`h-3.5 w-3.5 ${
                        cert.level === 'Expert' ? 'text-cyan-400' : 'text-blue-400'
                      }`}
                    />
                    <span className="font-mono font-bold">{cert.code}</span>
                    <span className="text-slate-400">·</span>
                    <span className="font-medium">
                      {cert.level === 'Expert' ? 'Azure Expert' : 'Azure Associate'}
                    </span>
                    <ExternalLink className="h-3 w-3 opacity-60 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Engineer Profile Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-800 bg-surface-900/90 p-5 shadow-2xl">
              <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-xl border border-cyan-500/30 bg-surface-850 sm:w-56">
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-4 font-mono text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>location</span>
                  <span className="inline-flex items-center gap-1 text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {profile.location}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>core.stack</span>
                  <span className="text-cyan-300">.NET / Azure / AKS</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>iac.ops</span>
                  <span className="text-emerald-300">Terraform · CI/CD</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>education</span>
                  <span className="text-slate-200">M.Sc. DevOps (UNIR)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact KPI Bar */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-xl border border-slate-800/90 bg-surface-900/75 p-5 transition-colors hover:border-cyan-500/40"
            >
              <div className="font-mono text-2xl font-bold text-cyan-400 sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-100">
                {metric.label[lang]}
              </div>
              <div className="mt-1 text-xs text-slate-400">{metric.context[lang]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
