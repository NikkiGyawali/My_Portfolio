import { motion } from "framer-motion";
import { profile, stats } from "../data";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

const statAccent = [
  { bg: "bg-dev-soft", text: "text-dev-text" },
  { bg: "bg-mentor-soft", text: "text-mentor-text" },
  { bg: "bg-dev-soft", text: "text-dev-text" },
  { bg: "bg-mentor-soft", text: "text-mentor-text" },
];

export default function Hero() {
  return (
    <section id="top" className="max-w-5xl mx-auto px-6 pt-28 pb-20 sm:pt-36">
      <div className="grid grid-cols-1 sm:grid-cols-4 sm:grid-rows-2 gap-4">
        {/* Main profile card */}
        <motion.div
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
          className="card sm:col-span-2 sm:row-span-2 p-8 sm:p-9 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-gradient-to-br from-dev-soft to-mentor-soft -translate-y-1/3 translate-x-1/3 opacity-70" aria-hidden="true" />

          <div className="relative">
            <div className="flex items-center gap-4 mb-6">
              <img
                src="/headshot.jpg"
                alt={`Portrait of ${profile.name}`}
                className="w-16 h-16 rounded-full object-cover object-top ring-4 ring-card shadow-sm"
              />
              <div className="flex gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wide text-dev-text bg-dev-soft rounded-full px-2.5 py-1">Developer</span>
                <span className="font-mono text-[10px] uppercase tracking-wide text-mentor-text bg-mentor-soft rounded-full px-2.5 py-1">Mentor</span>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl leading-[1.1] font-semibold text-ink">
              {profile.name}
            </h1>
            <p className="mt-2 font-mono text-sm text-ink-dim">{profile.role}</p>
            <p className="mt-5 text-[14px] leading-relaxed text-ink-dim max-w-md">
              {profile.summary}
            </p>
          </div>

          <div className="relative mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="font-mono text-xs bg-ink text-card font-medium px-5 py-3 rounded-full hover:bg-dev transition-colors duration-300"
            >
              get in touch
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs border border-hairline text-ink px-5 py-3 rounded-full hover:border-ink transition-colors duration-300"
            >
              view github
            </a>
          </div>
        </motion.div>

        {/* Availability card */}
        <motion.div
          initial="hidden"
          animate="show"
          custom={1}
          variants={fadeUp}
          className="card sm:col-span-2 p-6 flex items-center gap-3"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pop opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pop" />
          </span>
          <div>
            <p className="font-mono text-xs text-ink">Open to work</p>
            <p className="font-mono text-[11px] text-ink-faint">{profile.location}</p>
          </div>
        </motion.div>

        {/* Stat cards */}
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial="hidden"
            animate="show"
            custom={2 + i}
            variants={fadeUp}
            className={`card p-5 flex flex-col justify-center ${statAccent[i % statAccent.length].bg} border-0`}
          >
            <dt className={`font-display text-2xl ${statAccent[i % statAccent.length].text}`}>{s.value}</dt>
            <dd className="mt-1 font-mono text-[10px] text-ink-dim uppercase tracking-wide leading-tight">{s.label}</dd>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
