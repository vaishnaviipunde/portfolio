import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Academic Foundation &amp; Recognition
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Education &amp; Awards
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Degree Card */}
          <div className="lg:col-span-7 space-y-6">
            {PORTFOLIO_DATA.education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl bg-surface-900/70 border border-slate-800/90 p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-slate-300 mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono">
                      {edu.cgpa}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono">
                      {edu.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 text-sm text-slate-300 list-disc list-inside">
                  {edu.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-800/80">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    Relevant Coursework
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-lg bg-surface-950 border border-slate-800 text-xs text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Awards & Certifications */}
          <div className="lg:col-span-5 space-y-4">
            {PORTFOLIO_DATA.awards.map((award) => (
              <div
                key={award.title}
                className="rounded-2xl bg-surface-900/60 border border-slate-800/80 p-6 flex items-start gap-4 hover:border-amber-500/40 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0 space-y-2">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-amber-300">
                    {award.period}
                  </span>
                  <h4 className="text-base font-bold text-white leading-snug">
                    {award.title}
                  </h4>
                  <p className="text-xs font-medium text-cyan-300">
                    {award.subtitle}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed pt-1">
                    {award.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
