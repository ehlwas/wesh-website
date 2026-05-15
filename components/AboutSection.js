import SectionLabel from "./SectionLabel";

export default function AboutSection() {
  return (
    <section className="relative px-6 md:px-12 pt-20 pb-28">
      <SectionLabel subtitle="ABOUT US" />

      <div className="mt-16 grid md:grid-cols-2 gap-10 items-center">
        {/* Warm-toned figure image with red overlay */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://picsum.photos/seed/about-figure/1000/750)",
            }}
          />
          <div
            className="absolute inset-0 mix-blend-multiply"
            style={{
              background:
                "linear-gradient(120deg, rgba(196,57,43,0.7), rgba(94,26,19,0.6))",
            }}
          />
        </div>

        <div>
          <h2
            className="display"
            style={{ fontSize: "clamp(40px, 5.5vw, 84px)" }}
          >
            Embark on a<br />
            curated<br />
            journey
          </h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-muted">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            suspendisse ultrices gravida. Risus commodo viverra maecenas
            accumsan lacus vel facilisis.
          </p>
        </div>
      </div>
    </section>
  );
}
