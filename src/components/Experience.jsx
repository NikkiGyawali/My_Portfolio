import { motion } from "framer-motion";
import { experience, mentorSpotlight } from "../data";
import SectionHeading from "./SectionHeading";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const persona = {
  developer: { label: "Developer", chip: "text-dev-text bg-dev-soft", bar: "bg-dev" },
  mentor: { label: "Mentor", chip: "text-mentor-text bg-mentor-soft", bar: "bg-mentor" },
};

export default function Experience() {
  return (
    <section id="work" className="max-w-5xl mx-auto px-6 py-20 border-t border-hairline">
      <SectionHeading index="01" title="Experience" note="most recent first" />

      {/* Mentor spotlight */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={item}
        className="card p-7 sm:p-8 mb-8 bg-mentor-soft border-0 relative overflow-hidden"
      >
        <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-mentor/10" aria-hidden="true" />
        <div className="relative flex flex-col sm:flex-row gap-6 sm:items-center">
          <div className="shrink-0">
            <p className="font-display text-4xl text-mentor-text">{mentorSpotlight.stat}</p>
            <p className="font-mono text-[11px] text-ink-dim uppercase tracking-wide mt-1 max-w-[8rem]">{mentorSpotlight.label}</p>
          </div>
          <div className="sm:border-l sm:border-mentor/25 sm:pl-6">
            <p className="font-display text-lg sm:text-xl leading-snug text-ink italic">
              "{mentorSpotlight.quote}"
            </p>
            <p className="mt-3 text-[13px] text-ink-dim leading-relaxed">{mentorSpotlight.detail}</p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        {experience.map((job) => {
          const p = persona[job.type] ?? persona.developer;
          return (
            <motion.div
              key={job.role + job.period}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={item}
              className="card p-6 sm:p-7 flex gap-5"
            >
              <div className={`w-1 rounded-full shrink-0 ${p.bar}`} aria-hidden="true" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`font-mono text-[10px] uppercase tracking-wide rounded-full px-2.5 py-1 ${p.chip}`}>
                    {p.label}
                  </span>
                  <span className="font-mono text-[11px] text-ink-faint">{job.period}</span>
                </div>

                <h3 className="font-display text-xl text-ink">{job.role}</h3>
                <p className="font-mono text-xs text-ink-dim mt-0.5">
                  {job.org} · {job.place}
                </p>

                <ul className="mt-4 space-y-2">
                  {job.notes.map((n, i) => (
                    <li key={i} className="text-[14px] leading-relaxed text-ink-dim flex gap-2">
                      <span className="text-ink-faint mt-1.5 shrink-0">–</span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
