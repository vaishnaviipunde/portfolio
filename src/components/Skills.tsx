import { BrainCircuit, Database, BarChart3, Server, Code2, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA, type SkillGroup } from '../data/portfolio';

const ICON_MAP: Record<SkillGroup['icon'], typeof BrainCircuit> = {
  brain: BrainCircuit,
  database: Database,
  chart: BarChart3,
  server: Server,
  code: Code2,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Technical Toolkit
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Built for the full data lifecycle
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            From Python, SQL, and Power BI analytics to LangGraph RAG pipelines, real-time WebRTC voice AI, and FastAPI/React applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.skillGroups.map((group) => {
            const Icon = ICON_MAP[group.icon];
            return (
              <div
                key={group.title}
                className="rounded-2xl bg-surface-900/60 border border-slate-800/80 p-6 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-surface-950 border border-slate-800 text-xs font-mono text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
