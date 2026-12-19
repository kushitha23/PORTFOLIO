import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Radio,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactPageProps {
  onOpenResume: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setHasError(true);
      setStatusMessage('Please enter your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setHasError(true);
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    setHasError(false);
    const encodedSubject = encodeURIComponent(
      subject.trim() || `Collaboration Inquiry from ${name.trim()}`
    );
    const encodedBody = encodeURIComponent(
      `Sender: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
    setStatusMessage(`Message draft opened for ${PROFILE.email}.`);
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Communication Visual & Verified Links */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#96caf5] uppercase inline-flex items-center gap-2">
                <Radio className="w-3.5 h-3.5" />
                <span>Let&apos;s Connect</span>
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
                Great Things Begin With a Conversation.
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                I&apos;m always open to meaningful conversations around technology, AI, research,
                innovation, internships, collaborations, and exciting opportunities.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Whether you have an idea to discuss, a project to build, or an opportunity to
                explore, feel free to reach out.
              </p>
            </div>

            {/* Orbital Communication Array Graphic */}
            <div className="space-panel rounded-2xl p-5 flex items-center justify-between gap-4">
              <svg width="96" height="72" viewBox="0 0 96 72" fill="none" aria-hidden="true">
                <circle cx="48" cy="36" r="30" stroke="rgba(150,202,245,0.2)" />
                <circle cx="48" cy="36" r="19" stroke="rgba(154,216,170,0.28)" />
                <circle cx="48" cy="36" r="6" fill="#96caf5" />
                <path
                  d="M48 6 L48 16 M48 56 L48 66 M18 36 L28 36 M68 36 L78 36"
                  stroke="rgba(255,255,255,0.25)"
                />
              </svg>
              <div className="flex-1 min-w-0">
                <span className="block font-mono text-[10px] tracking-[0.14em] text-[#9ad8aa] uppercase">
                  Communication Hub
                </span>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Open for Internships &amp; Collaborations
                </p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#96caf5] shrink-0" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {/* Email */}
              <div className="space-panel rounded-2xl p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/6 border border-white/12 flex items-center justify-center text-[#96caf5] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                      Email
                    </span>
                    <span className="block text-sm font-medium text-white group-hover:text-[#96caf5] transition-colors truncate">
                      {PROFILE.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/6 hover:bg-white/12 border border-white/10 text-xs text-slate-200 cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn & GitHub */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="space-panel space-panel-hover rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Linkedin className="w-4 h-4 text-[#96caf5] shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-white">LinkedIn</span>
                      <span className="block text-[11px] text-slate-400 truncate">
                        kushitha-a-5b3505339
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="space-panel space-panel-hover rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Github className="w-4 h-4 text-slate-200 shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-white">GitHub</span>
                      <span className="block text-[11px] text-slate-400 truncate">kushitha23</span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </a>
              </div>

              {/* Resume Access */}
              <button
                type="button"
                onClick={onOpenResume}
                className="w-full space-panel space-panel-hover rounded-2xl p-4 flex items-center justify-between gap-3 cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-[#9ad8aa]" />
                  <div>
                    <span className="block text-xs font-semibold text-white">
                      Resume Briefing
                    </span>
                    <span className="block text-[11px] text-slate-400">
                      Open printable CV summary
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-slate-300">OPEN →</span>
              </button>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7 space-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-white">Send a Message</h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
              Complete the fields below to prepare a validated message directly in your mail app.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-page-name"
                    className="block font-mono text-[11px] tracking-wider text-slate-400 uppercase mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-page-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B12] border border-white/12 focus:border-[#96caf5]/60 focus:outline-none text-sm text-white placeholder:text-slate-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-page-email"
                    className="block font-mono text-[11px] tracking-wider text-slate-400 uppercase mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-page-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B12] border border-white/12 focus:border-[#96caf5]/60 focus:outline-none text-sm text-white placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-page-subject"
                  className="block font-mono text-[11px] tracking-wider text-slate-400 uppercase mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-page-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Research Collaboration / Project Idea"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B12] border border-white/12 focus:border-[#96caf5]/60 focus:outline-none text-sm text-white placeholder:text-slate-600"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-page-message"
                  className="block font-mono text-[11px] tracking-wider text-slate-400 uppercase mb-1.5"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-page-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about the opportunity, project, or collaboration..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B12] border border-white/12 focus:border-[#96caf5]/60 focus:outline-none text-sm text-white placeholder:text-slate-600 resize-y"
                />
              </div>

              {statusMessage && (
                <p
                  role="status"
                  className={`text-xs font-mono ${
                    hasError ? 'text-amber-300' : 'text-[#9ad8aa]'
                  }`}
                >
                  {statusMessage}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-slate-500">
                  Validated client-side before opening your mail application.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F1F5F9] hover:bg-white text-[#070B12] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="pt-4 border-t border-white/10">
          <p className="font-display text-lg sm:text-xl text-slate-200 max-w-2xl">
            &ldquo;{PROFILE.contactClosing}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
};
