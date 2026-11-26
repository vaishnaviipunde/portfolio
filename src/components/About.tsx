import { User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function About() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 border-t border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Narrative Bio */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400">
                <User className="w-3.5 h-3.5" />
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                Who I am &amp; what I build
              </h2>
            </div>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {profile.aboutHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-surface-900/60 border border-slate-800/80 p-4 sm:p-5 hover:border-cyan-500/40 transition"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400">
                  {item.label}
                </div>
                <div className="text-base font-bold text-white mt-1">
                  {item.value}
                </div>
                <div className="text-xs text-slate-400 mt-1">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
