import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
} from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { RESEARCH_RECORDS } from '../data/portfolioData';

export const ResearchDetailPage: React.FC = () => {
  const { researchId } = useParams<{ researchId: string }>();
  const idx = RESEARCH_RECORDS.findIndex((r) => r.id === researchId);

  if (idx === -1) {
    return <Navigate to="/research" replace />;
  }

  const record = RESEARCH_RECORDS[idx];
  const nextRecord = RESEARCH_RECORDS[(idx + 1) % RESEARCH_RECORDS.length];

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D131E] border border-white/12 hover:border-white/25 text-xs text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Research &amp; Publications</span>
          </Link>

          <Link
            to={`/research/${nextRecord.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D131E] border border-white/12 hover:border-[#9ad8aa]/45 text-xs text-slate-200 transition-colors"
          >
            <span>Next: {nextRecord.title}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#9ad8aa]" />
          </Link>
        </div>

        <article className="space-panel rounded-3xl p-6 sm:p-10 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
              <span className="text-[#96caf5]">{record.type}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9ad8aa]">{record.domain}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-white leading-tight">
              {record.title}
            </h1>
            <p className="mt-2 font-display text-lg text-[#C6DDD0]">{record.subtitle}</p>
            <p className="mt-3 text-xs font-mono text-slate-400">
              Keywords: {record.keywords.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-white/8">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="font-mono text-xs tracking-[0.14em] text-[#96caf5] uppercase inline-flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Overview &amp; Abstract</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
                  {record.abstract}
                </p>
              </div>

              <div>
                <h2 className="font-mono text-xs tracking-[0.14em] text-[#9ad8aa] uppercase inline-flex items-center gap-2">
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Focus Areas</span>
                </h2>
                <ul className="mt-3 space-y-3">
                  {record.focusPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#9ad8aa] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-[#070B13] border border-white/10 p-6 space-y-4">
                <h2 className="font-mono text-xs tracking-[0.14em] text-slate-400 uppercase">
                  Publication Details
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {record.publicationDetails}
                </p>
                {record.note && (
                  <p className="text-xs italic text-slate-400 pt-2 border-t border-white/8">
                    {record.note}
                  </p>
                )}
              </div>

              <div className="rounded-2xl bg-[#070B13] border border-white/10 p-6 space-y-3">
                <h2 className="font-mono text-xs tracking-[0.14em] text-[#96caf5] uppercase">
                  Conceptual Methodology
                </h2>
                <ul className="space-y-2.5">
                  {record.methodology.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                    >
                      <span className="font-mono text-[#96caf5] mt-0.5">0{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
