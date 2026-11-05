import { useEffect, useRef, useState } from "react";

/* Red · black · white palette
   page #FFFFFF · ink #0B0B0B · muted #4A4A4A · soft #F4F4F4
   red #E10600 · deep red #B00000 / #7A0000 · black #0B0B0B */

const GH = "https://github.com/knmaxio0i9878";
const PHONE_SHOW = "+91 8140952934";
const PHONE_LINK = "tel:+918140952934";
const NAV = [["home", "Home"], ["education", "Education"], ["projects", "Projects"], ["contact", "Contact"]];

const TOPICS = [
  {
    name: "MERN Stack", tag: "MongoDB · Express · React · Node", color: "#E10600", tint: "#FDE8E6",
    projects: [
      {
        title: "Astroanekant", sub: "Astrology e-commerce platform", live: "https://astroanekant.com",
        code: [
          ["Frontend", "https://github.com/TirthDoshi2184/Astro_Anikant_Frontend"],
          ["Backend", "https://github.com/knmaxio0i9878/AstroAnikantBackend_2"],
        ],
        points: ["Storefront for handwear, neck-malas and finger-rings", "Appointment booking with the astrologer", "Customization module for bespoke wearables", "Secure payments with Razorpay"],
        stack: ["MongoDB", "Express.js", "React", "Node.js", "Razorpay"],
      },
      {
        title: "AdVUE", sub: "Advertising platform for agencies", live: "https://ad-vue-front-end-1908.vercel.app",
        code: [
          ["Frontend", "https://github.com/knmaxio0i9878/AdVUE-FrontEnd"],
          ["Backend", "https://github.com/knmaxio0i9878/AdVUE-BackEnd"],
        ],
        points: ["Agencies promote client products at market level", "Pricing engine for hoardings and kiosks by size", "Customization module for client needs", "Secure payments with Razorpay"],
        stack: ["MongoDB", "Express.js", "React", "Node.js", "Razorpay"],
      },
      {
        title: "Learning Management System", sub: "Online learning platform like Unacademy and BYJU'S", live: null,
        code: [
          ["Frontend", "https://github.com/knmaxio0i9878/LMS_Frontend"],
          ["Backend", "https://github.com/knmaxio0i9878/LMS_Backend"],
        ],
        points: [
          "A full learning platform in the style of Unacademy and BYJU'S, where students browse and enroll in courses",
          "Instructors upload and manage course content, lectures and study material",
          "Student dashboard to follow enrolled courses and track learning progress",
          "Secure login with separate access for students and instructors",
          "REST APIs built with Node and Express, with course and user data stored in MongoDB",
        ],
        stack: ["MongoDB", "Express.js", "React", "Node.js"],
      },
      {
        title: "CoinCue", sub: "Crypto portfolio and exchange price gap tracker", live: "https://coin-cue-ui-ux.vercel.app/",
        code: [["View code", "https://github.com/knmaxio0i9878/CoinCue_UI-UX"]],
        points: [
          "Tracks your crypto portfolio balance in one clear dashboard",
          "Shows how much of each crypto you should sell",
          "Compares prices across exchanges to reveal the price gap",
          "Sends gap alerts when the difference crosses the level you set",
        ],
        stack: ["React", "UI/UX Design", "Crypto Price Data", "Vercel"],
      },
    ],
  },
  {
    name: "AI / ML", tag: "RAG · Chatbots · Prompt Engineering", color: "#0B0B0B", tint: "#EDEDED",
    projects: [
      {
        title: "Secure Life Insurance", sub: "AI chatbot for insurance queries", live: null,
        code: [["View code", "https://github.com/knmaxio0i9878/Chatbot_SecureInsurance"]],
        points: ["A chatbot that helps a person solve their life insurance queries", "Uses AI models available on OpenRouter with a model-generated API key", "Reads a pre-uploaded PDF and answers based on its content", "Integrated with a vector database"],
        stack: ["Vector Database", "AIML Libraries", "Basic Django", "Python"],
      },
      {
        title: "RAG Chatbot", sub: "Retrieval Augmented Generation with prompt engineering", live: null,
        code: [["View code", "https://github.com/knmaxio0i9878/RAG_Project"]],
        points: ["A basic RAG system built with OpenAI models, API keys and PDF loaders", "Users tell the system to act in a role, such as a Python engineer", "The chatbot generates its output based on that role and the document", "Prompt engineering gives clearer, more concise answers"],
        stack: ["AIML", "Python", "OpenAI", "Prompt Engineering"],
      },
    ],
  },
  {
    name: "Java", tag: "Java · Spring Boot", color: "#8B0000", tint: "#F6DCDC",
    projects: [
      {
        title: "E-commerce CRUD", sub: "Basic e-commerce platform in Spring", live: null,
        code: [["View code", "https://github.com/knmaxio0i9878/SpringProject_1"]],
        points: ["Create, read, update and delete operations for an e-commerce platform", "Built on the MVC pattern, with models, views and controllers kept separate", "Maven project with a clean, layered structure"],
        stack: ["Java", "Spring Boot", "MVC", "Maven"],
      },
    ],
  },
];

