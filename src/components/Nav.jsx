import { useEffect, useState } from "react";

const LINKS = [
  { href: "#work", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "bg-paper/85 backdrop-blur-md border-hairline" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm text-ink tracking-tight">
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-dev to-mentor" />
          nikki<span className="text-mentor">.</span>gyawali
        </a>

        <div className="hidden sm:flex items-center gap-8 font-mono text-xs tracking-wide">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-ink-dim hover:text-ink transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gradient-to-r after:from-dev after:to-mentor after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden text-ink-dim font-mono text-xs border border-hairline rounded px-3 py-1.5"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "close" : "menu"}
        </button>
      </nav>

      {open && (
        <div className="sm:hidden border-t border-hairline bg-paper/95 backdrop-blur-md px-6 py-4 flex flex-col gap-4 font-mono text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-ink-dim hover:text-ink">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
