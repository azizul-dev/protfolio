'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, animate, useInView } from 'framer-motion';
import BorderTrace from './animation/BorderTrace';

const experience = [
  {
    id: "robo-tech-valley",
    role: "Software Engineer",
    company: "Robo Tech Valley",
    companyUrl: "https://robotechvalley.com/",
    location: "Dhaka, Bangladesh",
    period: "Sep 2026 – Present",
    current: true,
    icon: "precision_manufacturing",
    stats: [
      { value: 160, suffix: "+", label: "Teams on WORTEC" },
      { value: 60, suffix: "+", label: "Teams on Olympiad" },
      { value: 1, suffix: "", label: "App on Google Play" },
    ],
    tech: ["Next.js", "TypeScript", "React", "Node.js", "Express", "MongoDB", "React Native", "JWT", "Zod", "cPanel"],
    log: [
      { type: "feat", text: "Redesigned the official company website with Next.js and TypeScript, covering both frontend and backend." },
      { type: "feat", text: "Built the WORTEC competition platform with online registration, bKash payment and an admin dashboard; 160+ teams registered." },
      { type: "feat", text: "Developed a role-based admin dashboard with live charts, search and filters, CSV export and an activity log." },
      { type: "feat", text: "Built a judge scoring system that ranks teams by category and hides each judge's marks from other judges." },
      { type: "sec", text: "Secured the API with JWT authentication, input validation (Zod), rate limiting and account lockout." },
      { type: "feat", text: "Developed most of the frontend and backend of the Robotics Olympiad website on the team lead's initial structure; 60+ teams registered." },
      { type: "app", text: "Built the Robot Controller Pro app with React Native for Wi-Fi robot control and published it on Google Play." },
      { type: "ship", text: "Built the ASM Abdul Motin biography website and deployed projects on cPanel hosting using the terminal." },
      { type: "ops", text: "Managed the dashboard and the team registration desk on event day." },
    ],
  },
  {
    id: "kishor-coder",
    role: "UI/UX and Backend Development Intern",
    company: "Kishor Coder",
    location: "Remote",
    period: "Aug 2026 – Nov 2026",
    current: false,
    icon: "terminal",
    stats: [
      { value: 4, suffix: "", label: "Months remote" },
      { value: 5, suffix: "", label: "Core technologies" },
    ],
    tech: ["Next.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL"],
    log: [
      { type: "feat", text: "Developed web application features with Next.js, TypeScript, NestJS, Prisma and PostgreSQL." },
      { type: "test", text: "Tested frontend features, documented bugs and proposed fixes with a remote team." },
    ],
  },
];

const achievements = [
  { icon: "workspace_premium", title: "Organizer Certificate", text: "6th International Robotics Olympiad" },
  { icon: "military_tech", title: "Honorary Crest", text: "Awarded by the International Robotics Olympiad organizers" },
];

const typeStyles = {
  feat: "text-primary border-primary/30 bg-primary/10",
  sec: "text-amber-500 border-amber-500/30 bg-amber-500/10",
  app: "text-sky-500 border-sky-500/30 bg-sky-500/10",
  ship: "text-violet-500 border-violet-500/30 bg-violet-500/10",
  ops: "text-pink-500 border-pink-500/30 bg-pink-500/10",
  test: "text-cyan-500 border-cyan-500/30 bg-cyan-500/10",
};

// Short, stable fake commit hash for each line, so it reads like a git log.
const hashFor = (company, i) => {
  let h = 0x811c9dc5 ^ (i * 0x9e3779b1);
  const s = `${company}:${i}:${company.length * (i + 3)}`;
  for (let c = 0; c < s.length; c++) {
    h ^= s.charCodeAt(c);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995) >>> 0;
  return h.toString(16).padStart(8, "0").slice(0, 7);
};

