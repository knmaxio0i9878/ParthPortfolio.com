import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronUpIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";
import { Reveal } from "./MotionPrimitives";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const links = [
    {
      label: "Phone",
      value: PROFILE.phoneShow,
      href: PROFILE.phoneLink,
      icon: PhoneIcon,
      external: false,
    },
    {
      label: "GitHub",
      value: PROFILE.githubHandle,
      href: PROFILE.githubUrl,
      icon: GitHubIcon,
      external: true,
    },
    {
      label: "LinkedIn",
      value: PROFILE.name,
      href: PROFILE.linkedinUrl,
      icon: LinkedInIcon,
      external: true,
    },
  ];

  return (
    <footer
      id="contact"
      className="border-t border-slate-200/70 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_14px_40px_-18px_rgba(15,23,42,0.08)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-50 blur-2xl"
            />

            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
                  Get in Touch
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.7rem]">
                  Have a role or project in mind?
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-[15px]">
                  I’m open to full-stack engineering opportunities, internships, and collaborative builds.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-600"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-white hover:text-slate-900"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5 text-slate-500" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 transition group-hover:border-indigo-200 group-hover:text-indigo-600">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block text-[11px] font-medium text-slate-500">
                          {item.label}
                        </span>
                        <span className="text-sm font-semibold text-slate-900">
                          {item.value}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRightIcon className="h-4 w-4 text-slate-400 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600" />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
          >
            Back to top
            <ChevronUpIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
