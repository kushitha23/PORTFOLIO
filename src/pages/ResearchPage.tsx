import React from 'react';
import { ArrowUpRight, BookOpen, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE, RESEARCH_INTERESTS, RESEARCH_RECORDS } from '../data/portfolioData';

export const ResearchPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-12">
        {/* Observatory Header */}
        <section className="space-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.18em] text-[#9ad8aa] uppercase inline-flex items-center gap-2">
              <Microscope className="w-3.5 h-3.5" />
              <span>Research and Innovation</span>
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight text-balance">
              Exploring Ideas Beyond Conventional Boundaries.
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
              My research and innovation interests focus on applying technology to practical
              challenges. I enjoy exploring concepts that combine intelligent systems, automation
              and real-world applications.
            </p>
          </div>

          <div className="lg:col-span-4 flex items-center justify-center">
            <svg width="190" height="150" viewBox="0 0 190 150" fill="none" aria-hidden="true">
              <circle cx="95" cy="75" r="64" stroke="rgba(255,255,255,0.1)" />
              <circle cx="95" cy="75" r="45" stroke="rgba(150,202,245,0.22)" />
              <circle cx="95" cy="75" r="24" stroke="rgba(154,216,170,0.35)" />
              <line x1="20" y1="75" x2="170" y2="75" stroke="rgba(255,255,255,0.08)" />
              <line x1="95" y1="5" x2="95" y2="145" stroke="rgba(255,255,255,0.08)" />
              <circle cx="95" cy="75" r="4.5" fill="#96caf5" />
              <circle cx="129" cy="43" r="3.5" fill="#9ad8aa" />
              <circle cx="58" cy="102" r="3.5" fill="#d9e7fa" />
            </svg>
          </div>
        </section>

        {/* Research & Innovation Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {RESEARCH_RECORDS.map((record, idx) => (
            <Link
              key={record.id}
              to={`/research/${record.id}`}
              className="space-panel space-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-400">
                  <span className="text-[#96caf5]">
                    0{idx + 1} · {record.type}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </div>

                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-white group-hover:text-[#96caf5] transition-colors">
                  {record.title}
                </h2>
                <p className="mt-1 font-display text-sm sm:text-base text-[#C6DDD0]">
                  {record.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{record.abstract}</p>

                <ul className="mt-5 space-y-2">
                  {record.focusPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <span className="font-mono text-[#9ad8aa] mt-0.5">+</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {record.note && (
                  <p className="mt-4 text-xs italic text-slate-400">{record.note}</p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#96caf5]" />
                  <span>{record.domain}</span>
                </span>
                <span className="font-mono text-[11px] text-slate-400 group-hover:text-white">
                  Open Details →
                </span>
              </div>
            </Link>
          ))}
        </section>

        {/* Research Interests */}
        <section className="space-panel rounded-2xl p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.16em] text-[#96caf5] uppercase">
            Domains of Inquiry
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white">
            Research Interests
          </h2>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {RESEARCH_INTERESTS.map((interest, i) => (
              <div
                key={interest}
                className="rounded-xl bg-[#070B13] border border-white/8 px-4 py-3.5 flex items-center gap-3 text-sm text-slate-200"
              >
                <span className="font-mono text-xs text-[#9ad8aa]">0{i + 1}</span>
                <span>{interest}</span>
              </div>
            ))}
          </div>
        </section>

        <p className="text-center font-display text-base sm:text-lg italic text-slate-300 pt-2">
          {PROFILE.researchClosing}
        </p>
      </div>
    </div>
  );
};
