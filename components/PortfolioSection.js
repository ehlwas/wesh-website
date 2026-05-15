import SectionLabel from "./SectionLabel";

const items = [
  { seed: "pf-arch-1", col: "md:col-span-2", row: "md:row-span-2" },
  { seed: "pf-2", col: "", row: "" },
  { seed: "pf-3", col: "", row: "" },
  { seed: "pf-4", col: "", row: "" },
  { seed: "pf-5", col: "md:col-span-2", row: "" },
  { seed: "pf-6", col: "", row: "" },
  { seed: "pf-7", col: "", row: "" },
  { seed: "pf-8", col: "", row: "" },
  { seed: "pf-9", col: "", row: "" },
];

export default function PortfolioSection() {
  return (
    <section className="px-6 md:px-12 py-20">
      <SectionLabel subtitle="PORTFOLIO" />

      <div className="mt-10 grid grid-cols-2 md:grid-cols-5 auto-rows-[160px] md:auto-rows-[200px] gap-4">
        {items.map((it) => (
          <div
            key={it.seed}
            className={`overflow-hidden rounded-sm bg-cover bg-center ${it.col} ${it.row}`}
            style={{
              backgroundImage: `url(https://picsum.photos/seed/${it.seed}/800/800)`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
