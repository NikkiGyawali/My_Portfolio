export default function SectionHeading({ index, title, note }) {
  return (
    <div className="flex items-baseline justify-between gap-4 mb-10">
      <div className="flex items-center gap-4">
        <span className="flex items-center justify-center w-8 h-8 rounded-full font-mono text-[11px] text-card bg-gradient-to-br from-dev to-mentor">
          {index}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-ink">{title}</h2>
      </div>
      {note && <span className="hidden sm:block font-mono text-[11px] text-ink-faint">{note}</span>}
    </div>
  );
}
