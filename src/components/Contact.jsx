import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data";
import SectionHeading from "./SectionHeading";

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12.012 2c-5.506 0-9.988 4.478-9.99 9.984a9.96 9.96 0 001.333 4.993L2 22l5.233-1.37a9.99 9.99 0 004.779 1.217h.004c5.505 0 9.987-4.478 9.989-9.985a9.93 9.93 0 00-2.928-7.06A9.933 9.933 0 0012.012 2zm0 18.184a8.19 8.19 0 01-4.175-1.143l-.299-.177-3.106.814.829-3.028-.195-.31a8.19 8.19 0 01-1.256-4.356c0-4.53 3.685-8.215 8.206-8.215a8.15 8.15 0 015.8 2.406 8.156 8.156 0 012.404 5.813c-.002 4.53-3.687 8.196-8.208 8.196z"/>
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const mailtoHref = (() => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "your website"}`);
    const bodyLines = [
      form.name && `Name: ${form.name}`,
      form.email && `Email: ${form.email}`,
      "",
      form.message || "",
    ].filter((l) => l !== undefined);
    const body = encodeURIComponent(bodyLines.join("\n"));
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  })();

  const whatsappHref = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    "Hi Nikki, I came across your portfolio and would like to get in touch."
  )}`;

  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-20 border-t border-hairline">
      <SectionHeading index="04" title="Contact" />

      <div className="grid sm:grid-cols-2 gap-4 items-stretch">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={item}
          className="card p-7 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <p className="font-display text-2xl sm:text-3xl leading-snug text-ink max-w-md">
              Have a product to plan, a team to coordinate, or an interface to build?
            </p>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 bg-[#25D366] text-white font-mono text-sm px-5 py-3.5 rounded-full hover:brightness-95 hover:-translate-y-0.5 transition-all duration-300"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Message me on WhatsApp
            </a>
          </div>

          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-8 space-y-3 font-mono text-sm"
          >
            <motion.a variants={item} href={`mailto:${profile.email}`} className="flex items-center justify-between border-b border-hairline pb-3 text-ink hover:text-dev transition-colors duration-300">
              email <span className="text-ink-faint">{profile.email}</span>
            </motion.a>
            <motion.a variants={item} href={`tel:+${profile.whatsapp}`} className="flex items-center justify-between border-b border-hairline pb-3 text-ink hover:text-dev transition-colors duration-300">
              phone <span className="text-ink-faint">{profile.phone}</span>
            </motion.a>
            <motion.a variants={item} href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-between border-b border-hairline pb-3 text-ink hover:text-dev transition-colors duration-300">
              linkedin <span className="text-ink-faint">nikki-gyawali</span>
            </motion.a>
            <motion.a variants={item} href={profile.github} target="_blank" rel="noreferrer" className="flex items-center justify-between pb-1 text-ink hover:text-dev transition-colors duration-300">
              github <span className="text-ink-faint">NikkiGyawali</span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={item}
          transition={{ delay: 0.1 }}
          className="card p-7 sm:p-8 space-y-4"
        >
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-faint mb-1">Send a message</p>

          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full bg-card-soft border border-hairline rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-dev transition-colors duration-300"
          />
          <input
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full bg-card-soft border border-hairline rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-dev transition-colors duration-300"
          />
          <textarea
            rows={4}
            placeholder="What would you like to talk about?"
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className="w-full bg-card-soft border border-hairline rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-dev transition-colors duration-300 resize-none"
          />

          <a
            href={mailtoHref}
            className="inline-flex w-full items-center justify-center bg-ink text-card font-mono text-xs font-medium px-5 py-3.5 rounded-full hover:bg-dev transition-colors duration-300"
          >
            send message
          </a>
          <p className="font-mono text-[10px] text-ink-faint leading-relaxed">
            Opens your email app, pre-filled and addressed to {profile.email}.
          </p>
        </motion.div>
      </div>

      <footer className="mt-16 pt-8 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-ink-faint">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>built with react + tailwind</span>
      </footer>
    </section>
  );
}