const COLLEGE = [
  {
    step: 1, done: true, level: "Bachelor’s degree",
    title: "Bachelor of Computer Applications (BCA)",
    place: "Khyati School of Computer Application, Gujarat University, 2022-2025",
    big: "83.8%", label: "Passed with Distinction",
    accent: "#0B0B0B", tint: "#EDEDED", ink: "#0B0B0B",
  },
  {
    step: 2, done: false, level: "Master’s degree",
    title: "Master of Science in Information Technology (MSCIT)",
    place: "St. Kabir University (SKIPS)",
    big: "Ongoing", label: "Currently pursuing",
    accent: "#E10600", tint: "#FDE8E6", ink: "#B00000",
  },
];

/* ---------- helpers ---------- */
function useSeen(t = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: t });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, [t]);
  return [ref, seen];
}

function Reveal({ children, d = 0, className = "" }) {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} style={{ transitionDelay: `${d}ms` }}
      className={`transition-all duration-700 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

function Score({ label, board, years, value, color, tint }) {
  const [ref, seen] = useSeen(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf; const t0 = performance.now();
    const tick = (t) => { const p = Math.min((t - t0) / 1400, 1); setN(value * (1 - Math.pow(1 - p, 3))); p < 1 && (raf = requestAnimationFrame(tick)); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value]);
  return (
    <div ref={ref} className="rounded-3xl p-6 shadow-[0_10px_30px_-12px_rgba(0,0,0,.25)] border border-[#E5E5E5] transition hover:-translate-y-1" style={{ background: `linear-gradient(135deg, #FFFFFF 0%, ${tint} 100%)` }}>
      <p className="font-display text-xl font-bold text-[#0B0B0B]">{label}</p>
      <p className="mt-1 text-sm text-[#4A4A4A]">{board}</p>
      <p className="mt-5 font-display text-5xl font-extrabold tabular-nums leading-none" style={{ color }}>
        {n.toFixed(2)}<span className="text-2xl">%</span>
      </p>
      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full transition-all duration-[1400ms] ease-out" style={{ width: seen ? `${value}%` : "0%", backgroundImage: `linear-gradient(90deg, ${color}, #7A0000)` }} />
      </div>
      <p className="mt-3 text-sm text-[#4A4A4A]">{years}</p>
    </div>
  );
}

