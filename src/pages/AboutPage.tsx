import React from 'react';
import { ArrowUpRight, FileText, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';

interface AboutPageProps {
  onOpenResume: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenResume }) => {
  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-12">
        {/* Top Editorial Introduction + Quick Facts */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#96caf5] uppercase">
                Get to Know Me
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance leading-[1.06]">
                {PROFILE.aboutHeadline}
              </h1>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
              {PROFILE.aboutNarrative.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F1F5F9] hover:bg-white text-[#070B12] text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E1420]/90 hover:bg-[#161F30] border border-white/15 text-xs font-semibold tracking-[0.08em] uppercase text-white transition-colors"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4 text-[#96caf5]" />
              </Link>
            </div>
          </div>

          {/* Right Split: Quick Facts Table Card */}
          <div className="lg:col-span-5 space-panel rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#9ad8aa] uppercase">
                  Quick Facts
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                  {PROFILE.name}
                </h2>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#96caf5]/25 to-[#4b9b63]/25 border border-white/15 flex items-center justify-center font-display text-xl font-semibold text-white shrink-0">
                {PROFILE.monogram}
              </div>
            </div>

            <dl className="divide-y divide-white/8">
              {PROFILE.quickFacts.map((fact) => (
                <div
                  key={fact.attribute}
                  className="py-3 flex items-baseline justify-between gap-4 text-xs sm:text-sm"
                >
                  <dt className="font-mono text-[11px] tracking-wider text-slate-400 uppercase shrink-0">
                    {fact.attribute}
                  </dt>
                  <dd className="text-slate-100 font-medium text-right">{fact.details}</dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#96caf5] shrink-0" />
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </section>

        {/* What Drives Me (01 - 04) */}
        <section className="space-y-6">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#9ad8aa] uppercase">
              Focus Areas
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
              What Drives Me
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROFILE.whatDrivesMe.map((item) => (
              <article key={item.index} className="space-panel rounded-2xl p-6 flex flex-col">
                <span className="font-mono text-xs text-[#96caf5]">{item.index}.</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Beyond Technology + Closing Statement */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 space-panel rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#ead8b5]">
              <Sparkles className="w-4 h-4" />
              <h2 className="font-display text-xl font-semibold text-white">
                Beyond Technology
              </h2>
            </div>
            {PROFILE.beyondTechnology.map((para, i) => (
              <p key={i} className="text-sm sm:text-base leading-relaxed text-slate-300">
                {para}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 space-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-center items-start">
            <svg
              width="72"
              height="72"
              viewBox="0 0 80 80"
              fill="none"
              aria-hidden="true"
              className="mb-4 text-[#96caf5]/70"
            >
              <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="0.7" />
              <circle cx="40" cy="40" r="22" stroke="currentColor" strokeWidth="0.7" />
              <circle cx="40" cy="40" r="10" stroke="currentColor" strokeWidth="0.8" />
              <path
                d="M40 6 L46 34 L74 40 L46 46 L40 74 L34 46 L6 40 L34 34 Z"
                stroke="currentColor"
                strokeWidth="0.7"
              />
            </svg>
            <p className="font-display text-xl sm:text-2xl italic leading-snug text-white text-balance">
              {PROFILE.aboutClosing}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
