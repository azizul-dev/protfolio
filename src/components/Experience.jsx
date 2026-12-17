'use client';

import { useEffect, useRef } from 'react';
import { motion, animate, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

const experience = [
  {
    id: "robo-tech-valley",
    role: "Software Engineer",
    company: "Robo Tech Valley",
    companyUrl: "https://robotechvalley.com/",
    location: "Dhaka, Bangladesh",
    period: "Sep 2026 – Present",
    current: true,
    stats: [
      { value: 60, suffix: "+", label: "Teams on WORTEC" },
      { value: 160, suffix: "+", label: "Teams on Olympiad" },
      { value: 1, suffix: "", label: "App on Google Play" },
    ],
    tech: ["Next.js", "TypeScript", "React", "Node.js", "Express", "MongoDB", "React Native", "JWT", "Zod", "cPanel"],
    work: [
      { icon: "language", title: "Company Website", text: "Redesigned the official company website with Next.js and TypeScript, covering both frontend and backend." },
      { icon: "emoji_events", title: "WORTEC Platform", text: "Built the competition platform with online registration, bKash payment and an admin dashboard.", metric: "60+ teams registered" },
      { icon: "monitoring", title: "Admin Dashboard", text: "Developed a role-based admin dashboard with live charts, search and filters, CSV export and an activity log." },
      { icon: "gavel", title: "Judge Scoring System", text: "Built a scoring system that ranks teams by category and hides each judge's marks from other judges." },
      { icon: "shield_lock", title: "API Security", text: "Secured the API with JWT authentication, input validation (Zod), rate limiting and account lockout." },
      { icon: "smart_toy", title: "Robotics Olympiad Website", text: "Developed most of the frontend and backend on the team lead's initial structure.", metric: "160+ teams registered" },
      { icon: "sports_esports", title: "Robot Controller Pro", text: "Built a React Native app for Wi-Fi robot control and published it on Google Play.", metric: "Live on Google Play" },
      { icon: "cloud_upload", title: "Biography Site & Deploys", text: "Built the ASM Abdul Motin biography website and deployed projects on cPanel hosting using the terminal." },
      { icon: "groups", title: "Event Day", text: "Managed the dashboard and the team registration desk on event day." },
    ],
  },
  {
    id: "kishor-coder",
    role: "UI/UX and Backend Development Intern",
    company: "Kishor Coder",
    location: "Remote",
    period: "Aug 2026 – Nov 2026",
    current: false,
    stats: [
      { value: 4, suffix: "", label: "Months remote" },
      { value: 5, suffix: "", label: "Core technologies" },
    ],
    tech: ["Next.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL"],
    work: [
      { icon: "code", title: "Feature Development", text: "Developed web application features with Next.js, TypeScript, NestJS, Prisma and PostgreSQL." },
      { icon: "bug_report", title: "Testing & Bug Reports", text: "Tested frontend features, documented bugs and proposed fixes with a remote team." },
    ],
  },
];

const achievements = [
  { icon: "workspace_premium", title: "Organizer Certificate", text: "6th International Robotics Olympiad" },
  { icon: "military_tech", title: "Honorary Crest", text: "Awarded by the International Robotics Olympiad organizers" },
];

const ease = [0.16, 1, 0.3, 1];

const CountUp = ({ to, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const count = useMotionValue(0);
  const text = useTransform(count, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, { duration: 1.8, ease });
    return () => {
      controls.stop();
      count.set(to);
    };
  }, [inView, to, count]);

  return <motion.span ref={ref}>{text}</motion.span>;
};

