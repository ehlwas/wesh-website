export default function HeroBanner() {
  return (
    <section className="relative min-h-[100vh] overflow-hidden bg-bg">
      {/* Fiery glow concentrated on the right side */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(55% 70% at 78% 50%, rgba(229,97,47,0.7) 0%, rgba(196,57,43,0.35) 30%, rgba(74,20,13,0.15) 55%, rgba(18,10,12,0) 75%)",
        }}
      />
      {/* Texture wash for the warm half */}
      <div
        className="absolute inset-0 opacity-25 mix-blend-overlay bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage:
            "url(https://picsum.photos/seed/wesh-hero-grain/1800/1200)",
        }}
      />

      {/* Top-center small badge */}
      <div className="relative z-10 flex items-start justify-center pt-8">
        <div className="text-center display-ember display leading-[0.85]">
          <div className="text-base tracking-[0.05em]">WESH</div>
          <div className="text-xs tracking-[0.2em] mt-0.5">STUDIO</div>
        </div>
      </div>

      {/* Centered hero lockup */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-4 text-center">
        <div className="w-full">
          {/* WESH spans wide */}
          <h1
            className="display display-ember mx-auto"
            style={{
              fontSize: "clamp(110px, 26vw, 380px)",
              letterSpacing: "0.04em",
              lineHeight: 0.82,
            }}
          >
            WESH
          </h1>
          {/* STUDIO nests below at ~half size */}
          <h2
            className="display display-ember mx-auto"
            style={{
              fontSize: "clamp(56px, 13vw, 190px)",
              letterSpacing: "0.18em",
              lineHeight: 0.85,
              marginTop: "-0.22em",
            }}
          >
            STUDIO
          </h2>
        </div>

        <div
          className="display text-ink mt-10"
          style={{ fontSize: "clamp(24px, 3.6vw, 56px)", letterSpacing: "0.04em" }}
        >
          Stories in Motion
        </div>
        <p className="mt-2 text-[10px] md:text-xs tracking-eyebrow text-muted">
          EVERY FRAME HAS A STORY
        </p>

        <p className="mt-14 text-[10px] md:text-xs tracking-eyebrow text-ink/75">
          BRANDING<span className="mx-3 text-accent">•</span>DESIGN
          <span className="mx-3 text-accent">•</span>PHOTOGRAPHY
          <span className="mx-3 text-accent">•</span>VIDEO
        </p>
      </div>
    </section>
  );
}
