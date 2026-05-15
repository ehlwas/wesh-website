const columns = [
  {
    title: "Our Company",
    links: ["About Us", "Mission & Values", "Press Room", "Contact Us"],
  },
  {
    title: "Services",
    links: ["Film Production", "Visual Effects", "Photography", "Coming Soon"],
  },
  {
    title: "Projects",
    links: ["Featured Films", "Recent Projects", "Awards & Recognition"],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 md:px-12 pt-16 pb-8">
      <div className="grid md:grid-cols-4 gap-10">
        <div>
          <div className="display-ember display text-3xl leading-none">
            WESH
            <br />
            <span className="text-xl">STUDIO</span>
          </div>
          <p className="mt-5 max-w-xs text-xs leading-relaxed text-muted">
            A creative house weaving brands and stories into motion. Branding,
            design, photography and video.
          </p>
        </div>

        {columns.map((c) => (
          <div key={c.title}>
            <h4 className="text-[10px] tracking-eyebrow text-ink">
              {c.title.toUpperCase()}
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-ink transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-col md:flex-row md:items-center md:justify-between border-t border-white/10 pt-6 text-[10px] tracking-eyebrow text-muted">
        <div>© COPYRIGHT WESH STUDIO. ALL RIGHTS RESERVED. 2025</div>
        <div className="mt-3 md:mt-0 flex gap-6">
          <a href="#" className="hover:text-ink">INSTAGRAM</a>
          <a href="#" className="hover:text-ink">VIMEO</a>
          <a href="#" className="hover:text-ink">CONTACT</a>
        </div>
      </div>
    </footer>
  );
}
