import React, { useState } from 'react';
import { Briefcase, ChevronDown, Compass, Users } from 'lucide-react';
import { CAMPUS_ROLES, EXPERIENCES, PROFILE } from '../data/portfolioData';

const CATEGORIES = ['All', 'Leadership', 'Engineering'] as const;

export const ExperiencePage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'zyro-care': true,
    'iit-indore': true,
  });

  const visibleExperiences =
    filter === 'All'
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) => exp.category === filter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getCategoryIcon = (category: string) => {
    if (category === 'Leadership') return Compass;
    return Briefcase;
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-14">
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#96caf5] uppercase">
              My Professional Journey
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
              Taking Ideas Forward. Leading With Purpose.
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
              My experiences across startup leadership, technical internships, and campus
              communities have strengthened my ability to turn ideas into coordinated action and
              meaningful impact.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience by category"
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

        {/* Vertical Mission Timeline */}
        <section aria-label="Professional Experience" className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-3 bottom-3 w-px bg-white/12"
          />

          <div className="space-y-6">
            {visibleExperiences.map((exp, idx) => {
              const Icon = getCategoryIcon(exp.category);
              const isExpanded = Boolean(expandedIds[exp.id]);
              return (
                <div key={exp.id} className="relative md:pl-16">
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-full bg-[#0C111B] border border-white/15 items-center justify-center text-[#96caf5]"
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <article className="space-panel rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                          <span>0{idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#9ad8aa]">{exp.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.locationOrContext}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.timelineLabel}</span>
                        </div>
                        <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                          {exp.organization}
                        </h2>
                        <p className="text-sm font-medium text-slate-300 mt-0.5">{exp.role}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-xs font-medium text-slate-200 transition-colors shrink-0 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Expand Details'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 max-w-3xl">
                      {exp.summary}
                    </p>

                    <div className="mt-3 text-xs font-mono text-slate-400">
                      {exp.focusAreas.join(' · ')}
                    </div>

                    {isExpanded && (
                      <div className="mt-5 pt-5 border-t border-white/8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#96caf5] uppercase">
                            Responsibilities
                          </h3>
                          <ul className="mt-3 space-y-2.5">
                            {exp.responsibilities.map((item, rIdx) => (
                              <li
                                key={rIdx}
                                className="text-xs sm:text-sm leading-relaxed text-slate-300 flex items-start gap-2.5"
                              >
                                <span className="font-mono text-[10px] text-[#96caf5] mt-1 shrink-0">
                                  0{rIdx + 1}
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#9ad8aa] uppercase">
                            Key Contributions
                          </h3>
                          <ul className="mt-3 space-y-2.5">
                            {exp.contributions.map((point, pIdx) => (
                              <li
                                key={pIdx}
                                className="text-xs sm:text-sm leading-relaxed text-slate-300 flex items-start gap-2.5"
                              >
                                <span className="font-mono text-[10px] text-[#9ad8aa] mt-1 shrink-0">
                                  +
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </article>
                </div>
              );
            })}
          </div>
        </section>

        {/* Leadership & Campus Engagement */}
        <section aria-labelledby="campus-roles-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <Users className="w-4 h-4 text-[#ead8b5] shrink-0" />
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#ead8b5] uppercase">
                Community &amp; Initiatives
              </p>
              <h2
                id="campus-roles-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5"
              >
                Leadership &amp; Campus Engagement
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAMPUS_ROLES.map((role, idx) => (
              <article
                key={role.id}
                className="space-panel space-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                    <span>0{idx + 1}</span>
                    <span className="text-[#ead8b5] tabular-nums">{role.period}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {role.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Closing Statement */}
        <div className="pt-4 border-t border-white/10">
          <p className="font-display text-lg sm:text-xl text-slate-200 max-w-2xl">
            &ldquo;{PROFILE.experienceClosing}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
};
