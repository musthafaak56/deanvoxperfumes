import React from "react";
import logo from "../../assets/public/images/logos/DEANVOX-white.png";

const footerLinks = [
  { label: "Collection", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Boutiques", href: "#stores" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "TikTok", href: "https://tiktok.com/" },
  { label: "YouTube", href: "https://youtube.com/" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  // Off-white / gold palette (same as Hero + About + Contact)
  const OFFWHITE = "#FBF7EF";
  const INK = "#2A2216";
  const BODY = "#6C5A3B";
  const GOLD = "#B8933E";
  const GOLD_SOFT = "#C6A55A";
  const HAIR = "rgba(184,147,62,0.28)";

  const pill =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 " +
    "text-[12px] sm:text-[13px] font-semibold tracking-wide " +
    "text-[#B8933E] bg-white/70 border border-[rgba(184,147,62,0.40)] " +
    "backdrop-blur-md hover:bg-white hover:border-[rgba(184,147,62,0.55)] " +
    "shadow-[0_10px_30px_rgba(0,0,0,0.06)] " +
    "transition active:scale-[0.99]";

  return (
    <footer className="relative w-full overflow-hidden bg-[#FBF7EF] text-[#2A2216]">
      {/* hairline frame */}
      <div className="absolute inset-x-0 top-0 h-px bg-[rgba(184,147,62,0.18)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-[rgba(184,147,62,0.18)]" />
      <div className="absolute inset-y-0 left-0 w-px bg-[rgba(184,147,62,0.18)]" />
      <div className="absolute inset-y-0 right-0 w-px bg-[rgba(184,147,62,0.18)]" />

      {/* off-white silk blooms + grain */}
      <div className="absolute inset-0 pointer-events-none">
        {/* subtle grain */}
        <div className="absolute inset-0 opacity-[0.05] mix-blend-multiply [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%2280%22 height=%2280%22 filter=%22url(%23n)%22 opacity=%220.32%22/></svg>')]" />

        {/* wash */}
        <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_18%_18%,rgba(184,147,62,0.10),transparent_60%),radial-gradient(900px_520px_at_86%_18%,rgba(255,255,255,0.95),transparent_60%),linear-gradient(to_bottom,#FFFFFF_0%,#FBF7EF_55%,#FFFFFF_100%)]" />

        {/* warm gold bloom */}
        <div className="absolute -top-40 -left-56 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(184,147,62,0.14),transparent_62%)] blur-2xl" />

        {/* pearl shadow bloom */}
        <div className="absolute -bottom-56 -right-56 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.06),transparent_60%)] blur-2xl" />
      </div>

      {/* content */}
      <div className="relative px-6 sm:px-10 lg:px-[84px] py-14 sm:py-16">
        {/* top row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* left */}
          <div className="flex flex-col gap-5">
            <a className="inline-flex items-center no-underline" href="/">
              {/* IMPORTANT:
                 You are still importing the *white* logo asset.
                 On an off-white background it may disappear.
                 If you have a gold/black logo, swap the import.
                 Otherwise this filter makes the white logo readable. */}
              <img
                src={logo}
                alt="DEAN VOX"
                className="block w-[190px] h-auto opacity-95"
                style={{
                  filter:
                    "invert(0.88) sepia(0.30) saturate(2.3) hue-rotate(12deg) brightness(0.95) contrast(0.92)",
                }}
              />
            </a>

            <p className="text-[12px] sm:text-[13px] leading-relaxed text-[#6C5A3B] max-w-[52ch]">
              A luxury perfume house devoted to refined ingredients, intimate
              projection, and unforgettable dry-downs — crafted for those who
              prefer understatement.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href="#shop" className={pill}>
                Shop the Collection <span className="opacity-70">↗</span>
              </a>
              <a href="#stores" className={pill}>
                Find a Boutique
              </a>
            </div>
          </div>

          {/* right */}
          <div className="flex flex-col lg:items-end gap-6">
            <nav
              className="flex flex-wrap lg:justify-end gap-x-8 gap-y-3"
              aria-label="Footer"
            >
              {footerLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="no-underline text-[12px] sm:text-[13px] tracking-[0.22em] uppercase text-[rgba(42,34,22,0.55)] hover:text-[#B8933E] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="rounded-[28px] border border-[rgba(184,147,62,0.24)] bg-white/70 backdrop-blur-xl p-6 sm:p-7 w-full lg:w-[520px] shadow-[0_40px_110px_rgba(20,15,10,0.10)]">
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[0.30em] uppercase text-[rgba(42,34,22,0.55)]">
                  Concierge
                </p>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[rgba(42,34,22,0.45)]">
                  Support • Wholesale • Press
                </p>
              </div>

              <div className="mt-5 h-px w-full bg-[rgba(184,147,62,0.18)]" />

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
                <a href="mailto:concierge@deanvox.com" className={pill}>
                  concierge@deanvox.com
                </a>
                <a href="#contact" className={pill}>
                  Contact <span className="opacity-70">↗</span>
                </a>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-[rgba(42,34,22,0.55)]">
                Responses within 24–48 hours. For boutique inquiries, include
                your city and preferred timeline.
              </p>

              <div className="mt-5 h-px w-full bg-gradient-to-r from-[rgba(184,147,62,0)] via-[rgba(184,147,62,0.55)] to-[rgba(184,147,62,0)]" />
            </div>
          </div>
        </div>

        {/* bottom row */}
        <div className="mt-12 pt-8 border-t border-[rgba(184,147,62,0.18)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] tracking-[0.34em] uppercase text-[rgba(42,34,22,0.55)]">
              © {year} <span className="text-[#B8933E]">DEAN VOX</span>. All
              rights reserved.
            </span>
            <span className="text-[10px] tracking-[0.30em] uppercase text-[rgba(42,34,22,0.45)]">
              Maison de Parfum • Limited Drops
            </span>
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] tracking-[0.28em] uppercase no-underline text-[rgba(42,34,22,0.50)] hover:text-[#B8933E] transition-colors"
                aria-label={s.label}
                title={s.label}
              >
                {s.label}
              </a>
            ))}

            <a
              href="#privacy"
              className="text-[11px] tracking-[0.28em] uppercase no-underline text-[rgba(42,34,22,0.45)] hover:text-[#B8933E] transition-colors"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="text-[11px] tracking-[0.28em] uppercase no-underline text-[rgba(42,34,22,0.45)] hover:text-[#B8933E] transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
