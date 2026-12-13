import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";

export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, seen] = useInView(0.12);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        seen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-500 transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function AnimatedScore({ value, seen }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!seen) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 1200;

    const frame = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [seen, value]);

  return <span>{display.toFixed(2)}</span>;
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.7rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
