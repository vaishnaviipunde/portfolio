import { useState } from 'react';
import { ArrowUpRight, Github, ExternalLink, Layers } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type Project,
  type ProjectCategory,
} from '../data/portfolio';
import { ProjectModal } from './ProjectModal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'NLP & GenAI',
  'Full-Stack AI',
  'Security & DevTools',
];

const ACCENT_STYLES: Record<Project['accentColor'], string> = {
  cyan: 'hover:border-cyan-500/50 group-hover:text-cyan-400',
  emerald: 'hover:border-emerald-500/50 group-hover:text-emerald-400',
  violet: 'hover:border-violet-500/50 group-hover:text-violet-400',
  amber: 'hover:border-amber-500/50 group-hover:text-amber-400',
};

const BADGE_STYLES: Record<Project['accentColor'], string> = {
  cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
  emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  violet: 'bg-violet-500/10 text-violet-300 border-violet-500/25',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Featured AI &amp; Data Science Projects
            </h2>
            <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
              Production-oriented systems spanning real-time voice AI, grounded compliance RAG, and automated code security.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    active
                      ? 'bg-cyan-400 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                      : 'bg-surface-900 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              className={`group rounded-2xl bg-surface-900/70 border border-slate-800/90 p-6 flex flex-col justify-between transition-all duration-300 ${ACCENT_STYLES[project.accentColor]}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-mono ${BADGE_STYLES[project.accentColor]}`}
                  >
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2 text-slate-400">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="p-1.5 rounded-lg hover:bg-slate-800 hover:text-white transition"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="p-1.5 rounded-lg hover:bg-slate-800 hover:text-white transition"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  {project.subtitle}
                </p>

                <p className="text-sm text-slate-300 leading-relaxed mt-4">
                  {project.summary}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-2.5 mt-5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl bg-surface-950/90 border border-slate-800/80 px-3 py-2.5"
                    >
                      <div className="text-[10px] font-mono uppercase text-slate-400">
                        {metric.label}
                      </div>
                      <div className="text-sm sm:text-base font-bold font-mono text-white mt-0.5">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-slate-800/80 text-[11px] font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
                >
                  <Layers className="w-3.5 h-3.5" />
                  Case Study
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
