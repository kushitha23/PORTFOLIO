import React, { useState } from 'react';
import { Award, BadgeCheck, Sparkles } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PROFILE,
  RECOGNITION_AND_COMMUNITY,
} from '../data/portfolioData';

const CATEGORIES = ['All', 'Space & Research', 'Competition', 'Innovation'] as const;

export const AchievementsPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  const visible =
    filter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === filter);

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-14">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#ead8b5] uppercase">
              Milestones &amp; Recognition
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
              Every Milestone Has a Story.
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
              Selected opportunities, national buildathon rankings, technical awards,
              certifications, and ambassador recognitions reflecting curiosity and consistent
              execution.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter achievements by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0D131E] border border-white/10 shrink-0"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-white text-[#070B12]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Achievements Timeline */}
        <section aria-label="Key Achievements" className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-4 bottom-4 w-px bg-white/10"
          />

          <div className="space-y-6">
            {visible.map((item) => (
              <div key={item.id} className="relative md:pl-16">
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-full bg-[#0C111B] border border-white/15 items-center justify-center text-[#ead8b5]"
                >
                  <Award className="w-4 h-4" />
                </div>

                <article className="space-panel rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
                    <span>
                      {item.index} · {item.category}
                    </span>
                    {item.highlightMetric && (
                      <span className="text-[#9ad8aa] tabular-nums">{item.highlightMetric}</span>
                    )}
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs font-mono text-slate-400 mt-1">{item.issuer}</p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 max-w-3xl">
                    {item.description}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section aria-labelledby="certifications-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <BadgeCheck className="w-4 h-4 text-[#96caf5] shrink-0" />
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#96caf5] uppercase">
                Continuous Learning
              </p>
              <h2
                id="certifications-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5"
              >
                Certifications &amp; Workshops
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="space-panel space-panel-hover rounded-2xl p-6 flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#96caf5] tabular-nums">
                    {cert.index}
                  </span>
                  <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-slate-400">{cert.issuer}</p>
                </div>
                <p className="text-sm text-slate-300 pt-2 border-t border-white/8">{cert.focus}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Recognition & Community */}
        <section aria-labelledby="community-recognition-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-[#9ad8aa] shrink-0" />
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#9ad8aa] uppercase">
                Ambassador Roles
              </p>
              <h2
                id="community-recognition-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5"
              >
                Recognition &amp; Community
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {RECOGNITION_AND_COMMUNITY.map((role, idx) => (
              <div
                key={role}
                className="space-panel rounded-2xl p-5 flex items-start gap-3"
              >
                <span className="font-mono text-xs text-[#9ad8aa] mt-0.5 tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-sm font-medium text-white leading-snug">{role}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Statement */}
        <div className="pt-4 border-t border-white/10">
          <p className="font-display text-lg sm:text-xl text-slate-200 max-w-2xl">
            &ldquo;{PROFILE.achievementsClosing}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
};
