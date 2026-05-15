const words = ["Breath", "Body", "Mind", "Sound"];

export default function PhilosophySection() {
  return (
    <section className="relative px-6 md:px-12 py-32 text-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(40% 60% at 50% 50%, rgba(196,57,43,0.5) 0%, rgba(18,10,12,0) 70%)",
        }}
      />
      <ul
        className="relative display space-y-3 text-ink"
        style={{ fontSize: "clamp(56px, 9vw, 160px)" }}
      >
        {words.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </section>
  );
}
