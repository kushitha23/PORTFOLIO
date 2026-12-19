import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Pause,
  Play,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';

interface HomePageProps {
  isOrbitPaused: boolean;
  onToggleOrbit: () => void;
  featuredIndex?: number;
  onChangeFeaturedIndex?: React.Dispatch<React.SetStateAction<number>>;
  primaryTagRef?: React.RefObject<HTMLButtonElement | null>;
  secondaryTagRef?: React.RefObject<HTMLButtonElement | null>;
  onOpenResume: () => void;
}

const HOME_SHORTCUTS = [
  { label: 'Projects', to: '/projects' },
  { label: 'Research', to: '/research' },
  { label: 'Experience', to: '/experience' },
  { label: 'Achievements', to: '/achievements' },
] as const;

export const HomePage: React.FC<HomePageProps> = ({
  isOrbitPaused,
  onToggleOrbit,
  onOpenResume,
}) => {
  return (
    <section
      aria-label="Home — Kushitha Aragonda"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-18 pb-4 sm:pb-5"
    >
      {/* Subtle left contrast scrim keeping text crisp and the Sun & solar system luminous */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#03050A]/86 via-[#03050A]/38 to-transparent"
      />

      {/* Main Cinematic Hero Split */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-14 flex-1 flex items-center py-4 sm:py-6">
        {/* Left Vertical Orbital Indicator & Starfield Toggle */}
        <div className="hidden xl:flex flex-col items-center gap-4 mr-8 self-center">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/25 to-white/10" />
          <div className="w-4 h-4 rounded-full border border-white/25 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#96caf5]" />
          </div>
          <div className="w-px h-16 bg-gradient-to-b from-white/10 via-white/20 to-transparent" />
          <button
            type="button"
            onClick={onToggleOrbit}
            aria-label={isOrbitPaused ? 'Resume orbital animation' : 'Pause orbital animation'}
            title={isOrbitPaused ? 'Resume orbital animation' : 'Pause orbital animation'}
            className="w-9 h-9 rounded-full bg-[#0D131E]/90 border border-white/15 hover:border-white/35 text-slate-200 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#96caf5]"
          >
            {isOrbitPaused ? (
              <Play className="w-3.5 h-3.5 ml-0.5" />
            ) : (
              <Pause className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Left Hero Identity Block */}
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#9ad8aa] uppercase mb-3.5">
            {PROFILE.heroIntroBadge}
          </p>

          <h1 className="font-display font-semibold tracking-tight leading-[1.03] text-[clamp(2.35rem,4.6vw,3.95rem)] text-[#F8FAFC] text-balance">
            {PROFILE.heroHeadline}
          </h1>

          <p className="mt-2.5 font-display text-lg sm:text-xl font-medium text-[#C6DDD0]">
            {PROFILE.heroSubheadline}
          </p>

          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300 max-w-lg">
            {PROFILE.heroDescription}
          </p>

          {/* Clean unboxed professional identity metadata */}
          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400">
            {PROFILE.identities.map((role, idx) => (
              <React.Fragment key={role}>
                <span className="text-slate-300">{role}</span>
                {idx < PROFILE.identities.length - 1 && (
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to="/about"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#F1F5F9] hover:bg-white text-[#070B12] text-xs font-semibold tracking-[0.08em] uppercase transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#96caf5]"
            >
              <span>Explore My Universe</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#0E1420]/90 hover:bg-[#161F30] border border-white/15 hover:border-white/30 text-[#E6EBF2] text-xs font-semibold tracking-[0.08em] uppercase transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#96caf5]"
            >
              <Download className="w-3.5 h-3.5 text-[#96caf5]" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Verified Social Links */}
          <div className="mt-5 flex items-center gap-5 text-xs text-slate-300">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4 text-slate-400" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#96caf5]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#9ad8aa]" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>

      {/* Compact Single-Row Action Buttons + Scroll to Explore */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-14 space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {HOME_SHORTCUTS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="space-panel space-panel-hover rounded-xl px-4 py-2.5 flex items-center justify-between gap-2 group"
            >
              <span className="font-mono text-xs tracking-[0.14em] uppercase text-slate-100 group-hover:text-[#96caf5] transition-colors whitespace-nowrap">
                {item.label}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors shrink-0" />
            </Link>
          ))}
        </div>

        {/* Bottom centered SCROLL TO EXPLORE cue */}
        <div className="flex justify-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-slate-400 hover:text-white uppercase transition-colors"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </section>
  );
};
