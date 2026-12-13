import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolioData";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  SparklesIcon,
} from "./Icons";

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]/60"
    >
      {/* Subtle grid & ambient light orbs */}
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-reverse pointer-events-none absolute -bottom-24 left-[4%] h-72 w-72 rounded-full bg-sky-100/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.95fr] lg:gap-12">
          {/* Left column: personal intro */}
          <div>
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </div>

            <h1
              style={{ animationDelay: "80ms" }}
              className="animate-fade-up mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.625rem] lg:leading-[1.15]"
            >
              Hi, I’m{" "}
              <span className="bg-gradient-to-r from-slate-900 via-indigo-700 to-teal-700 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>

            <div
              style={{ animationDelay: "150ms" }}
              className="animate-fade-up mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-600 sm:text-[15px]"
            >
              <span className="font-medium text-slate-700">Specializing in</span>
              <span
                key={roleIndex}
                className="animate-role-fade inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/80 bg-indigo-50/80 px-2.5 py-0.5 text-[13px] font-semibold text-indigo-700"
              >
                <SparklesIcon className="h-3 w-3 text-indigo-500" />
                {PROFILE.rotatingRoles[roleIndex]}
              </span>
            </div>

            <p
              style={{ animationDelay: "220ms" }}
              className="animate-fade-up mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]"
            >
              {PROFILE.bio}
            </p>

            <div
              style={{ animationDelay: "290ms" }}
              className="animate-fade-up mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-600"
              >
                Explore Projects
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                Contact Me
              </a>
            </div>

            <div
              style={{ animationDelay: "350ms" }}
              className="animate-fade-up mt-7 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-500"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-slate-900"
              >
                <GitHubIcon className="h-4 w-4" />
                github.com/{PROFILE.githubHandle}
              </a>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-indigo-700"
              >
                <LinkedInIcon className="h-4 w-4 text-slate-600" />
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition hover:text-slate-900"
              >
                <MailIcon className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right column: personal profile card */}
          <div style={{ animationDelay: "220ms" }} className="animate-fade-up">
            <div className="card-shine rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)] backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-900 to-indigo-700 text-lg font-bold tracking-tight text-white shadow-sm">
                    {PROFILE.initials}
                    <span
                      title="Available for work"
                      className="absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500"
                    />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      {PROFILE.name}
                    </h2>
                    <p className="text-[13px] font-medium text-indigo-600">
                      {PROFILE.roleTitle}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500">
                      <MapPinIcon className="h-3.5 w-3.5 text-slate-400" />
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
                <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono-label text-[11px] font-medium text-slate-600 sm:inline-block">
                  Profile
                </span>
              </div>

              <div className="mt-5 space-y-2.5 rounded-xl border border-slate-100 bg-slate-50/75 p-4 text-[13px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Degree</span>
                  <span className="text-right font-medium text-slate-800">
                    M.Sc. IT (Ongoing) · BCA 83.8%
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Core Stack</span>
                  <span className="text-right font-medium text-slate-800">
                    MERN · Java Spring · AI/ML
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Deployments</span>
                  <span className="text-right font-medium text-slate-800">
                    Cloudflare Workers &amp; Vercel
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {PROFILE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-center transition hover:border-indigo-200 hover:bg-indigo-50/30"
                  >
                    <p className="text-base font-bold text-slate-900 sm:text-lg">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {["React", "Node.js", "MongoDB", "Express", "Spring Boot", "Python / RAG"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11.5px] font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