/* ---------- college timeline: shows order and status clearly ---------- */
function CollegeTimeline() {
  return (
    <div className="mt-5">
      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#4A4A4A]">
        <span className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0B0B0B] text-[11px] text-white">✓</span> Completed
        </span>
        <span className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-full border-2 border-[#E10600] bg-white" /> In progress
        </span>
      </div>

      <ol className="relative space-y-6">
        <span aria-hidden="true" className="absolute bottom-6 left-5 top-8 w-1 -translate-x-1/2 rounded-full"
          style={{ backgroundImage: "linear-gradient(#0B0B0B 0%, #7A0000 60%, rgba(225,6,0,0) 100%)" }} />

        {COLLEGE.map((c, i) => (
          <li key={c.step} className="relative pl-16">
            <span className={`absolute left-0 top-5 grid h-10 w-10 place-items-center rounded-full text-base font-extrabold ring-4 ring-[#FFFFFF] ${
              c.done ? "bg-[#0B0B0B] text-white" : "border-[3px] border-[#E10600] bg-white text-[#B00000]"}`}>
              {c.done ? "✓" : c.step}
              {!c.done && <span className="dot absolute inset-0 rounded-full" />}
            </span>

            <Reveal d={i * 150}>
              <article className="flex overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_-14px_rgba(0,0,0,.3)] transition hover:-translate-y-1">
                <span className="w-2 shrink-0" style={{ backgroundImage: `linear-gradient(180deg, ${c.accent}, #0B0B0B)` }} />
                <div className="min-w-0 flex-1 p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: c.tint, color: c.ink }}>Step {c.step} · {c.level}</span>
                    <span className="rounded-full px-3 py-1 text-xs font-bold"
                      style={c.done ? { background: "#EDEDED", color: "#0B0B0B" } : { background: "#FDE8E6", color: "#B00000" }}>
                      {c.done ? "✓ Completed" : "● In progress"}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-xl font-extrabold leading-snug sm:text-2xl">{c.title}</h4>
                  <p className="mt-1 text-[#4A4A4A]">{c.place}</p>
                  <div className="mt-5 inline-flex items-center gap-4 rounded-2xl px-5 py-3" style={{ background: `linear-gradient(120deg, ${c.tint}, #FFFFFF)` }}>
                    <span className="font-display text-3xl font-extrabold" style={{ color: c.ink }}>{c.big}</span>
                    <span className="text-sm font-semibold text-[#0B0B0B]">{c.label}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- page ---------- */
export default function Portfolio() {
  const [open, setOpen] = useState(0);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#FFFFFF_0%,#FFEFEC_50%,#FFFFFF_100%)] text-[#0B0B0B] antialiased" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&display=swap');
        html{scroll-behavior:smooth}
        .font-display{font-family:'Bricolage Grotesque','Plus Jakarta Sans',sans-serif;letter-spacing:-.02em}
        section{scroll-margin-top:1rem}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
        @keyframes up{from{transform:translateY(110%)}to{transform:none}}
        @keyframes pop{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        @keyframes ping2{0%{box-shadow:0 0 0 0 rgba(225,6,0,.7)}100%{box-shadow:0 0 0 14px rgba(225,6,0,0)}}
        @keyframes ping3{0%{box-shadow:0 0 0 0 rgba(225,6,0,.6)}100%{box-shadow:0 0 0 12px rgba(225,6,0,0)}}
        @keyframes shift{to{background-position:200% 0}}
        .line{display:block;overflow:hidden;padding-bottom:.12em}
        .line>span{display:block;animation:up .9s cubic-bezier(.2,.8,.2,1) both}
        .spin{animation:spin 40s linear infinite}.bob{animation:bob 6s ease-in-out infinite}
        .pop{animation:pop .5s ease both}.dot{animation:ping2 1.6s ease-out infinite}.dot2{animation:ping3 1.6s ease-out infinite}
        a:focus-visible,button:focus-visible{outline:3px solid #B00000;outline-offset:3px}
        .grad-brand{background-image:linear-gradient(120deg,#FF2A1F 0%,#E10600 35%,#8B0000 70%,#0B0B0B 100%)}
        .grad-violet{background-image:linear-gradient(135deg,#B00000,#0B0B0B)}
        .grad-sun{background-image:linear-gradient(135deg,#E10600,#FFD6D2)}
        .grad-hero{background-image:radial-gradient(55% 55% at 92% 6%,#FF6A5E 0,transparent 70%),radial-gradient(45% 50% at 100% 100%,#0B0B0B 0,transparent 65%),radial-gradient(50% 50% at 0% 100%,#FFC9C4 0,transparent 70%),linear-gradient(160deg,#FFFFFF,#FFF1EF)}
        .gtext{background-image:linear-gradient(90deg,#E10600,#0B0B0B,#E10600,#0B0B0B,#E10600);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shift 6s linear infinite}
        @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
      `}</style>

      {/* DESKTOP SIDEBAR */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col justify-between border-r border-[#2A2A2A] bg-[linear-gradient(180deg,#0B0B0B_0%,#1A0000_55%,#8B0000_100%)] p-7 lg:flex">
        <div>
          <a href="#home" aria-label="PM home" className="grid h-12 w-12 place-items-center rounded-2xl grad-brand font-display text-xl font-extrabold text-white shadow-lg shadow-[#E10600]/30 transition hover:-rotate-6">PM</a>
          <nav className="mt-12 space-y-1">
            {NAV.map(([id, t]) => (
              <a key={id} href={`#${id}`}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition ${active === id ? "bg-[#E10600] text-white" : "text-[#BDBDBD] hover:text-white"}`}>
                <span className={`h-2 w-2 rounded-full transition-all ${active === id ? "scale-150 bg-white" : "bg-[#555555]"}`} />{t}
              </a>
            ))}
          </nav>
        </div>
        <div className="text-sm text-[#9A9A9A]">
          <p className="font-bold text-white">Parth Makwana</p>
          <p>Gujarat, India</p>
        </div>
      </aside>

      {/* MOBILE TOP BAR */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#E5E5E5] bg-white/90 px-5 py-3 backdrop-blur lg:hidden">
        <a href="#home" aria-label="PM home" className="grid h-10 w-10 place-items-center rounded-xl grad-brand font-display text-base font-extrabold text-white">PM</a>
        <a href="mailto:pmakwana1908@gmail.com" className="rounded-full grad-brand px-5 py-2 text-sm font-bold text-white shadow-md shadow-[#E10600]/30">Hire me</a>
      </header>

      {/* MOBILE BOTTOM NAV */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#E5E5E5] bg-white/95 backdrop-blur lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        {NAV.map(([id, t]) => (
          <a key={id} href={`#${id}`} className={`py-3 text-center text-xs font-bold transition ${active === id ? "text-[#B00000]" : "text-[#4A4A4A]"}`}>
            <span className={`mx-auto mb-1.5 block h-1 rounded-full transition-all ${active === id ? "w-8 grad-violet" : "w-2 bg-[#E5E5E5]"}`} />{t}
          </a>
        ))}
      </nav>

      <main className="pb-24 lg:ml-60 lg:pb-0">
        {/* HERO */}
        <section id="home" className="grad-hero relative flex min-h-[90vh] items-center overflow-hidden">
          <div className="bob absolute -right-20 top-10 h-64 w-64 rounded-full grad-brand opacity-90 sm:h-80 sm:w-80" aria-hidden="true" />
          <div className="spin absolute bottom-16 right-12 h-28 w-28 rounded-3xl grad-violet opacity-90" aria-hidden="true" />
          <div className="bob absolute bottom-40 right-1/3 h-8 w-8 rounded-full grad-sun" style={{ animationDelay: "-3s" }} aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-5xl px-6 py-16 sm:px-10">
            <p className="pop mb-6 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">
              <span className="dot2 h-2.5 w-2.5 rounded-full bg-[#E10600]" /> Open to work
            </p>
            <h1 className="font-display text-[clamp(2.8rem,9vw,6.5rem)] font-extrabold leading-[1]">
              <span className="line"><span>Parth</span></span>
              <span className="line"><span style={{ animationDelay: ".12s" }} className="gtext">Makwana</span></span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A4A4A] sm:text-lg">I build fast, secure web apps from database to interface, and I’m growing into Java Spring Boot and machine learning.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-full grad-brand px-7 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-[#E10600]/30 transition hover:-translate-y-1">See my work</a>
              <a href="#contact" className="rounded-full border-2 border-[#B00000] bg-white px-7 py-3.5 text-[15px] font-bold text-[#B00000] transition hover:-translate-y-1 hover:bg-[#F4F4F4]">Contact me</a>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="mx-auto max-w-5xl px-6 py-20 sm:px-10">
          <Reveal><h2 className="font-display text-4xl font-extrabold sm:text-5xl">Education</h2></Reveal>
          <Reveal><p className="mt-3 text-base text-[#4A4A4A] sm:text-lg">Every step up, from school to a master’s degree.</p></Reveal>

          <Reveal><h3 className="mt-12 font-display text-lg font-bold text-[#E10600]">School · Shayona International School</h3></Reveal>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Reveal><Score label="10th Standard" board="S.S.C. · Gujarat Secondary School" years="March 2020 – 2021" value={71.33} color="#E10600" tint="#FDE8E6" /></Reveal>
            <Reveal d={150}><Score label="12th Standard" board="H.S.C. · Gujarat Higher Secondary School" years="March 2021 – 2022" value={78.54} color="#0B0B0B" tint="#EDEDED" /></Reveal>
          </div>

          <Reveal><h3 className="mt-14 font-display text-lg font-bold text-[#B00000]">College</h3></Reveal>
          <CollegeTimeline />
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-5xl px-6 py-20 sm:px-10">
          <Reveal><h2 className="font-display text-4xl font-extrabold sm:text-5xl">Projects</h2></Reveal>
          <Reveal><p className="mt-3 text-base text-[#4A4A4A] sm:text-lg">Tap a topic to open the projects I built with it.</p></Reveal>

          <div className="mt-10 space-y-4">
            {TOPICS.map((t, i) => {
              const on = open === i;
              return (
                <Reveal key={t.name} d={i * 100}>
                  <div className="overflow-hidden rounded-3xl" style={{ background: `linear-gradient(135deg, #FFFFFF 0%, ${t.tint} 100%)`, boxShadow: on ? `inset 0 0 0 2px ${t.color}` : "none" }}>
                    <button onClick={() => setOpen(on ? null : i)} aria-expanded={on}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-7">
                      <span className="flex items-center gap-4">
                        <span className="h-4 w-4 shrink-0 rounded-full" style={{ backgroundColor: t.color }} />
                        <span>
                          <span className="block font-display text-2xl font-extrabold sm:text-3xl">{t.name}</span>
                          <span className="mt-0.5 block text-sm text-[#4A4A4A]">{t.tag}</span>
                        </span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="hidden rounded-full bg-white px-3 py-1 text-xs font-bold sm:block" style={{ color: t.color }}>
                          {t.projects.length ? `${t.projects.length} projects` : "Coming soon"}
                        </span>
                        <span className={`grid h-10 w-10 place-items-center rounded-full text-2xl font-bold text-white transition-transform duration-500 ${on ? "rotate-45" : ""}`} style={{ backgroundColor: t.color }}>+</span>
                      </span>
                    </button>

                    <div className={`grid transition-all duration-500 ease-in-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <div className="px-5 pb-7 sm:px-7">
                          {t.projects.length ? (
                            <div className="grid gap-5 lg:grid-cols-2">
                              {t.projects.map((p) => (
                                <article key={p.title} className="flex flex-col rounded-3xl bg-[linear-gradient(160deg,#FFFFFF_55%,#FFE1DD_100%)] p-6 shadow-sm">
                                  <p className="text-sm font-bold" style={{ color: t.color }}>{p.sub}</p>
                                  <h4 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{p.title}</h4>
                                  <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[#262626]">
                                    {p.points.map((x) => <li key={x} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm" style={{ backgroundColor: t.color }} /><span>{x}</span></li>)}
                                  </ul>
                                  <div className="mt-5 flex flex-wrap gap-2">
                                    {p.stack.map((s) => <span key={s} className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: t.tint, color: t.color }}>{s}</span>)}
                                  </div>
                                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                                    {p.live && (<a href={p.live} target="_blank" rel="noopener noreferrer" className="rounded-full grad-brand px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-[#E10600]/30 transition hover:-translate-y-1">Visit live site</a>)}
                                    {p.code.map(([label, href]) => (
                                      <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                                        className="rounded-full border-2 px-6 py-2.5 text-sm font-bold transition hover:-translate-y-1"
                                        style={{ borderColor: t.color, color: t.color }}>
                                        {label === "View code" ? label : `${label} code`}
                                      </a>
                                    ))}
                                  </div>
                                </article>
                              ))}
                            </div>
                          ) : (
                            <div className="rounded-3xl border-2 border-dashed bg-white/70 p-8 text-center" style={{ borderColor: t.color }}>
                              <p className="font-display text-xl font-bold sm:text-2xl">{t.name} projects are in progress</p>
                              <p className="mx-auto mt-2 max-w-md text-[#4A4A4A]">I’m learning and building here right now. Follow my GitHub to see the first one land.</p>
                              <a href={GH} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-full px-6 py-2.5 text-sm font-bold text-white transition hover:-translate-y-1" style={{ backgroundColor: t.color }}>Follow on GitHub</a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-5xl px-6 py-20 sm:px-10">
          <Reveal>
            <div className="rounded-[2rem] p-8 text-white sm:p-12" style={{ backgroundImage: "linear-gradient(135deg,#0B0B0B 0%,#5A0000 50%,#E10600 100%)" }}>
              <p className="font-semibold text-white/85">Have a role or project in mind?</p>
              <a href="mailto:pmakwana1908@gmail.com" className="mt-3 block break-all font-display text-[clamp(1.5rem,5vw,3.2rem)] font-extrabold leading-tight transition hover:underline">pmakwana1908@gmail.com</a>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[["Call", PHONE_SHOW, PHONE_LINK], ["GitHub", "knmaxio0i9878", GH], ["LinkedIn", "Parth Makwana", "https://www.linkedin.com/in/parth-makwana-9a49052a0/"]].map(([l, v, h]) => (
                  <a key={l} href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between rounded-2xl bg-white p-5 text-[#0B0B0B] shadow-lg shadow-black/10 transition hover:-translate-y-1">
                    <span><span className="block text-sm text-[#4A4A4A]">{l}</span><span className="font-bold">{v}</span></span>
                    <span className="text-2xl text-[#B00000] transition group-hover:translate-x-1">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <p className="mt-12 text-center text-sm text-[#4A4A4A]">© 2026 Parth Makwana</p>
        </section>
      </main>
    </div>
  );
}