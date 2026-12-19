import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import { ACADEMIC_INTERESTS, EDUCATION, PROFILE } from '../data/portfolioData';

export const EducationPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-14">
        {/* Header — offset right of the distant Earth globe staged on the left */}
        <div className="lg:pl-16 xl:pl-24 max-w-4xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#96caf5] uppercase">
            Academic Foundation
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
            Learning Today. Building Tomorrow.
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
            A consistent academic journey rooted in mathematics, computer science fundamentals, and
            applied engineering—building the foundation for research, intelligent systems, and
            real-world problem-solving.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <section aria-label="Academic History" className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-4 bottom-4 w-px bg-white/12"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, idx) => (
              <div key={item.id} className="relative md:pl-16">
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-full bg-[#0C111B] border border-white/15 items-center justify-center text-[#96caf5]"
                >
                  <GraduationCap className="w-5 h-5" />
                </div>

                <article className="space-panel rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                      <span>0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-[#96caf5]">{item.period}</span>
                      {item.status && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#9ad8aa]">{item.status}</span>
                        </>
                      )}
                      {item.highlight && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#ead8b5]">{item.highlight}</span>
                        </>
                      )}
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {item.degree}
                    </h2>
                    <p className="text-sm font-medium text-slate-200">{item.institution}</p>
                    <p className="text-sm leading-relaxed text-slate-300 pt-1">
                      {item.description}
                    </p>
                  </div>

                  {/* Prominent Tabular Score */}
                  <div className="shrink-0 md:text-right border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
                    <span className="block font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                      {item.scoreLabel}
                    </span>
                    <span className="block mt-1 font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums tracking-tight">
                      {item.scoreValue}
                    </span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Interests */}
        <section aria-labelledby="academic-interests-heading" className="space-y-6">
          <div className="flex items-center gap-3">
            <BookOpen className="w-4 h-4 text-[#9ad8aa] shrink-0" />
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#9ad8aa] uppercase">
                Core Areas of Study
              </p>
              <h2
                id="academic-interests-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5"
              >
                Academic Interests
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACADEMIC_INTERESTS.map((interest, idx) => (
              <div
                key={interest}
                className="space-panel space-panel-hover rounded-2xl p-5 flex items-center gap-4"
              >
                <span className="font-mono text-xs text-[#9ad8aa] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-display text-base font-medium text-white">
                  {interest}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Statement */}
        <div className="pt-4 border-t border-white/10">
          <p className="font-display text-lg sm:text-xl text-slate-200 max-w-2xl">
            &ldquo;{PROFILE.educationClosing}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
};