const CountUp = ({ to, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

const Experience = () => {
  const [active, setActive] = useState(0);
  const job = experience[active];

  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden" id="experience">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none"></div>

      {/* Scanning light, same as the hero */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: '250%' }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute top-0 bottom-0 w-40 bg-gradient-to-r from-transparent via-primary/5 to-transparent skew-x-12 pointer-events-none"
      />
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-emerald-500 dark:text-emerald-400 text-[10px] md:text-xs font-medium uppercase tracking-[0.4em] mb-4 block drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]"
            >
              EXPERIENCE
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-editorial text-[30px] sm:text-[45px] md:text-[65px] text-foreground"
            >
              Where I <span className="text-primary italic">Ship</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-mono text-xs text-muted max-w-sm"
          >
            <span className="text-primary">$</span> git log --author=&quot;azizul&quot; --all
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="inline-block w-2 h-4 bg-primary align-middle ml-1"
            />
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 lg:gap-10">
          {/* Company switcher */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0 lg:sticky lg:top-32 lg:self-start -mx-6 px-6 lg:mx-0 lg:px-0">
            {experience.map((item, i) => {
              const isActive = i === active;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(i)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative shrink-0 min-w-[240px] lg:min-w-0 text-left rounded-2xl p-5 border transition-colors duration-300 ${
                    isActive
                      ? 'border-primary/40 bg-primary/5'
                      : 'border-border bg-surface-variant/30 hover:border-primary/20'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="exp-active-bar"
                      className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-primary shadow-[0_0_12px_rgba(34,197,94,0.8)]"
                    />
                  )}
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] text-muted">0{i + 1} / 0{experience.length}</span>
                    {item.current ? (
                      <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-primary">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Now
                      </span>
                    ) : (
                      <span className="text-[9px] font-bold uppercase tracking-widest text-muted">Done</span>
                    )}
                  </div>
                  <div className={`font-syne text-lg font-bold uppercase tracking-tight ${isActive ? 'text-foreground' : 'text-on-surface-variant'}`}>
                    {item.company}
                  </div>
                  <div className="font-mono text-[10px] text-muted mt-1">{item.period}</div>
                </motion.button>
              );
            })}
          </div>

          {/* Terminal panel */}
          <BorderTrace className="rounded-[28px]">
            <div
              className="glass-card rounded-[27px] overflow-hidden relative"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              {/* Cursor spotlight */}
              <div
                className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(500px circle at var(--mx, 50%) var(--my, 0px), rgba(34,197,94,0.10), transparent 45%)' }}
              />
              {/* Window chrome */}
              <div className="relative z-10 flex items-center gap-3 px-5 md:px-6 py-3.5 border-b border-border bg-surface-variant/40">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-primary/80"></span>
                </div>
                <span className="font-mono text-[11px] text-muted truncate">
                  ~/experience/<span className="text-primary">{job.id}</span>
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 p-6 md:p-10"
                >
                  {/* Role header */}
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-8">
                    <motion.div
                      initial={{ rotate: -90, scale: 0.5 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 14 }}
                      className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-primary text-3xl">{job.icon}</span>
                    </motion.div>
                    <div>
                      <h3 className="font-syne text-xl sm:text-2xl lg:text-4xl font-extrabold uppercase tracking-tight text-foreground leading-tight break-words">
                        {job.role}
                      </h3>
                      <p className="mt-2 text-sm md:text-base">
                        {job.companyUrl ? (
                          <a
                            href={job.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary font-semibold hover:underline underline-offset-4"
                          >
                            @{job.company}
                          </a>
                        ) : (
                          <span className="text-primary font-semibold">@{job.company}</span>
                        )}
                        <span className="text-muted"> · {job.location} · {job.period}</span>
                      </p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className={`grid gap-2 sm:gap-3 mb-10 ${job.stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                    {job.stats.map((s, i) => (
                      <motion.div
                        key={s.label}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.1 }}
                        whileHover={{ y: -4 }}
                        className="relative rounded-2xl border border-border bg-surface-variant/30 p-3 sm:p-4 md:p-5 overflow-hidden group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative font-syne text-base sm:text-2xl md:text-4xl font-extrabold text-primary">
                          <CountUp to={s.value} suffix={s.suffix} />
                        </div>
                        <div className="relative text-[9px] md:text-[10px] font-mono uppercase tracking-widest text-muted mt-1">
                          {s.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Git log */}
                  <div className="font-mono text-[11px] text-muted mb-4">
                    <span className="text-primary">$</span> git log --oneline {job.id}
                  </div>
                  <div className="relative pl-6">
                    <motion.span
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 1.2, ease: 'easeInOut' }}
                      className="absolute left-[5px] top-1 bottom-1 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent origin-top"
                    />
                    <ul className="space-y-4">
                      {job.log.map((entry, i) => (
                        <motion.li
                          key={entry.text}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.25 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                          className="relative group"
                        >
                          <span className="absolute -left-6 top-1.5 w-[11px] h-[11px] rounded-full border-2 border-primary bg-background group-hover:bg-primary group-hover:shadow-[0_0_10px_rgba(34,197,94,0.8)] transition-all duration-300"></span>
                          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="font-mono text-[10px] text-amber-500/80">{hashFor(job.id, i)}</span>
                              <span className={`font-mono text-[9px] uppercase px-1.5 py-0.5 rounded border ${typeStyles[entry.type]}`}>
                                {entry.type}
                              </span>
                            </div>
                            <p className="text-sm md:text-[15px] text-on-surface-variant leading-relaxed group-hover:text-foreground transition-colors duration-300">
                              {entry.text}
                            </p>
                          </div>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech */}
                  <div className="mt-10 pt-6 border-t border-dashed border-border">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-3">Stack used</div>
                    <div className="flex flex-wrap gap-2">
                      {job.tech.map((t, i) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 + i * 0.04, type: 'spring', stiffness: 260, damping: 18 }}
                          whileHover={{ y: -3, scale: 1.05 }}
                          className="cursor-default px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-bold uppercase tracking-wider text-primary hover:bg-primary hover:text-black transition-colors duration-300"
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </BorderTrace>
        </div>

        {/* Achievements */}
        <div className="mt-16 md:mt-20">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-emerald-500 dark:text-emerald-400 text-[10px] md:text-xs font-medium uppercase tracking-[0.4em]">
              Achievements
            </span>
            <span className="flex-1 h-px bg-gradient-to-r from-primary/40 to-transparent"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, ease: [0.16, 1, 0.3, 1], duration: 0.7 }}
                whileHover={{ y: -6 }}
                className="glass-card relative overflow-hidden rounded-[24px] p-6 md:p-8 flex items-center gap-5 group"
              >
                {/* Shine sweep */}
                <motion.span
                  initial={{ x: '-120%' }}
                  animate={{ x: '320%' }}
                  transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2 + i, ease: 'easeInOut' }}
                  className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-primary/10 to-transparent skew-x-12 pointer-events-none"
                />
                <motion.div
                  animate={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 1.5 }}
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/25 to-primary/5 border border-primary/30 flex items-center justify-center shrink-0 group-hover:shadow-[0_0_24px_rgba(34,197,94,0.35)] transition-shadow duration-500"
                >
                  <span className="material-symbols-outlined text-primary text-3xl">{a.icon}</span>
                </motion.div>
                <div className="relative">
                  <h4 className="font-syne text-lg md:text-xl font-bold uppercase tracking-tight text-foreground">{a.title}</h4>
                  <p className="text-sm text-muted mt-1">{a.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
