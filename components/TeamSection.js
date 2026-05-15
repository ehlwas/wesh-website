import SectionLabel from "./SectionLabel";

const rowOne = [
  { name: "Lead Name", role: "Founder", seed: "team-a1" },
  { name: "Lead Name", role: "Creative Director", seed: "team-a2" },
  { name: "Lead Name", role: "Producer", seed: "team-a3" },
];
const rowTwo = [
  { name: "Member", role: "Photographer", seed: "team-b1" },
  { name: "Member", role: "Designer", seed: "team-b2" },
];
const rowThree = [
  { name: "Member", role: "Videographer", seed: "team-c1" },
  { name: "Member", role: "Editor", seed: "team-c2" },
  { name: "Member", role: "Strategy", seed: "team-c3" },
];

function TeamCard({ name, role, seed }) {
  return (
    <div className="rounded-sm border border-white/5 bg-white/[0.03] p-3 backdrop-blur-sm">
      <div
        className="aspect-square w-full overflow-hidden rounded-sm bg-cover bg-center"
        style={{
          backgroundImage: `url(https://picsum.photos/seed/${seed}/400/400)`,
        }}
      />
      <div className="mt-3 pb-1">
        <div className="display text-lg text-ink leading-tight">{name}</div>
        <div className="mt-1 text-[9px] tracking-eyebrow text-muted">
          {role.toUpperCase()}
        </div>
      </div>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section className="px-6 md:px-12 py-24">
      <SectionLabel subtitle="TEAM" />

      <div className="mt-12 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {rowOne.map((m) => (
            <TeamCard key={m.seed} {...m} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:max-w-2xl sm:mx-auto">
          {rowTwo.map((m) => (
            <TeamCard key={m.seed} {...m} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {rowThree.map((m) => (
            <TeamCard key={m.seed} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
