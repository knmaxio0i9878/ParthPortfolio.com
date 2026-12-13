import { COMPETENCIES, SKILL_GROUPS } from "../data/portfolioData";
import { CodeBracketIcon, CpuIcon, LayersIcon } from "./Icons";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ICONS = [LayersIcon, CodeBracketIcon, CpuIcon];

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Profile & Craft"
        title="About Me"
        subtitle="Combining solid computer science fundamentals with modern full-stack engineering, AI-assisted development, and practical cloud deployment."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {COMPETENCIES.map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <Reveal key={item.title} delay={idx * 90}>
              <article className="card-shine group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_14px_30px_-14px_rgba(79,70,229,0.16)]">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={180} className="mt-6">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs sm:p-6">
          <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Technical Toolkit
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div key={group.group} className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                  {group.group}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
