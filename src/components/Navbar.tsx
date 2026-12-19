import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  Pause,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';

export const NAV_ITEMS: { to: string; label: string; end?: boolean }[] = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Research' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

interface NavbarProps {
  onOpenResume: () => void;
  onOpenQuickJump: () => void;
  isOrbitPaused: boolean;
  onToggleOrbit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  onOpenQuickJump,
  isOrbitPaused,
  onToggleOrbit,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProfileOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        {/* Brand Logo: KUSHITHA. */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#090D15]/88 border border-white/10 hover:border-white/25 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#96caf5]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#DCE8E0]"
          >
            <path
              d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          </svg>
          <span className="font-display text-sm font-semibold tracking-[0.2em] text-[#F1F5F9] uppercase">
            {PROFILE.brand}
          </span>
        </Link>

        {/* Floating Glass Navigation Bar (9 Pages) */}
        <nav
          aria-label="Global 9-Page Navigation"
          className="pointer-events-auto hidden xl:flex items-center gap-0.5 px-1.5 py-1.5 rounded-full bg-[#0D131E]/92 border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#96caf5] ${
                  isActive
                    ? 'bg-white/14 text-[#F8FAFC] border border-white/18'
                    : 'text-slate-400 hover:text-[#F1F5F9] border border-transparent'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Quick Search & Profile Menu */}
        <div
          ref={menuRef}
          className="pointer-events-auto relative flex items-center gap-2 shrink-0"
        >
          <button
            type="button"
            onClick={onOpenQuickJump}
            aria-label="Search portfolio pages, projects, and research"
            title="Quick Jump (Ctrl+K)"
            className="w-10 h-10 rounded-full bg-[#0D131E]/90 border border-white/10 hover:border-white/25 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#96caf5]"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            className="h-10 pl-2 pr-3 rounded-full bg-[#0D131E]/90 border border-white/10 hover:border-white/25 flex items-center gap-2 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#96caf5]"
          >
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#96caf5]/30 to-[#4b9b63]/30 border border-white/20 flex items-center justify-center font-display text-[11px] font-semibold text-[#F1F5F9]">
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline">Profile</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                profileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden w-10 h-10 rounded-full bg-[#0D131E]/90 border border-white/10 text-slate-200 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#96caf5]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          {profileOpen && (
            <div
              role="menu"
              className="absolute right-0 top-12 w-72 rounded-2xl bg-[#0D131E] border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-2 z-50"
            >
              <div className="px-3 py-2.5 border-b border-white/8">
                <p className="font-display text-sm font-semibold text-white">{PROFILE.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{PROFILE.title}</p>
              </div>
              <div className="py-1.5 space-y-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-white/8 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#96caf5]" />
                  <span>Download / View Resume</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-white/8 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-[#9ad8aa] shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </span>
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-white/8 transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-slate-300" />
                  <span>GitHub · @kushitha23</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-white/8 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#96caf5]" />
                  <span>LinkedIn Profile</span>
                </a>
                <button
                  type="button"
                  role="menuitem"
                  onClick={onToggleOrbit}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs text-slate-200 hover:bg-white/8 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    {isOrbitPaused ? (
                      <Play className="w-3.5 h-3.5 text-[#C6DDD0]" />
                    ) : (
                      <Pause className="w-3.5 h-3.5 text-[#C6DDD0]" />
                    )}
                    <span>{isOrbitPaused ? 'Resume Starfield' : 'Pause Starfield'}</span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {isOrbitPaused ? 'PAUSED' : 'ACTIVE'}
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/contact');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs text-[#96caf5] hover:bg-white/8 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Contact Me</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tablet / Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto xl:hidden mt-3 max-w-md ml-auto rounded-2xl bg-[#0D131E] border border-white/12 p-3 shadow-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-white/14 text-white border border-white/18'
                      : 'text-slate-300 hover:bg-white/6'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
