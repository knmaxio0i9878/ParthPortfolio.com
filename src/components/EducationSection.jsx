import { COLLEGE_TIMELINE, SCHOOL_SCORES } from "../data/portfolioData";
import { useInView } from "../hooks/useInView";
import { CheckIcon, GraduationCapIcon } from "./Icons";
import { AnimatedScore, Reveal, SectionHeading } from "./MotionPrimitives";

function SchoolCard({ item }) {
  const [ref, seen] = useInView(0.35);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-base font-bold text-slate-900">{item.label}</p>
          <p className="mt-0.5 text-[13px] text-slate-600">{item.board}</p>
          <p className="mt-0.5 text-xs text-slate-400">{item.school}</p>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {item.years}
        </span>
      </div>

      <div className="mt-5 flex items-baseline gap-1">
        <span
          className="text-2xl font-bold tabular-nums tracking-tight sm:text-3xl"
          style={{ color: item.accent }}
        >
          <AnimatedScore value={item.value} seen={seen} />
        </span>
        <span className="text-sm font-semibold text-slate-500">%</span>
      </div>

      <div
        className="mt-3 h-2 overflow-hidden rounded-full"
        style={{ backgroundColor: item.track }}
      >
        <div
          className="h-full rounded-full transition-all duration-[1200ms] ease-out"
          style={{
            width: seen ? `${item.value}%` : "0%",
            backgroundColor: item.accent,
          }}
        />
      </div>
    </div>
  );
}

export default function EducationSection() {
  return (
    <section
      id="education"
      className="border-y border-slate-200/70 bg-white/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Journey"
          title="Education"
          subtitle="Consistent progression from secondary school in Gujarat through computer applications and postgraduate IT studies."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.15fr]">
          {/* School */}
          <div>
            <Reveal>
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <GraduationCapIcon className="h-4 w-4 text-indigo-600" />
                School · Shayona International School
              </div>
            </Reveal>
            <div className="space-y-4">
              {SCHOOL_SCORES.map((item, idx) => (
                <Reveal key={item.label} delay={idx * 100}>
                  <SchoolCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>

          {/* College Timeline */}
          <div>
            <Reveal>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <GraduationCapIcon className="h-4 w-4 text-teal-600" />
                  Higher Education · College
                </span>
                <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-slate-800" /> Completed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-indigo-500" /> In Progress
                  </span>
                </div>
              </div>
            </Reveal>

            <ol className="relative space-y-4">
              <span
                aria-hidden="true"
                className="absolute bottom-6 left-4 top-6 w-px bg-gradient-to-b from-slate-300 via-indigo-200 to-transparent"
              />

              {COLLEGE_TIMELINE.map((c, idx) => (
                <li key={c.step} className="relative pl-11">
                  <span
                    className={`absolute left-0 top-5 grid h-8 w-8 place-items-center rounded-full text-xs font-bold ring-4 ring-[#F8FAFC] ${
                      c.done
                        ? "bg-slate-900 text-white"
                        : "border-2 border-indigo-500 bg-white text-indigo-700"
                    }`}
                  >
                    {c.done ? <CheckIcon className="h-3.5 w-3.5" /> : c.step}
                    {!c.done && (
                      <span className="animate-pulse-ring absolute inset-0 rounded-full border border-indigo-400" />
                    )}
                  </span>

                  <Reveal delay={idx * 120}>
                    <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                          Step {c.step} · {c.level}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            c.done
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-indigo-50 text-indigo-700"
                          }`}
                        >
                          {c.done ? "Completed" : "In Progress"}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-bold text-slate-900 sm:text-[17px]">
                        {c.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-slate-600">{c.place}</p>

                      <div className="mt-4 inline-flex items-baseline gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2">
                        <span className="text-lg font-bold text-indigo-700 sm:text-xl">
                          {c.metric}
                        </span>
                        <span className="text-xs font-medium text-slate-600">
                          {c.label}
                        </span>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
