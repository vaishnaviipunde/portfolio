import {
  Database,
  Sparkles,
  Bot,
  Mic,
  Radio,
  Globe,
  BarChart3,
  FileSpreadsheet,
  Table,
  Workflow,
  Cpu,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const DEVICON_MAP: Record<string, string> = {
  Python: 'devicon-python-plain colored',
  Pandas: 'devicon-pandas-plain colored',
  NumPy: 'devicon-numpy-plain colored',
  'Scikit-learn': 'devicon-scikitlearn-plain colored',
  OpenCV: 'devicon-opencv-plain colored',
  FastAPI: 'devicon-fastapi-plain colored',
  Flask: 'devicon-flask-original',
  Django: 'devicon-django-plain colored',
  React: 'devicon-react-original colored',
  'PostgreSQL (pgvector)': 'devicon-postgresql-plain colored',
  MySQL: 'devicon-mysql-plain colored',
  SQLite: 'devicon-sqlite-plain colored',
  Matplotlib: 'devicon-matplotlib-plain colored',
  Git: 'devicon-git-plain colored',
  GitHub: 'devicon-github-original',
  Docker: 'devicon-docker-plain colored',
  'Jupyter Notebooks': 'devicon-jupyter-plain colored',
  'VS Code': 'devicon-vscode-plain colored',
};

const LUCIDE_MAP: Record<string, LucideIcon> = {
  SQL: Database,
  LangGraph: Workflow,
  'RAG Pipelines': Bot,
  'Sarvam AI': Mic,
  'Gemini 2.0 Flash': Sparkles,
  Groq: Cpu,
  Pipecat: Radio,
  WebRTC: Radio,
  'REST API Design': Globe,
  'Microsoft Excel': FileSpreadsheet,
  'Pivot Tables': Table,
  'Power BI': BarChart3,
  DAX: BarChart3,
  Claude: Sparkles,
};

export function SkillBadge({ skill }: { skill: string }) {
  const deviconClass = DEVICON_MAP[skill];
  const FallbackIcon = LUCIDE_MAP[skill];

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50/90 text-slate-800 border border-blue-100 text-xs font-medium">
      {deviconClass ? (
        <i className={`${deviconClass} text-sm leading-none`} aria-hidden="true" />
      ) : FallbackIcon ? (
        <FallbackIcon className="w-3.5 h-3.5 text-blue-600 shrink-0" aria-hidden="true" />
      ) : null}
      <span>{skill}</span>
    </span>
  );
}
