import SectionLabel from "./SectionLabel";

const tints = {
  neutral: "linear-gradient(135deg, rgba(40,28,32,0.7), rgba(20,12,14,0.7))",
  warm: "linear-gradient(135deg, rgba(196,57,43,0.55), rgba(94,26,19,0.55))",
  cool: "linear-gradient(135deg, rgba(46,84,120,0.55), rgba(20,30,52,0.55))",
  sepia: "linear-gradient(135deg, rgba(160,90,52,0.5), rgba(70,42,28,0.55))",
};

export default function ProjectSection({
  name,
  launch,
  image,
  description,
  members = ["Name", "Name", "Name"],
  reverse = false,
  tint = "neutral",
}) {
  const text = (
    <div className="md:max-w-md">
      <SectionLabel subtitle="PROJECT" />
      <h3
        className="display mt-6"
        style={{ fontSize: "clamp(48px, 6vw, 96px)" }}
      >
        {name}
      </h3>
      <p className="mt-2 text-[11px] tracking-eyebrow text-accent">{launch}</p>

      <p className="mt-8 text-sm leading-relaxed text-muted">
        {description ||
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."}
      </p>

      <div className="mt-8">
        <div className="text-[10px] tracking-eyebrow text-muted">TEAM MEMBERS</div>
        <ul className="mt-3 space-y-1.5">
          {members.map((m, i) => (
            <li key={i} className="display text-lg text-ink">
              {m}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const visual = (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div
        className="absolute inset-0 mix-blend-multiply"
        style={{ background: tints[tint] || tints.neutral }}
      />
    </div>
  );

  return (
    <section className="px-6 md:px-12 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {reverse ? (
          <>
            {visual}
            {text}
          </>
        ) : (
          <>
            {text}
            {visual}
          </>
        )}
      </div>
    </section>
  );
}
