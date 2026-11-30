import { useEffect } from 'react';
import { X, Github, ExternalLink, Download } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-blue-600">
              {project.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              {project.title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl bg-slate-50 border border-slate-200 p-3"
            >
              <div className="text-[11px] font-mono uppercase text-slate-500">
                {m.label}
              </div>
              <div className="text-sm sm:text-base font-semibold text-slate-900 mt-0.5">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-semibold text-slate-900 mb-1">Problem</h4>
            <p className="text-slate-600 leading-relaxed">{project.problem}</p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-1">Approach</h4>
            <p className="text-slate-600 leading-relaxed">{project.approach}</p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-1">Impact</h4>
            <p className="text-slate-600 leading-relaxed">{project.impact}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition"
              >
                <ExternalLink className="w-4 h-4" />
                {project.id === 'india-ev-boom-charging-gap'
                  ? 'Open Excel Workbook'
                  : 'Live Demo'}
              </a>
            )}
            {project.downloadUrl && (
              <a
                href={`${import.meta.env.BASE_URL}${project.downloadUrl.replace(/^\//, '')}`}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition"
              >
                <Download className="w-4 h-4" />
                {project.downloadLabel || 'Download File'}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
