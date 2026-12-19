import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Network, RotateCcw, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

interface SkillNode {
  name: string;
  context: string;
  category: string;
  shortLabel: string;
  groupId: string;
  accent: string;
  x: number;
  y: number;
}

// Meaningful cross-category & intra-category relationships connecting skill nodes
const SKILL_EDGES: [string, string][] = [
  // Programming Languages
  ['Java', 'C'],
  ['Java', 'DSA'],
  ['Java', 'Problem Solving'],
  ['Java', 'System Design'],
  ['C', 'DSA'],
  ['C', 'Analytical Thinking'],

  // Web Development
  ['HTML5', 'CSS3'],
  ['HTML5', 'JavaScript'],
  ['CSS3', 'JavaScript'],
  ['CSS3', 'Figma'],
  ['JavaScript', 'React.js'],
  ['JavaScript', 'DSA'],
  ['JavaScript', 'AI-powered App Dev'],
  ['React.js', 'AI-powered App Dev'],
  ['React.js', 'Database Design'],
  ['React.js', 'Figma'],
  ['React.js', 'GitHub'],

  // AI & ML
  ['Machine Learning', 'Generative AI'],
  ['Machine Learning', 'Analytical Thinking'],
  ['Machine Learning', 'SQL'],
  ['Generative AI', 'AI Agents'],
  ['Generative AI', 'Prompt Engineering'],
  ['Generative AI', 'AI-powered App Dev'],
  ['Generative AI', 'OpenAI API'],
  ['Generative AI', 'Google Gemini API'],
  ['AI Agents', 'OpenAI API'],
  ['AI Agents', 'Google Gemini API'],
  ['AI Agents', 'System Design'],
  ['Prompt Engineering', 'OpenAI API'],
  ['Prompt Engineering', 'Google Gemini API'],
  ['Prompt Engineering', 'Communication'],
  ['AI-powered App Dev', 'OpenAI API'],
  ['AI-powered App Dev', 'Google Gemini API'],
  ['AI-powered App Dev', 'System Design'],

  // AI APIs
  ['OpenAI API', 'Google Gemini API'],

  // Databases
  ['MySQL', 'SQL'],
  ['MySQL', 'Database Design'],
  ['Database Design', 'SQL'],
  ['Database Design', 'System Design'],
  ['SQL', 'Analytical Thinking'],

  // Development Tools
  ['Git', 'GitHub'],
  ['Git', 'Visual Studio Code'],
  ['GitHub', 'Team Collaboration'],
  ['GitHub', 'Visual Studio Code'],
  ['Visual Studio Code', 'JavaScript'],
  ['Figma', 'Communication'],
  ['MS Office', 'Communication'],
  ['MS Office', 'Leadership'],

  // Core Competencies
  ['Problem Solving', 'Analytical Thinking'],
  ['Problem Solving', 'DSA'],
  ['Analytical Thinking', 'System Design'],
  ['DSA', 'System Design'],
  ['Communication', 'Team Collaboration'],
  ['Team Collaboration', 'Leadership'],
  ['Leadership', 'System Design'],
];

// Map skills to verified projects where they are actually applied
const SKILL_PROJECT_MAP: Record<string, string[]> = {
  HTML5: ['path-finding-visualizer', 'cropgpt', 'agridirect'],
  CSS3: ['path-finding-visualizer', 'cropgpt', 'agridirect'],
  JavaScript: ['cropgpt', 'path-finding-visualizer', 'agridirect'],
  'React.js': ['cropgpt', 'agridirect'],
  'Generative AI': ['cropgpt'],
  'AI-powered App Dev': ['cropgpt'],
  'Prompt Engineering': ['cropgpt'],
  'Machine Learning': ['iot-rockfall-detection'],
  'Database Design': ['agridirect'],
  MySQL: ['agridirect'],
  SQL: ['agridirect'],
  Git: ['cropgpt'],
  GitHub: ['cropgpt'],
  DSA: ['path-finding-visualizer'],
  'Problem Solving': ['path-finding-visualizer', 'iot-rockfall-detection', 'cropgpt'],
  'Analytical Thinking': ['path-finding-visualizer', 'iot-rockfall-detection'],
  'System Design': ['cropgpt', 'agridirect', 'iot-rockfall-detection'],
};

