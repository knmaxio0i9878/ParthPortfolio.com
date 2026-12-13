import { useMemo, useState } from "react";
import {
  CATEGORY_META,
  PROJECT_CATEGORIES,
  PROJECTS,
} from "../data/portfolioData";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  GlobeIcon,
  SparklesIcon,
} from "./Icons";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const counts = useMemo(() => {
    const map = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          subtitle="Full-stack web platforms, Vibe-coded Cloudflare deployments, AI/ML chatbots, and Java Spring Boot projects."
        />

        {/* Category Filter Tabs */}
        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-2xs"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? "bg-slate-900 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {counts[category] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Project Cards Grid */}
      <div
        key={selectedCategory}
        className="mt-8 grid gap-5 md:grid-cols-2"
      >
        {filteredProjects.map((project, index) => {
          const meta = CATEGORY_META[project.category] || CATEGORY_META["MERN Stack"];
          const isVibeCoded = project.category === "MERN Stack (Vibe Coding)";

          return (
            <article
              key={project.id}
              style={{ animationDelay: `${index * 65}ms` }}
              className={`animate-card-in card-shine group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-16px_rgba(15,23,42,0.12)] ${meta.hoverBorder}`}
            >
              {/* Top metadata row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badgeBg} ${meta.badgeText} ${meta.badgeBorder}`}
                >
                  {isVibeCoded ? (
                    <SparklesIcon className="h-3 w-3" />
                  ) : (
                    <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                  )}
                  {project.category}
                </span>

                <div className="flex items-center gap-1.5">
                  {project.hostedOn && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      <GlobeIcon className="h-3 w-3 text-slate-400" />
                      {project.hostedOn}
                    </span>
                  )}
                  {project.live && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live
                    </span>
                  )}
                </div>
              </div>

              {/* Title & subtitle */}
              <div className="mt-4">
                <h3 className="text-lg font-bold tracking-tight text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[13px] font-medium text-slate-500">
                  {project.subtitle}
                </p>
              </div>

              {/* Key features */}
              <ul className="mt-4 space-y-2 text-[13.5px] leading-relaxed text-slate-600">
                {project.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${meta.dot}`}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Tech stack pills */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 text-[11.5px] font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-600"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                )}

                {project.code.map((repo) => (
                  <a
                    key={repo.href}
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-slate-500" />
                    <span>
                      {repo.label === "View code" ? "View Code" : `${repo.label} Code`}
                    </span>
                  </a>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
