import { useState } from 'react';
import {
  ArrowRight,
  Copy,
  Check,
  Github,
  Linkedin,
  GraduationCap,
  Award,
  MapPin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Hero() {
  const [copied, setCopied] = useState(false);
  const { profile } = PORTFOLIO_DATA;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="hero" className="relative pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Personal Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {profile.availability}
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-mono text-cyan-400 tracking-wide">
                {profile.greeting}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                {profile.headline}{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                  {profile.headlineAccent}
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
              {profile.bio}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-semibold text-sm hover:from-cyan-300 hover:to-teal-300 transition shadow-lg shadow-cyan-500/20"
              >
                About Me
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-900 border border-slate-800 text-slate-200 hover:border-cyan-500/40 hover:text-cyan-300 text-sm font-medium transition"
              >
                View Projects
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-surface-900/60 border border-slate-800/80 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 text-sm font-medium transition"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Row */}
            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-slate-400">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-400 transition"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-400 transition"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <MapPin className="w-4 h-4 text-cyan-400" />
                {profile.location}
              </span>
            </div>
          </div>

          {/* Right Column: Profile Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-surface-900/90 border border-slate-800/90 shadow-2xl shadow-black/40 p-6 space-y-5 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                    Profile Snapshot
                  </div>
                  <h2 className="text-xl font-bold text-white mt-0.5">
                    {profile.fullName}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">{profile.role}</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono">
                  CGPA 9.7/10
                </span>
              </div>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3 rounded-xl bg-surface-950/80 border border-slate-800/80 p-3.5">
                  <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">B.Sc. Data Science (2026)</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Department of Technology, SPPU, Pune
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-surface-950/80 border border-slate-800/80 p-3.5">
                  <Sparkles className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Core Engineering Focus</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      ML &amp; RAG Pipelines • Real-Time Voice AI • FastAPI &amp; React
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-surface-950/80 border border-slate-800/80 p-3.5">
                  <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Guinness World Record Intern</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      160-hr Large-Scale Data Internship at SPPU (Dec 2024)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
