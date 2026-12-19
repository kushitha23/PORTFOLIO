import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Orbit, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const SECTORS = ['All', 'AI & ML', 'AgriTech', 'Algorithms', 'IoT'] as const;

export const ProjectsPage: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<(typeof SECTORS)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [focusedId, setFocusedId] = useState<string>(PROJECTS[0].id);
  const navigate = useNavigate();

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const sectorMatch = selectedSector === 'All' || p.sector === selectedSector;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return sectorMatch && textMatch;
    });
  }, [selectedSector, searchQuery]);

  const focusedPlanet = PROJECTS.find((p) => p.id === focusedId) ?? PROJECTS[0];

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10">
        {/* Header, Search & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#96caf5] uppercase">
              Selected Work
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
              Ideas Transformed Into Reality.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl">
              A collection of projects that represent my interest in artificial intelligence,
              software engineering, agriculture and practical technology innovation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                aria-label="Search projects"
                className="w-full sm:w-52 pl-9 pr-3.5 py-2 rounded-xl bg-[#0D131E] border border-white/12 focus:border-[#96caf5]/60 focus:outline-none text-xs text-white placeholder:text-slate-500"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by sector"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D131E] border border-white/10"
            >
              {SECTORS.map((sector) => {
                const active = selectedSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedSector(sector)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active ? 'bg-white text-[#070B12]' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Galaxy Map + Focused Planet Telemetry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 space-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase">
                <Orbit className="w-3.5 h-3.5 text-[#96caf5]" />
                <span>Interactive Project Galaxy</span>
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Click any planet for details
              </span>
            </div>

            <div className="relative my-4 w-full aspect-[16/9] min-h-[280px] flex items-center justify-center overflow-hidden rounded-xl bg-[#060910] border border-white/6">
              <svg
                viewBox="0 0 680 380"
                className="w-full h-full"
                role="img"
                aria-label="Interactive Project Galaxy Map"
              >
                <defs>
                  <radialGradient id="galaxyStarCoreV2" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F1F7FF" stopOpacity="0.95" />
                    <stop offset="38%" stopColor="#96CAF5" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#060910" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="340" cy="190" r="68" fill="url(#galaxyStarCoreV2)" />
                <circle cx="340" cy="190" r="14" fill="#F8FAFC" />

                {PROJECTS.map((proj, index) => {
                  const rx = 98 + index * 58;
                  const ry = 52 + index * 30;
                  const angles = [-0.45, 2.38, 0.55, -2.55];
                  const angle = angles[index % angles.length];
                  const px = 340 + Math.cos(angle) * rx;
                  const py = 190 + Math.sin(angle) * ry;
                  const isFocused = focusedPlanet.id === proj.id;
                  const matchesFilter = filteredProjects.some((fp) => fp.id === proj.id);
                  const shortName =
                    proj.id === 'iot-rockfall-detection'
                      ? 'IoT Rockfall System'
                      : proj.name;

                  return (
                    <g
                      key={proj.id}
                      className="cursor-pointer transition-opacity duration-200"
                      style={{ opacity: matchesFilter ? 1 : 0.2 }}
                      onMouseEnter={() => setFocusedId(proj.id)}
                      onClick={() => navigate(`/projects/${proj.id}`)}
                    >
                      <ellipse
                        cx="340"
                        cy="190"
                        rx={rx}
                        ry={ry}
                        fill="none"
                        stroke={
                          isFocused
                            ? 'rgba(150,202,245,0.52)'
                            : 'rgba(255,255,255,0.1)'
                        }
                        strokeWidth={isFocused ? 1.4 : 1}
                        strokeDasharray={index % 2 === 1 ? '4 4' : undefined}
                      />

                      {isFocused && (
                        <circle
                          cx={px}
                          cy={py}
                          r="24"
                          fill="none"
                          stroke={proj.planetPalette.atmosphere}
                          strokeOpacity="0.6"
                          strokeWidth="1.2"
                        />
                      )}

                      <circle
                        cx={px}
                        cy={py}
                        r={isFocused ? 15 : 12}
                        fill={proj.planetPalette.primary}
                        stroke={proj.planetPalette.atmosphere}
                        strokeWidth="1.5"
                      />
                      <circle
                        cx={px - 3.5}
                        cy={py - 3.5}
                        r={isFocused ? 4.5 : 3.2}
                        fill="rgba(255,255,255,0.4)"
                      />

                      <text
                        x={px}
                        y={py + 29}
                        textAnchor="middle"
                        fill={isFocused ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="11"
                        fontWeight={isFocused ? '600' : '500'}
                        fontFamily="Outfit, sans-serif"
                      >
                        {shortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>{filteredProjects.length} Active Projects</span>
              <span className="font-mono text-[11px] text-[#96caf5]">
                Selected: {focusedPlanet.name}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-panel rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#96caf5] uppercase">
                  {focusedPlanet.celestialDesignation}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {focusedPlanet.sector}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="w-16 h-16 rounded-full shrink-0 border border-white/25"
                  style={{
                    background: `radial-gradient(circle at 30% 28%, ${focusedPlanet.planetPalette.atmosphere}, ${focusedPlanet.planetPalette.primary} 52%, ${focusedPlanet.planetPalette.secondary} 100%)`,
                  }}
                />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-white">
                    {focusedPlanet.name}
                  </h2>
                  <p className="text-xs text-[#C6DDD0] mt-0.5">{focusedPlanet.tagline}</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {focusedPlanet.description}
              </p>

              {focusedPlanet.experienceNote && (
                <p className="mt-3 font-mono text-xs text-[#9ad8aa]">
                  {focusedPlanet.experienceNote}
                </p>
              )}

              <div className="mt-5 pt-4 border-t border-white/8">
                <p className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  Technologies
                </p>
                <p className="mt-1.5 text-xs text-slate-300">
                  {focusedPlanet.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                to={`/projects/${focusedPlanet.id}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F1F5F9] hover:bg-white text-[#070B12] text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <span>Inspect Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              {focusedPlanet.liveUrl && (
                <a
                  href={focusedPlanet.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white/8 hover:bg-white/14 border border-white/15 text-xs font-semibold text-white transition-colors"
                >
                  <span>Live</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {focusedPlanet.githubUrl && (
                <a
                  href={focusedPlanet.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${focusedPlanet.name} GitHub Repository`}
                  className="inline-flex items-center justify-center px-3.5 py-3 rounded-xl bg-white/8 hover:bg-white/14 border border-white/15 text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* All Project Cards */}
        {filteredProjects.length === 0 ? (
          <div className="space-panel rounded-2xl p-10 text-center text-sm text-slate-400">
            No projects matched your search or sector filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onMouseEnter={() => setFocusedId(project.id)}
                className="space-panel space-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-4 h-4 rounded-full border border-white/25 shrink-0"
                        style={{
                          background: `radial-gradient(circle at 30% 30%, ${project.planetPalette.atmosphere}, ${project.planetPalette.primary} 60%, ${project.planetPalette.secondary})`,
                        }}
                      />
                      <span className="font-mono text-[11px] text-slate-400">
                        {project.celestialDesignation}
                      </span>
                    </div>
                    <Link
                      to={`/projects/${project.id}`}
                      aria-label={`Open ${project.name}`}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <Link to={`/projects/${project.id}`}>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-white group-hover:text-[#96caf5] transition-colors">
                      {project.name}
                    </h3>
                  </Link>
                  <p className="mt-1 text-xs font-medium text-[#C6DDD0]">{project.tagline}</p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {project.experienceNote && (
                    <p className="mt-3 font-mono text-xs text-[#9ad8aa]">
                      Experience: {project.experienceNote}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-slate-400">
                    {project.technologies.join(' · ')}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#96caf5] hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    <Link
                      to={`/projects/${project.id}`}
                      className="text-xs font-semibold text-white hover:text-[#96caf5] transition-colors"
                    >
                      Details →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="text-center font-display text-base sm:text-lg italic text-slate-300 pt-2">
          {PROFILE.projectsClosing}
        </p>
      </div>
    </div>
  );
};
