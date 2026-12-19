import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';
import { NAV_ITEMS } from './Navbar';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 mt-8 bg-[#05080F]/90 border-t border-white/10">
      {/* Subtle luminous cosmic horizon line */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#96caf5]/40 to-transparent"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand & Location */}
          <div className="md:col-span-4 space-y-3">
            <Link
              to="/"
              className="font-display text-2xl font-semibold tracking-[0.22em] text-white uppercase inline-block hover:text-[#96caf5] transition-colors"
            >
              {PROFILE.brand}
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              {PROFILE.tagline}
            </p>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#96caf5] shrink-0" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          {/* Navigation Directory */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#96caf5] uppercase mb-4">
              Navigation
            </p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-xs text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#9ad8aa] uppercase">
              Connect
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/10 border border-white/10 text-xs text-slate-200 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/10 border border-white/10 text-xs text-slate-200 hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#96caf5] shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/10 border border-white/10 text-xs text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#9ad8aa] shrink-0" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © 2026 {PROFILE.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 font-mono text-[10px] tracking-[0.14em] text-slate-300 hover:text-white uppercase transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};