// One card on the right. It lights up while it sits in the middle of the screen.
const WorkCard = ({ item, index }) => {
  const ref = useRef(null);
  const isCenter = useInView(ref, { margin: "-50% 0px -49% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 60, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.8, ease }}
      className={`relative rounded-[28px] border p-6 md:p-8 transition-all duration-500 overflow-hidden ${
        isCenter
          ? 'border-primary/50 bg-primary/[0.06] shadow-[0_0_40px_-10px_rgba(34,197,94,0.45)] lg:scale-[1.02]'
          : 'border-border bg-surface-variant/20 lg:opacity-60'
      }`}
    >
      {/* Big outlined number */}
      <span
        className={`absolute -right-1 -bottom-8 font-syne font-extrabold text-[90px] md:text-[110px] leading-none select-none pointer-events-none transition-colors duration-500 ${
          isCenter ? 'text-primary/20' : 'text-primary/[0.06]'
        }`}
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="relative z-10 flex items-start gap-5">
        <motion.div
          animate={isCenter ? { rotate: [0, -10, 10, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border transition-colors duration-500 ${
            isCenter ? 'bg-primary text-on-primary border-primary' : 'bg-primary/10 text-primary border-primary/20'
          }`}
        >
          <span className={`material-symbols-outlined text-2xl ${isCenter ? 'text-black' : 'text-primary'}`}>{item.icon}</span>
        </motion.div>
        <div className="min-w-0">
          <h4 className="font-syne text-lg md:text-2xl font-bold uppercase tracking-tight text-foreground">{item.title}</h4>
          <p className="text-sm md:text-base text-muted leading-relaxed mt-2">{item.text}</p>
          {item.metric && (
            <span className="inline-flex items-center gap-1.5 mt-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              {item.metric}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const CompanyChapter = ({ job, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const pct = useTransform(progress, (v) => `${Math.round(Math.min(Math.max(v, 0), 1) * 100)}%`);

  return (
    <div ref={ref} className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-16">
      {/* Left: sticky chapter title */}
      <div className="lg:sticky lg:top-32 lg:self-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="font-mono text-xs text-primary">CHAPTER {String(index + 1).padStart(2, '0')}</span>
            <span className="h-px w-10 bg-primary/40"></span>
            {job.current ? (
              <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Current role
              </span>
            ) : (
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Completed</span>
            )}
          </div>

          <h3 className="text-editorial text-[34px] sm:text-[48px] lg:text-[46px] xl:text-[64px] leading-[0.95] uppercase text-foreground">
            {job.company.split(' ').map((w, i, arr) => (
              <span key={w + i} className={i === arr.length - 1 ? 'text-primary italic' : ''}>
                {w}{i < arr.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h3>

          <p className="mt-5 text-lg md:text-xl font-semibold text-foreground">{job.role}</p>
          <p className="mt-1 font-mono text-xs text-muted">
            {job.period} · {job.location}
            {job.companyUrl && (
              <>
                {' · '}
                <a href={job.companyUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-4">
                  website ↗
                </a>
              </>
            )}
          </p>

          {/* Stats */}
          <div className={`mt-8 grid gap-3 sm:gap-4 ${job.stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2 max-w-sm'}`}>
            {job.stats.map((s) => (
              <div key={s.label}>
                <div className="font-syne text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-extrabold text-primary leading-none">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-[10px] font-mono uppercase tracking-widest text-muted">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Tech */}
          <div className="mt-8 flex flex-wrap gap-2">
            {job.tech.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.04 }}
                className="px-3 py-1.5 rounded-full border border-border bg-surface-variant/40 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant hover:border-primary/40 hover:text-primary transition-colors duration-300"
              >
                {t}
              </motion.span>
            ))}
          </div>

          {/* Scroll progress through this chapter */}
          <div className="hidden lg:flex items-center gap-4 mt-10">
            <div className="relative h-[3px] flex-1 max-w-[260px] rounded-full bg-border overflow-hidden">
              <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-primary shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
            </div>
            <motion.span className="font-mono text-xs text-primary w-10">{pct}</motion.span>
          </div>
        </motion.div>
      </div>

      {/* Right: the work, one card at a time */}
      <div className="relative space-y-5 lg:space-y-7 lg:py-[10vh]">
        {job.work.map((item, i) => (
          <WorkCard key={item.title} item={item} index={i} />
        ))}
      </div>
    </div>
  );
};

const Experience = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const marqueeX = useTransform(scrollYProgress, [0, 1], ['5%', '-45%']);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-background relative overflow-x-clip" id="experience">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none"></div>
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Giant outlined word that slides as you scroll */}
      <motion.div
        style={{ x: marqueeX, WebkitTextStroke: '1px rgba(34,197,94,0.18)' }}
        className="absolute top-10 md:top-16 left-0 whitespace-nowrap font-syne font-extrabold uppercase text-transparent text-[90px] md:text-[180px] leading-none pointer-events-none select-none"
      >
        Experience · Build · Ship · Experience · Build · Ship
      </motion.div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="max-w-2xl mb-20 md:mb-28 pt-10 md:pt-24">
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
            transition={{ duration: 0.8, ease }}
            className="text-editorial text-[32px] sm:text-[45px] md:text-[65px] text-foreground"
          >
            The Work <span className="text-primary italic">So Far</span>
          </motion.h2>
          <p className="text-muted text-lg mt-4">
            Scroll through what I have built, shipped and run in production.
          </p>
        </div>

        <div className="space-y-28 md:space-y-40">
          {experience.map((job, i) => (
            <CompanyChapter key={job.id} job={job} index={i} />
          ))}
        </div>

        {/* Achievements */}
        <div className="mt-28 md:mt-40">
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
                transition={{ delay: i * 0.12, ease, duration: 0.7 }}
                whileHover={{ y: -6 }}
                className="glass-card relative overflow-hidden rounded-[24px] p-6 md:p-8 flex items-center gap-5 group"
              >
                <motion.span
                  initial={{ x: '-120%' }}
                  animate={{ x: '320%' }}
                  transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2 + i, ease: 'easeInOut' }}
                  className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-primary/10 to-transparent skew-x-12 pointer-events-none"
                />
                <motion.div
                  animate={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 1.5 }}
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/25 to-primary/5 border border-primary/30 flex items-center justify-center shrink-0"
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
