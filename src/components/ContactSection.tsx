import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { Language, portfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const { profile, contact, ui } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const buildMessageBody = () => {
    const sender = name.trim() || (lang === 'es' ? 'Contacto desde portafolio' : 'Portfolio inquiry');
    const topic = subject.trim() || (lang === 'es' ? 'Oportunidad / Proyecto' : 'Opportunity / Project');
    const body = message.trim() || (lang === 'es' ? 'Hola Sebastián, me gustaría conversar contigo.' : 'Hi Sebastián, I would like to connect.');
    return { sender, topic, body };
  };

  const handleSendEmail = () => {
    const { sender, topic, body } = buildMessageBody();
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
      `[${sender}] ${topic}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoHref;
  };

  const handleSendWhatsapp = () => {
    const { sender, topic, body } = buildMessageBody();
    const text = `Hola Sebastián, soy ${sender}. Asunto: ${topic}. ${body}`;
    window.open(`${profile.whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="bg-surface-950 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            06 // {contact.title[lang]}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {contact.ctaHeadline[lang]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {contact.ctaDescription[lang]}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-800 bg-surface-900/80 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-mono text-xs text-slate-400">Email</div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-white hover:text-cyan-300"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-surface-950 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">{ui.emailCopied[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{ui.copyEmail[lang]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-800 bg-surface-900/80 p-5 transition-colors hover:border-emerald-500/45"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <div className="font-mono text-xs text-slate-400">WhatsApp</div>
                <div className="text-sm font-semibold text-white">{profile.phoneDisplay}</div>
              </div>
            </a>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-surface-900/80 p-4 transition-colors hover:border-cyan-500/45"
              >
                <Linkedin className="h-5 w-5 text-cyan-400" />
                <div>
                  <div className="font-mono text-[11px] text-slate-400">LinkedIn</div>
                  <div className="text-xs font-semibold text-white">/in/sebastian-veloza</div>
                </div>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-surface-900/80 p-4 transition-colors hover:border-cyan-500/45"
              >
                <Github className="h-5 w-5 text-cyan-400" />
                <div>
                  <div className="font-mono text-[11px] text-slate-400">GitHub</div>
                  <div className="text-xs font-semibold text-white">/SebastianVeloza</div>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-surface-900/50 px-5 py-3.5 text-xs text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>{profile.location} · Remote / Global</span>
            </div>
          </div>

          {/* Direct Message Composer */}
          <div className="rounded-2xl border border-slate-800 bg-surface-900/80 p-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
                >
                  {ui.form.name[lang]}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={ui.form.namePlaceholder[lang]}
                  className="w-full rounded-lg border border-slate-700 bg-surface-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
                >
                  {ui.form.subject[lang]}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={ui.form.subjectPlaceholder[lang]}
                  className="w-full rounded-lg border border-slate-700 bg-surface-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-slate-300"
              >
                {ui.form.message[lang]}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={ui.form.messagePlaceholder[lang]}
                className="w-full rounded-lg border border-slate-700 bg-surface-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSendEmail}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
              >
                <Send className="h-4 w-4" />
                <span>{ui.sendViaEmail[lang]}</span>
              </button>

              <button
                type="button"
                onClick={handleSendWhatsapp}
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{ui.sendViaWhatsapp[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
