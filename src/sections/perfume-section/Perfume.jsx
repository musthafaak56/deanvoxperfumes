import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowUpRight from "../../components/ArrowUpRight";

// ✅ Make sure these are real separate files
import obsessionImg from "../../assets/public/images/products/perfume-general.png";
import topSecretImg from "../../assets/public/images/products/perfume-general.png";
import duneImg from "../../assets/public/images/products/perfume-general.png";

gsap.registerPlugin(ScrollTrigger);

const perfumes = [
  {
    name: "OBSESSION",
    tagline: "Amber • Spice • Skin",
    story:
      "A warm, addictive signature with refined projection — built to linger close, then leave a trace.",
    notes: ["Bergamot", "Saffron", "Amber", "Vanilla"],
    mood: "Noir warmth",
    image: obsessionImg,
  },
  {
    name: "TOP SECRET",
    tagline: "Clean • Metallic • Woods",
    story:
      "Crisp brightness over a quiet, modern base — tailored, minimal, and unmistakably confident.",
    notes: ["Grapefruit", "Iris", "Amberwood", "Musk"],
    mood: "Coded elegance",
    image: topSecretImg,
  },
  {
    name: "DUNE",
    tagline: "Floral • Cream • Light",
    story:
      "Radiant florals softened by cream and resin — elegant from first spray to final dry-down.",
    notes: ["Rose", "Jasmine", "Incense", "Sandalwood"],
    mood: "Luminous grace",
    image: duneImg,
  },
];

const Perfume = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const targets = section.querySelectorAll("[data-animate]");
    gsap.set(targets, { opacity: 0, y: 28 });

    gsap.to(targets, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
      },
      opacity: 1,
      y: 0,
      duration: 1.05,
      ease: "power3.out",
      stagger: 0.12,
    });
  }, []);

  const GOLD = "#B8933E";
  const GOLD_SOFT = "#C6A55A";
  const BODY = "#6C5A3B";

  const pill =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 " +
    "text-[12px] sm:text-[13px] font-semibold tracking-wide " +
    "text-[#B8933E] bg-white/70 border border-[rgba(184,147,62,0.28)] " +
    "backdrop-blur-md hover:bg-white transition active:scale-[0.99]";

  const primary =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 " +
    "text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] text-white " +
    "bg-gradient-to-r from-[#CFA24A] via-[#B8933E] to-[#E2C27A] " +
    "shadow-[0_18px_50px_rgba(184,147,62,0.28)] " +
    "hover:opacity-90 transition active:scale-[0.99]";

  const card =
    "rounded-[30px] border border-[rgba(184,147,62,0.26)] bg-white/72 backdrop-blur-xl " +
    "shadow-[0_40px_110px_rgba(20,15,10,0.10)]";

  return (
    <section
      id="shop"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-white text-[#2A2216]"
    >
      <div className="relative px-6 sm:px-10 lg:px-[84px] py-16 sm:py-20 lg:py-24">
        {/* Header */}
        <div
          data-animate
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10"
        >
          <div className="max-w-[74ch]">
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#B8933E]">
              The Collection
            </p>

            <h2 className="mt-4 text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.06] tracking-[-0.03em] font-[650]">
              <span style={{ color: GOLD }}>Three</span>{" "}
              <span style={{ color: GOLD_SOFT }}>signatures.</span>
              <br className="hidden sm:block" />
              <span style={{ color: GOLD_SOFT }}>One</span>{" "}
              <span style={{ color: GOLD }}>house identity.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#6C5A3B]">
              <span style={{ color: GOLD }}>DEAN VOX</span> perfumes are
              designed to evolve: a refined opening, an intimate heart, and a
              lasting dry-down that stays close — then leaves a trace.
            </p>
          </div>

          <div data-animate className="flex flex-wrap items-center gap-3">
            <a href="#contact" className={pill}>
              Concierge <ArrowUpRight />
            </a>
            <a href="#stores" className={pill}>
              Boutiques
            </a>
            <a href="#ingredients" className={primary}>
              Ingredient Standards ↗
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {perfumes.map((p, idx) => (
            <article key={p.name} data-animate className={`${card} p-8`}>
              {/* Title */}
              <div>
                <p className="text-[11px] tracking-[0.30em] uppercase text-black/50">
                  DEAN VOX • No. {String(idx + 1).padStart(2, "0")}
                </p>

                <h3
                  className="mt-3 text-[26px] tracking-[-0.02em] font-semibold"
                  style={{ color: GOLD }}
                >
                  {p.name}
                </h3>

                <p className="mt-2 text-[12px] tracking-[0.22em] uppercase text-[#B8933E]/80">
                  {p.tagline}
                </p>
              </div>

              <div className="mt-6 h-px w-full bg-[#B8933E]/30" />

              {/* ✅ PRODUCT IMAGE */}
              <div className="mt-8 flex items-center justify-center">
                <div className="relative h-[260px] w-[220px] rounded-[28px] border border-[#B8933E]/30 bg-white/70 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-[85%] object-contain transition-transform duration-500 hover:scale-105 drop-shadow-[0_25px_60px_rgba(0,0,0,0.15)]"
                  />
                </div>
              </div>

              {/* Story */}
              <p className="mt-7 text-[14px] leading-relaxed text-[#6C5A3B]">
                {p.story}
              </p>

              {/* Notes */}
              <div className="mt-6">
                <p className="text-[11px] tracking-[0.30em] uppercase text-black/50">
                  Key Notes
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.notes.map((n) => (
                    <span
                      key={n}
                      className="rounded-full border px-3 py-2 text-[11px] border-[#B8933E]/30 bg-white/70 text-black/70"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-7 flex items-center justify-between">
                <span className="text-[11px] tracking-[0.28em] uppercase text-black/40">
                  Mood • {p.mood}
                </span>
                <a href="#contact" className={pill}>
                  Inquire <ArrowUpRight />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom */}
        <div
          data-animate
          className="mt-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <p className="text-[11px] tracking-[0.34em] uppercase text-black/40">
            Limited drops. Crafted in small batches.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#stores" className={pill}>
              Find a Boutique
            </a>
            <a href="#contact" className={pill}>
              Speak to Concierge <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Perfume;
