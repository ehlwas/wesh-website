import SectionLabel from "./SectionLabel";

const tiles = [
  { seed: "tile-glow", label: "Unlock Your Glow", sub: "Beauty / Editorial" },
  { seed: "tile-tasty", label: "Too Tasty to Share", sub: "Food / Lifestyle" },
  { seed: "tile-sierra", label: "Sierra", sub: "Automotive" },
  { seed: "tile-inside", label: "Inside", sub: "Architecture" },
  { seed: "tile-portrait", label: "Portrait Series", sub: "People" },
];

export default function ExploreSection() {
  return (
    <section className="px-6 md:px-12 py-24">
      <SectionLabel subtitle="PORTFOLIO" />
      <h2
        className="display mt-6"
        style={{ fontSize: "clamp(56px, 8vw, 140px)" }}
      >
        Explore
      </h2>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
        {tiles.map((t) => (
          <a
            key={t.seed}
            href="#"
            className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-cover bg-center"
            style={{
              backgroundImage: `url(https://picsum.photos/seed/${t.seed}/600/800)`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/80" />
            <div className="absolute bottom-3 left-3 right-3">
              <div className="display text-xl md:text-2xl text-ink leading-tight">
                {t.label}
              </div>
              <div className="mt-1 text-[10px] tracking-eyebrow text-muted">
                {t.sub}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
