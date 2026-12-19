import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Printer, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  ACHIEVEMENTS,
  CAMPUS_ROLES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESEARCH_RECORDS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B101A] border border-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.85)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#96caf5] uppercase">
              Curriculum Vitae Briefing
            </p>
            <h2
              id="resume-modal-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white"
            >
              {PROFILE.name}
            </h2>
            <p className="text-sm text-slate-300 mt-0.5">{PROFILE.title}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400">
              <span>{PROFILE.email}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#96caf5]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {PROFILE.githubLabel}
              </a>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {PROFILE.linkedinLabel}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/6 hover:bg-white/12 border border-white/10 text-xs text-slate-200 cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? 'Copied' : 'Email'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F1F5F9] hover:bg-white text-[#070B12] text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume briefing"
              className="w-9 h-9 rounded-full bg-white/6 hover:bg-white/14 border border-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {/* Education */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#C6DDD0] uppercase">
              Education
            </h3>
            <div className="mt-3 space-y-2.5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl bg-[#0E1420] border border-white/8 p-3.5 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-display text-sm font-semibold text-white">
                      {edu.degree}
                    </span>
                    <p className="text-xs text-slate-400">
                      {edu.institution} · {edu.period}
                      {edu.highlight ? ` · ${edu.highlight}` : ''}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#9ad8aa] tabular-nums">
                    {edu.scoreValue}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#C6DDD0] uppercase">
              Experience &amp; Leadership
            </h3>
            <div className="mt-3 space-y-3">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl bg-[#0E1420] border border-white/8 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-white">
                      {exp.organization} — {exp.role}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {exp.locationOrContext}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{exp.summary}</p>
                </div>
              ))}
              <p className="text-xs text-slate-400 pt-1">
                <span className="font-semibold text-slate-200">Campus Roles:</span>{' '}
                {CAMPUS_ROLES.map((r) => `${r.title} (${r.period})`).join(' · ')}
              </p>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#C6DDD0] uppercase">
              Featured Projects
            </h3>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl bg-[#0E1420] border border-white/8 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-white">
                      {proj.name}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 shrink-0">
                      {proj.sector}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">{proj.tagline}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills, Achievements & Certifications */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#C6DDD0] uppercase">
              Skills, Achievements &amp; Certifications
            </h3>
            <div className="mt-3 rounded-xl bg-[#0E1420] border border-white/8 p-4 space-y-2.5 text-xs text-slate-300">
              {SKILL_GROUPS.map((grp) => (
                <p key={grp.id}>
                  <span className="font-semibold text-white">{grp.category}:</span>{' '}
                  {grp.skills.map((s) => s.name).join(', ')}
                </p>
              ))}
              <p className="pt-2 border-t border-white/8">
                <span className="font-semibold text-white">Achievements:</span>{' '}
                {ACHIEVEMENTS.map((a) =>
                  a.highlightMetric ? `${a.title} (${a.highlightMetric})` : a.title
                ).join(' · ')}
              </p>
              <p>
                <span className="font-semibold text-white">Certifications:</span>{' '}
                {CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <a
              href={`mailto:${PROFILE.email}?subject=Resume%20%26%20Opportunity%20Inquiry`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 hover:bg-white/14 border border-white/12 text-xs text-white"
            >
              <Mail className="w-3.5 h-3.5 text-[#96caf5]" />
              <span>Request Full PDF via Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface QuickJumpModalProps {
  open: boolean;
  onClose: () => void;
}

export const QuickJumpModal: React.FC<QuickJumpModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const items = useMemo(() => {
    const pages = [
      { label: 'Home', kind: 'Page', to: '/' },
      { label: 'About — Beyond the Code', kind: 'Page', to: '/about' },
      { label: 'Skills — Technical Arsenal', kind: 'Page', to: '/skills' },
      { label: 'Projects — Featured Creations', kind: 'Page', to: '/projects' },
      { label: 'Research — Innovation & Patents', kind: 'Page', to: '/research' },
      { label: 'Experience — Roles & Leadership', kind: 'Page', to: '/experience' },
      { label: 'Education — Academic Foundation', kind: 'Page', to: '/education' },
      { label: 'Achievements — Milestones & Certifications', kind: 'Page', to: '/achievements' },
      { label: 'Contact — Let’s Connect', kind: 'Page', to: '/contact' },
    ];
    const projects = PROJECTS.map((p) => ({
      label: `${p.name} — ${p.sector}`,
      kind: 'Project',
      to: `/projects/${p.id}`,
    }));
    const research = RESEARCH_RECORDS.map((r) => ({
      label: `${r.title} (${r.type})`,
      kind: 'Research',
      to: `/research/${r.id}`,
    }));
    const experiences = EXPERIENCES.map((e) => ({
      label: `${e.organization} — ${e.role}`,
      kind: 'Experience',
      to: '/experience',
    }));
    const campus = CAMPUS_ROLES.map((c) => ({
      label: `${c.title} (${c.period})`,
      kind: 'Campus Role',
      to: '/experience',
    }));
    const certs = CERTIFICATIONS.map((c) => ({
      label: `${c.title} — ${c.issuer}`,
      kind: 'Certification',
      to: '/achievements',
    }));
    const all = [...pages, ...projects, ...research, ...experiences, ...campus, ...certs];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.kind.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation search"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/75"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#0B101A] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to Education, CropGPT, EmotiFridge, IIT Indore..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono text-slate-400 hover:text-white px-1.5 py-0.5 rounded border border-white/10 cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-slate-400">
              No matching pages, projects, or roles found.
            </p>
          ) : (
            items.map((item, idx) => (
              <button
                key={`${item.kind}-${idx}`}
                type="button"
                onClick={() => {
                  navigate(item.to);
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/8 text-left transition-colors cursor-pointer"
              >
                <span className="text-xs sm:text-sm text-slate-200 truncate">
                  {item.label}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-400 shrink-0">
                  <span>{item.kind}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
