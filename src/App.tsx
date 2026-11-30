import { useState } from 'react';
import { Github, Linkedin, Mail, Phone, ArrowRight, ExternalLink, Download, FileText } from 'lucide-react';
import { PORTFOLIO_DATA, type Project, type ProjectFilterTab } from './data/portfolio';
import { ProjectModal } from './components/ProjectModal';
import { SkillBadge } from './components/SkillBadge';

const FILTER_TABS: ProjectFilterTab[] = ['All', 'Data & BI', 'AI & ML'];

const BANNER_STYLES: Record<Project['accentColor'], string> = {
  cyan: 'from-blue-50 to-sky-100 text-blue-700 border-blue-200/70',
  emerald: 'from-emerald-50 to-teal-100 text-emerald-700 border-emerald-200/70',
  violet: 'from-indigo-50 to-violet-100 text-indigo-700 border-indigo-200/70',
  amber: 'from-amber-50 to-orange-100 text-amber-700 border-amber-200/70',
};

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterTab>('All');
  const { profile, skillGroups, projects, education, awards } = PORTFOLIO_DATA;

  const allSkills = skillGroups.flatMap((group) => group.skills);
  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  return (
    <div className="min-h-screen bg-white text-slate-900 border-t-4 border-blue-600">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT SIDEBAR: Profile, Contact, About, Skills */}
          <aside className="lg:col-span-4 lg:sticky lg:top-10 space-y-6">
            {/* Name & Role */}
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                {profile.fullName}
              </h1>
              <p className="text-sm text-slate-700 mt-1">{profile.role}</p>
              <p className="text-sm text-slate-500 mt-0.5">
                Based in {profile.location}
              </p>
              <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/80 inline-block px-2.5 py-1 rounded-full mt-2.5">
                {profile.availability}
              </p>
            </div>

            {/* Social Links, Resume & Email */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`${import.meta.env.BASE_URL}${profile.resumeUrl.replace(/^\//, '')}`}
                  download="Vaishnavi_Punde_Resume.pdf"
                  title="Download Resume (PDF)"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition shadow-xs"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Resume
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  title="Send Email"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-300 text-xs font-medium text-slate-700 hover:border-blue-600 hover:text-blue-600 transition"
                >
                  <Mail className="w-3.5 h-3.5" />
                  email me
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn Profile"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50 transition"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub Profile"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-100 transition"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
              </div>

              <div className="flex flex-col gap-1.5 text-xs text-slate-600">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 hover:text-blue-600 transition"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {profile.email}
                </a>
                <a
                  href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-blue-600 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  {profile.phone}
                </a>
              </div>
            </div>

            {/* About */}
            <div className="pt-5 border-t border-slate-200 space-y-2.5">
              <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                About
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {profile.aboutParagraphs[0]}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {profile.aboutParagraphs[1]}
              </p>
            </div>

            {/* Skills */}
            <div className="pt-5 border-t border-slate-200 space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {allSkills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN CONTENT: Projects, Experience, Education */}
          <main className="lg:col-span-8 space-y-12">
            {/* Projects */}
            <section id="projects" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Projects
                </h2>

                <div className="flex items-center gap-1.5">
                  {FILTER_TABS.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveFilter(tab)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                        activeFilter === tab
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-7">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="flex flex-col justify-between group"
                  >
                    <div>
                      {/* Project Thumbnail or Clean Fallback Banner */}
                      {project.imageUrl ? (
                        <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-slate-200/80 mb-3.5 bg-slate-100">
                          <img
                            src={`${import.meta.env.BASE_URL}${project.imageUrl.replace(/^\//, '')}`}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                      ) : (
                        <div
                          className={`h-36 rounded-xl bg-gradient-to-br border px-4 py-3 flex flex-col justify-between mb-3.5 ${BANNER_STYLES[project.accentColor]}`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span>{project.category}</span>
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${project.title} GitHub`}
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                GitHub
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : project.liveUrl ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${project.title} Workbook`}
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                Excel Workbook
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : project.downloadUrl ? (
                              <a
                                href={`${import.meta.env.BASE_URL}${project.downloadUrl.replace(/^\//, '')}`}
                                download
                                aria-label={`Download ${project.title}`}
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                {project.downloadLabel || 'Download File'}
                                <Download className="w-3 h-3" />
                              </a>
                            ) : null}
                          </div>
                          <div className="text-xs font-medium opacity-90 truncate">
                            {project.subtitle}
                          </div>
                        </div>
                      )}

                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>

                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition"
                      >
                        Read more
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800 transition"
                        >
                          Open Workbook
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.downloadUrl && (
                        <a
                          href={`${import.meta.env.BASE_URL}${project.downloadUrl.replace(/^\//, '')}`}
                          download
                          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition"
                        >
                          {project.downloadLabel || 'Download File'}
                          <Download className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Experience & Achievements */}
            <section className="pt-8 border-t border-slate-200 space-y-5">
              <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Experience &amp; Achievements
              </h2>

              <div className="space-y-6">
                {awards.map((award) => (
                  <div key={award.title} className="space-y-1.5">
                    <div className="text-xs text-slate-500 font-mono">
                      {award.period}
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {award.title}
                    </h3>
                    <div className="text-sm font-medium text-slate-700">
                      {award.subtitle}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed pt-1">
                      {award.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {['Data Collection', 'Data Cleaning', 'Preprocessing', 'Dataset Management'].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="pt-8 border-t border-slate-200 space-y-5">
              <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Education
              </h2>

              <div className="space-y-6">
                {education.map((edu) => (
                  <div key={edu.degree} className="space-y-1.5">
                    <div className="text-xs text-slate-500 font-mono">
                      {edu.period} • {edu.cgpa}
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {edu.degree}
                    </h3>
                    <div className="text-sm font-medium text-slate-700">
                      {edu.institution}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed pt-1">
                      {edu.highlights[0]}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-16 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            © {new Date().getFullYear()} {profile.fullName}
          </span>
          <div className="flex items-center gap-4">
            <a href={`mailto:${profile.email}`} className="hover:text-blue-600 transition">
              {profile.email}
            </a>
            <span>•</span>
            <a
              href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
              className="hover:text-blue-600 transition"
            >
              {profile.phone}
            </a>
          </div>
        </footer>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

export default App;
