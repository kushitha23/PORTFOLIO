import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  MonitorPlay,
} from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData';

export const ProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const idx = PROJECTS.findIndex((p) => p.id === projectId);

  if (idx === -1) {
    return <Navigate to="/projects" replace />;
  }

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D131E] border border-white/12 hover:border-white/25 text-xs text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>

          <Link
            to={`/projects/${nextProject.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D131E] border border-white/12 hover:border-[#96caf5]/45 text-xs text-slate-200 transition-colors"
          >
            <span>Next: {nextProject.name}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#96caf5]" />
          </Link>
        </div>

        {/* Hero Project Dossier */}
        <section className="space-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.16em] text-[#96caf5] uppercase">
              {project.celestialDesignation} · {project.sector}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight text-balance">
              {project.name}
            </h1>
            <p className="mt-2 font-display text-lg text-[#C6DDD0]">{project.tagline}</p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-3xl">
              {project.description}
            </p>

            {project.experienceNote && (
              <p className="mt-3 font-mono text-xs text-[#9ad8aa]">
                Experience: {project.experienceNote}
              </p>
            )}

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/8 hover:bg-white/14 border border-white/14 text-xs font-semibold text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F1F5F9] hover:bg-white text-[#070B12] text-xs font-semibold transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 flex items-center justify-center">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="w-36 h-36 rounded-full border border-white/25 shadow-[0_0_48px_rgba(150,202,245,0.2)]"
                style={{
                  background: `radial-gradient(circle at 30% 28%, ${project.planetPalette.atmosphere}, ${project.planetPalette.primary} 52%, ${project.planetPalette.secondary} 100%)`,
                }}
              />
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <ellipse
                  cx="100"
                  cy="100"
                  rx="92"
                  ry="28"
                  transform="rotate(-18 100 100)"
                  fill="none"
                  stroke={project.planetPalette.ringColor}
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-panel rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-xs tracking-[0.14em] text-slate-400 uppercase">
              Problem Statement
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
              {project.problemStatement}
            </p>
          </div>

          <div className="space-panel rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-xs tracking-[0.14em] text-[#9ad8aa] uppercase">
              Proposed Solution
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Architecture */}
        <section className="space-panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-[#96caf5] uppercase inline-flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                <span>System Architecture</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                Pipeline &amp; Components
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">
              {project.technologies.join(' · ')}
            </span>
          </div>

          <p className="text-sm text-slate-300 max-w-3xl">{project.architectureSummary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.architectureNodes.map((node, i) => (
              <div
                key={node}
                className="rounded-2xl bg-[#070B13] border border-white/10 p-5 flex flex-col justify-between"
              >
                <span className="font-mono text-xs text-[#96caf5]">STAGE 0{i + 1}</span>
                <span className="mt-3 font-display text-base font-semibold text-white">
                  {node}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Key Features, Highlights & Contributions */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              Key Features &amp; Highlights
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#9ad8aa] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[#96caf5]">
              <MonitorPlay className="w-4 h-4" />
              <h2 className="font-display text-lg font-semibold text-white">
                Demonstrations &amp; Context
              </h2>
            </div>
            <div className="mt-4 rounded-xl bg-[#060910] border border-white/8 p-4 space-y-3">
              {project.demonstrationHighlights.map((item, i) => (
                <div
                  key={i}
                  className="text-xs leading-relaxed text-slate-300 pb-2.5 border-b border-white/6 last:border-none last:pb-0"
                >
                  <span className="font-mono text-[10px] text-[#96caf5] mr-2">
                    0{i + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="space-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              Results &amp; Contributions
            </h2>
            <ul className="mt-4 space-y-3">
              {project.resultsAndContributions.map((res, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                >
                  <span className="font-mono text-[#ead8b5] mt-0.5">+</span>
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};
