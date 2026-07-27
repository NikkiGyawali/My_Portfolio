import { motion } from "framer-motion";
import { projects } from "../data";
import SectionHeading from "./SectionHeading";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-20 border-t border-hairline">
      <SectionHeading index="02" title="Projects" note="planned, built, delivered" />

      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={item}
            transition={{ delay: i * 0.1 }}
            className="card p-7 hover:-translate-y-1 hover:shadow-lg hover:shadow-dev/10 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl text-ink">{p.name}</h3>
              <span className="font-mono text-[10px] uppercase text-dev-text bg-dev-soft rounded-full px-2.5 py-1">
                {p.role}
              </span>
            </div>
            <p className="text-[14px] leading-relaxed text-ink-dim mb-5">{p.description}</p>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="font-mono text-[11px] text-ink-dim border border-hairline rounded-full px-2.5 py-1">
                  {s}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
