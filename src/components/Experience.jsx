'use client';

import { motion } from 'framer-motion';

const experience = [
  {
    role: "Software Engineer Intern",
    company: "Robo Tech Valley",
    companyUrl: "https://robotechvalley.com/",
    location: "Dhaka, Bangladesh",
    period: "September 2026 – Present",
    icon: "precision_manufacturing",
    tech: ["Next.js", "TypeScript", "React", "Node.js", "Express", "MongoDB", "React Native", "JWT", "Zod"],
    points: [
      "Redesigned the official company website with Next.js and TypeScript, covering both frontend and backend.",
      "Built the WORTEC competition platform with online registration, bKash payment and an admin dashboard; 160+ teams registered.",
      "Developed a role-based admin dashboard with live charts, search and filters, CSV export and an activity log.",
      "Built a judge scoring system that ranks teams by category and hides each judge's marks from other judges.",
      "Secured the API with JWT authentication, input validation (Zod), rate limiting and account lockout.",
      "Developed most of the frontend and backend of the Robotics Olympiad website on the team lead's initial structure; 60+ teams registered.",
      "Built the Robot Controller Pro app with React Native for Wi-Fi robot control and published it on Google Play.",
      "Built the ASM Abdul Motin biography website and deployed projects on cPanel hosting using the terminal.",
      "Managed the dashboard and the team registration desk on event day.",
    ],
  },
  {
    role: "UI/UX and Backend Development Intern",
    company: "Kishor Coder",
    location: "Remote",
    period: "August 2026 – November 2026",
    icon: "terminal",
    tech: ["Next.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL"],
    points: [
      "Developed web application features with Next.js, TypeScript, NestJS, Prisma and PostgreSQL.",
      "Tested frontend features, documented bugs and proposed fixes with a remote team.",
    ],
  },
];

const achievements = [
  "Received an Organizer Certificate for the 6th International Robotics Olympiad.",
  "Awarded a crest by the International Robotics Olympiad organizers.",
];

const Experience = () => {
  return (
    <section className="py-20 md:py-32 bg-background relative" id="experience">
      <div className="absolute inset-0 grid-pattern opacity-5 pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="max-w-2xl mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-emerald-500 dark:text-emerald-400 text-[10px] md:text-xs font-medium uppercase tracking-[0.4em] mb-4 block drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]"
          >
            EXPERIENCE
          </motion.span>
          <h2 className="text-editorial text-[28px] sm:text-[35px] md:text-[50px] text-on-surface mb-6">
            Work <span className="text-primary italic">Experience</span>
          </h2>
        </div>

        <div className="relative space-y-8 md:pl-10">
          <div className="hidden md:block absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent"></div>

          {experience.map((job, index) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <span className="hidden md:block absolute -left-10 top-10 w-[23px] h-[23px] rounded-full bg-background border-2 border-primary shadow-[0_0_12px_rgba(34,197,94,0.5)]"></span>

              <div className="glass-card p-6 md:p-10 rounded-[24px] md:rounded-[40px]">
                <div className="flex flex-col sm:flex-row gap-5 sm:items-start sm:justify-between mb-6">
                  <div className="flex gap-5 items-start">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-primary text-2xl">{job.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground font-syne uppercase tracking-tight">
                        {job.role}
                      </h3>
                      <p className="text-primary font-semibold mt-1">
                        {job.companyUrl ? (
                          <a href={job.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            {job.company}
                          </a>
                        ) : (
                          job.company
                        )}
                        <span className="text-muted font-normal"> · {job.location}</span>
                      </p>
                    </div>
                  </div>
                  <span className="self-start px-3 py-1 bg-primary/5 text-primary text-[10px] font-bold uppercase rounded-full border border-primary/20 whitespace-nowrap">
                    {job.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-6">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-muted text-sm md:text-base leading-relaxed">
                      <span className="material-symbols-outlined text-primary text-base mt-0.5 flex-shrink-0">check_circle</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-surface-variant/40 border border-border text-[10px] font-mono uppercase tracking-wider text-on-surface-variant">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card mt-12 p-6 md:p-10 rounded-[24px] md:rounded-[40px]"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-2xl">emoji_events</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground font-syne uppercase tracking-tight">
              Achievements
            </h3>
          </div>
          <ul className="space-y-3">
            {achievements.map((a) => (
              <li key={a} className="flex gap-3 text-muted text-sm md:text-base leading-relaxed">
                <span className="material-symbols-outlined text-primary text-base mt-0.5 flex-shrink-0">workspace_premium</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