export const SkillsPage: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');
  const [focusedSkillName, setFocusedSkillName] = useState<string | null>(null);

  const { allNodes, nodeMap, adjacencyMap } = useMemo(() => {
    const nodes: SkillNode[] = [];
    const map = new Map<string, SkillNode>();
    for (const group of SKILL_GROUPS) {
      for (const skill of group.skills) {
        const node: SkillNode = {
          name: skill.name,
          context: skill.context,
          category: group.category,
          shortLabel: group.shortLabel,
          groupId: group.id,
          accent: group.accent,
          x: skill.x,
          y: skill.y,
        };
        nodes.push(node);
        map.set(skill.name, node);
      }
    }

    const adj = new Map<string, Set<string>>();
    for (const node of nodes) {
      adj.set(node.name, new Set());
    }
    for (const [a, b] of SKILL_EDGES) {
      if (map.has(a) && map.has(b)) {
        adj.get(a)!.add(b);
        adj.get(b)!.add(a);
      }
    }

    return { allNodes: nodes, nodeMap: map, adjacencyMap: adj };
  }, []);

  const validEdges = useMemo(
    () =>
      SKILL_EDGES.filter(([a, b]) => nodeMap.has(a) && nodeMap.has(b)).map(([a, b]) => ({
        id: `${a}--${b}`,
        from: nodeMap.get(a)!,
        to: nodeMap.get(b)!,
      })),
    [nodeMap]
  );

  const focusedNode = focusedSkillName ? nodeMap.get(focusedSkillName) ?? null : null;
  const connectedNames = useMemo(() => {
    if (!focusedNode) return new Set<string>();
    return adjacencyMap.get(focusedNode.name) ?? new Set<string>();
  }, [focusedNode, adjacencyMap]);

  const connectedNodes = useMemo(
    () =>
      Array.from(connectedNames)
        .map((n) => nodeMap.get(n))
        .filter((n): n is SkillNode => Boolean(n)),
    [connectedNames, nodeMap]
  );

  const relatedProjects = useMemo(() => {
    if (!focusedNode) return [];
    const ids = SKILL_PROJECT_MAP[focusedNode.name] ?? [];
    return ids
      .map((id) => PROJECTS.find((p) => p.id === id))
      .filter((p): p is (typeof PROJECTS)[number] => Boolean(p));
  }, [focusedNode]);

  const activeGroup = useMemo(
    () => SKILL_GROUPS.find((g) => g.id === activeGroupId) ?? null,
    [activeGroupId]
  );

  const isSkillFocusMode = focusedNode !== null;
  const isAllMode = activeGroupId === 'all' && !isSkillFocusMode;

  const handleSelectTab = (groupId: string) => {
    setActiveGroupId(groupId);
    setFocusedSkillName(null);
  };

  const handleClickNode = (node: SkillNode) => {
    if (focusedSkillName === node.name) {
      // Clicking the already-focused skill toggles back to all connected
      setFocusedSkillName(null);
      setActiveGroupId('all');
    } else {
      setFocusedSkillName(node.name);
      setActiveGroupId('all');
    }
  };

  const isNodeHighlighted = (node: SkillNode) => {
    if (isSkillFocusMode && focusedNode) {
      return node.name === focusedNode.name || connectedNames.has(node.name);
    }
    if (activeGroupId !== 'all') {
      return node.groupId === activeGroupId;
    }
    return true;
  };

  const isEdgeHighlighted = (from: SkillNode, to: SkillNode) => {
    if (isSkillFocusMode && focusedNode) {
      return from.name === focusedNode.name || to.name === focusedNode.name;
    }
    if (activeGroupId !== 'all') {
      return from.groupId === activeGroupId || to.groupId === activeGroupId;
    }
    return true;
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[#96caf5] uppercase">
            My Tech Stack
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
            The Technologies Behind My Ideas.
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
            Click any skill dot on the constellation map to illuminate its interconnected
            cross-category relationships and see the projects where it is applied.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter skill constellations"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#0D131E] border border-white/10 w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isAllMode}
              onClick={() => handleSelectTab('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isAllMode ? 'bg-white text-[#070B12]' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Connected
            </button>

            {SKILL_GROUPS.map((group) => {
              const active = !isSkillFocusMode && group.id === activeGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTab(group.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                    active ? 'bg-white text-[#070B12]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: active ? '#070B12' : group.accent }}
                  />
                  <span>{group.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {(isSkillFocusMode || activeGroupId !== 'all') && (
            <button
              type="button"
              onClick={() => handleSelectTab('all')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Map</span>
            </button>
          )}
        </div>

        {/* Interactive Constellation Map + Relationship Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 space-panel rounded-2xl p-4 sm:p-6">
            <div className="relative w-full aspect-[16/10] min-h-[380px] rounded-xl bg-[#05080F] border border-white/8 overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid meet"
                className="w-full h-full"
                role="img"
                aria-label="Interactive interconnected skills constellation map"
              >
                <defs>
                  <filter id="star-glow" x="-120%" y="-120%" width="340%" height="340%">
                    <feGaussianBlur stdDeviation="0.95" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle radar rings & crosshairs */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(255,255,255,0.045)"
                  strokeWidth="0.2"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="28"
                  fill="none"
                  stroke="rgba(255,255,255,0.055)"
                  strokeWidth="0.2"
                />
                <line
                  x1="4"
                  y1="50"
                  x2="96"
                  y2="50"
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="0.16"
                />
                <line
                  x1="50"
                  y1="4"
                  x2="50"
                  y2="96"
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="0.16"
                />

                {/* All Relationship Lines */}
                {validEdges.map(({ id, from, to }) => {
                  const highlighted = isEdgeHighlighted(from, to);
                  const isDirectSkillLink =
                    isSkillFocusMode &&
                    focusedNode &&
                    (from.name === focusedNode.name || to.name === focusedNode.name);
                  const isCrossCategory = from.groupId !== to.groupId;

                  if (!highlighted && isSkillFocusMode) {
                    return (
                      <line
                        key={id}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke="rgba(148,163,184,0.07)"
                        strokeWidth="0.18"
                      />
                    );
                  }

                  if (!highlighted) {
                    return (
                      <line
                        key={id}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke="rgba(148,163,184,0.08)"
                        strokeWidth="0.18"
                      />
                    );
                  }

                  const strokeColor = isDirectSkillLink
                    ? focusedNode!.accent
                    : isCrossCategory
                      ? 'rgba(176,214,250,0.45)'
                      : from.accent;

                  return (
                    <line
                      key={id}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={strokeColor}
                      strokeOpacity={isDirectSkillLink ? 0.92 : isAllMode ? 0.36 : 0.62}
                      strokeWidth={isDirectSkillLink ? 0.52 : isCrossCategory ? 0.24 : 0.32}
                      strokeDasharray={
                        isDirectSkillLink ? '1.6 0.8' : isCrossCategory && isAllMode ? '1 1.1' : 'none'
                      }
                    >
                      {isDirectSkillLink && (
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0"
                          to="4.8"
                          dur="2.4s"
                          repeatCount="indefinite"
                        />
                      )}
                    </line>
                  );
                })}

                {/* Skill Star Nodes */}
                {allNodes.map((node) => {
                  const isFocused = focusedNode?.name === node.name;
                  const isNeighbor = isSkillFocusMode && connectedNames.has(node.name);
                  const active = isNodeHighlighted(node);

                  return (
                    <g
                      key={node.name}
                      className="cursor-pointer transition-opacity duration-200"
                      style={{ opacity: active ? 1 : 0.14 }}
                      onClick={() => handleClickNode(node)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${node.name} and its connected skills`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleClickNode(node);
                        }
                      }}
                    >
                      {/* Outer halo for focused node or connected neighbors */}
                      {(isFocused || isNeighbor || (activeGroupId !== 'all' && active)) && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isFocused ? 3.8 : 2.55}
                          fill={node.accent}
                          fillOpacity={isFocused ? 0.2 : 0.11}
                          stroke={node.accent}
                          strokeOpacity={isFocused ? 0.9 : 0.55}
                          strokeWidth={isFocused ? 0.38 : 0.24}
                        />
                      )}

                      {/* Core star dot */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isFocused ? 1.95 : isNeighbor ? 1.55 : active ? 1.15 : 0.72}
                        fill={active ? node.accent : '#64748B'}
                        filter={isFocused || isNeighbor || isAllMode ? 'url(#star-glow)' : undefined}
                      />

                      {/* Label */}
                      {active && (
                        <text
                          x={node.x}
                          y={node.y + (isFocused ? 4.3 : isNeighbor ? 3.8 : 3.25)}
                          textAnchor="middle"
                          fill={
                            isFocused
                              ? '#FFFFFF'
                              : isNeighbor
                                ? '#F1F5F9'
                                : isAllMode
                                  ? '#CBD5E1'
                                  : '#F1F5F9'
                          }
                          fontSize={isFocused ? '2.45' : isNeighbor ? '2.15' : '1.78'}
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          fontWeight={isFocused || isNeighbor ? '600' : '500'}
                        >
                          {node.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Corner Status Label */}
              <div className="pointer-events-none absolute top-3 left-3.5 font-mono text-[10px] tracking-[0.14em] uppercase text-slate-400">
                {isSkillFocusMode && focusedNode
                  ? `${focusedNode.name} · ${connectedNodes.length} Linked Nodes`
                  : activeGroup
                    ? `${activeGroup.constellationName} · ${activeGroup.skills.length} Nodes`
                    : `Connected Network · ${allNodes.length} Nodes · ${validEdges.length} Links`}
              </div>
            </div>
          </div>

          {/* Right Panel: Selected Skill Relationships & Project Links */}
          <div className="lg:col-span-4 space-panel rounded-2xl p-6 flex flex-col justify-between gap-6">
            {isSkillFocusMode && focusedNode ? (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: focusedNode.accent }}>
                      {focusedNode.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('all')}
                      className="font-mono text-[10px] text-slate-400 hover:text-white cursor-pointer"
                    >
                      All Nodes
                    </button>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                    {focusedNode.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                    {focusedNode.context}
                  </p>
                </div>

                {/* Interconnected Cross-Category Skills */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#96caf5] uppercase mb-3">
                    <Network className="w-3.5 h-3.5" />
                    <span>Connected Skills ({connectedNodes.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {connectedNodes.map((neighbor) => (
                      <button
                        key={neighbor.name}
                        type="button"
                        onClick={() => handleClickNode(neighbor)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/12 border border-white/10 text-xs text-slate-200 hover:text-white transition-colors cursor-pointer"
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: neighbor.accent }}
                        />
                        <span>{neighbor.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Related Project Links */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#9ad8aa] uppercase mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Used in Projects</span>
                  </div>
                  {relatedProjects.length > 0 ? (
                    <div className="space-y-2">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.id}
                          to={`/projects/${project.id}`}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-[#9ad8aa]/40 transition-colors group"
                        >
                          <div className="min-w-0">
                            <span className="block text-xs font-semibold text-white group-hover:text-[#9ad8aa] transition-colors truncate">
                              {project.name}
                            </span>
                            <span className="block font-mono text-[10px] text-slate-400">
                              {project.sector}
                            </span>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white shrink-0" />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400">
                      Applied across coursework, research exploration, and technical problem-solving.
                    </p>
                  )}
                </div>
              </div>
            ) : activeGroup ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#96caf5] uppercase">
                    {activeGroup.constellationName}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {activeGroup.skills.length} nodes
                  </span>
                </div>
                <h2 className="font-display text-xl font-semibold text-white">
                  {activeGroup.category}
                </h2>
                <p className="text-xs text-slate-400">
                  Select a skill below to inspect its cross-category connections and projects.
                </p>
                <div className="space-y-2">
                  {activeGroup.skills.map((skill) => {
                    const node = nodeMap.get(skill.name)!;
                    const linkedCount = adjacencyMap.get(skill.name)?.size ?? 0;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => handleClickNode(node)}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl border border-white/8 bg-white/[0.03] hover:bg-white/10 hover:border-white/20 text-slate-200 transition-colors cursor-pointer flex items-center justify-between gap-3"
                      >
                        <span className="flex items-center gap-2.5 text-xs font-medium">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: activeGroup.accent }}
                          />
                          <span>{skill.name}</span>
                        </span>
                        <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                          {linkedCount} links
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#96caf5] uppercase">
                    Full Constellation
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {SKILL_GROUPS.length} clusters
                  </span>
                </div>
                <h2 className="font-display text-xl font-semibold text-white">
                  Interconnected Tech Network
                </h2>
                <p className="text-xs leading-relaxed text-slate-400">
                  Click any star dot on the constellation map or choose a category below to trace
                  how skills reinforce each other across projects.
                </p>
                <div className="space-y-1.5">
                  {SKILL_GROUPS.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => handleSelectTab(group.id)}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl border border-white/8 bg-white/[0.02] hover:bg-white/8 hover:border-white/18 text-slate-200 transition-colors cursor-pointer flex items-center justify-between gap-3"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-medium truncate">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: group.accent }}
                        />
                        <span className="truncate">{group.category}</span>
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 shrink-0 tabular-nums">
                        {group.skills.length} nodes
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-white/8 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>{allNodes.length} Total Skills</span>
              <span>{validEdges.length} Relationship Links</span>
            </div>
          </div>
        </div>

        {/* Complete Structured Tech Stack Directory */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group) => {
            const isHighlighted = !isSkillFocusMode && group.id === activeGroupId;
            return (
              <article
                key={group.id}
                className={`space-panel rounded-2xl p-6 space-y-4 transition-all ${
                  isHighlighted ? 'border-white/30 bg-white/[0.06]' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectTab(group.id)}
                  className="w-full flex items-center justify-between gap-2 text-left cursor-pointer group"
                >
                  <h2 className="font-display text-lg font-semibold text-white group-hover:text-[#96caf5] transition-colors">
                    {group.category}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: group.accent }}
                  />
                </button>

                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                  {group.skills.map((skill) => {
                    const selected = focusedNode?.name === skill.name;
                    return (
                      <li key={skill.name}>
                        <button
                          type="button"
                          onClick={() => {
                            const node = nodeMap.get(skill.name);
                            if (node) {
                              handleClickNode(node);
                              window.scrollTo({ top: 140, behavior: 'smooth' });
                            }
                          }}
                          className={`w-full flex items-center gap-2.5 py-1 text-left transition-colors cursor-pointer ${
                            selected ? 'text-white font-semibold' : 'hover:text-white'
                          }`}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{
                              backgroundColor: group.accent,
                              opacity: selected ? 1 : 0.65,
                            }}
                          />
                          <span>{skill.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </section>

        {/* Closing line */}
        <p className="text-center font-display text-base sm:text-lg italic text-slate-300 pt-2">
          {PROFILE.skillsClosing}
        </p>
      </div>
    </div>
  );
};
