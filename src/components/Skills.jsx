import { motion } from "framer-motion";
import { skills, education } from "../data";
import SectionHeading from "./SectionHeading";

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const chipItem = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.35 } },
};

const groupStyle = {
  "Project & Delivery": "text-dev-text bg-dev-soft",
  "Technical": "text-dev-text bg-dev-soft",
  "Tools": "text-ink-dim bg-card-soft border border-hairline",
  "Mentorship & Teaching": "text-mentor-text bg-mentor-soft",
};

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-20 border-t border-hairline">
      <SectionHeading index="03" title="Skills & background" />

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2 card p-7 space-y-6">
          {Object.entries(skills).map(([group, items], i) => (
            <motion.div
              key={group}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={item}
              transition={{ delay: i * 0.08 }}
            >
              <h3 className="font-mono text-[11px] uppercase tracking-wide text-ink-faint mb-3">{group}</h3>
              <motion.div
                className="flex flex-wrap gap-2"
                variants={{ show: { transition: { staggerChildren: 0.03 } } }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
              >
                {items.map((s) => (
                  <motion.span
                    key={s}
                    variants={chipItem}
                    className={`text-[13px] rounded-full px-3.5 py-1.5 ${groupStyle[group] || "text-ink-dim bg-card-soft"}`}
                  >
                    {s}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={item}
          className="card p-7"
        >
          <h3 className="font-mono text-[11px] uppercase tracking-wide text-ink-faint mb-4">Education</h3>
          <div className="space-y-5">
            {education.map((e) => (
              <div key={e.school} className="border-l-2 border-hairline pl-4 hover:border-dev transition-colors duration-300">
                <p className="font-display text-base text-ink">{e.school}</p>
                <p className="text-[13px] text-ink-dim mt-0.5">{e.degree}</p>
                <p className="font-mono text-[11px] text-ink-faint mt-1">{e.period}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
