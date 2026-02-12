import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowUpRight from "../../components/ArrowUpRight";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const lineRef = useRef(null);

  useEffect(() => {
    if (!lineRef.current) return;

    gsap.fromTo(
      lineRef.current,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1,
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 85%",
        },
      },
    );
  }, []);

  // Off-white / gold palette (same as your updated Hero)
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

  const card =
    "rounded-[28px] border border-[rgba(184,147,62,0.24)] bg-white/70 backdrop-blur-xl " +
    "shadow-[0_40px_110px_rgba(20,15,10,0.10)]";

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#FBF7EF] text-[#2A2216]"
    >
      {/* hairline frame + texture */}
      <div className="absolute inset-x-0 top-0 h-px bg-[rgba(184,147,62,0.18)]" />
      <div className="absolute inset-y-0 left-0 w-px bg-[rgba(184,147,62,0.18)]" />
      <div className="absolute inset-y-0 right-0 w-px bg-[rgba(184,147,62,0.18)]" />

      {/* off-white silk background */}
      <div className="absolute inset-0">
        {/* subtle grain */}
        <div className="absolute inset-0 opacity-[0.05] mix-blend-multiply [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%2280%22 height=%2280%22 filter=%22url(%23n)%22 opacity=%220.32%22/></svg>')]" />

        {/* off-white wash */}
        <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_18%_18%,rgba(184,147,62,0.10),transparent_60%),radial-gradient(900px_520px_at_86%_18%,rgba(255,255,255,0.95),transparent_60%),linear-gradient(to_bottom,#FFFFFF_0%,#FBF7EF_55%,#FFFFFF_100%)]" />

        {/* warm gold bloom */}
        <div className="absolute -top-40 -left-44 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(184,147,62,0.14),transparent_62%)] blur-2xl" />

        {/* pearl shadow bloom */}
        <div className="absolute -bottom-72 -right-44 h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.06),transparent_60%)] blur-2xl" />
      </div>

      <div className="relative px-6 sm:px-10 lg:px-[84px] py-16 sm:py-20 lg:py-24">
        {/* header row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="max-w-[70ch]">
            <p className="text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[rgba(42,34,22,0.55)]">
              About the Maison
            </p>

            <h2 className="mt-4 text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.06] tracking-[-0.03em] font-[650] text-[#2A2216]">
              <span style={{ color: GOLD }}>DEAN VOX</span> is built on
              restraint,
              <br className="hidden sm:block" />
              precision, and a lasting signature.
            </h2>

            <p className="mt-5 text-[#6C5A3B] text-[14px] sm:text-[16px] leading-relaxed">
              We craft modern luxury perfumes with an editorial sensibility:
              bright openings, intimate hearts, and deep, lingering bases. Every
              formula is designed to evolve beautifully on skin — never loud,
              always unforgettable.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#story" className={pill}>
                Read Our Story <ArrowUpRight />
              </a>
              <a href="#ingredients" className={pill}>
                Ingredient Standards
              </a>
              <a href="#craft" className={pill}>
                Our Craft
              </a>
            </div>
          </div>

          {/* mini “seal” */}
          <div className="lg:min-w-[320px]">
            <div className={`${card} p-8 sm:p-9`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] tracking-[0.30em] uppercase text-[rgba(42,34,22,0.55)]">
                  DEAN VOX
                </span>
                <span className="text-[10px] tracking-[0.26em] uppercase text-[rgba(42,34,22,0.45)]">
                  Maison de Parfum
                </span>
              </div>

              <div className="mt-6 h-px w-full bg-[rgba(184,147,62,0.18)]" />

              <div className="mt-6 space-y-4">
                {[
                  { k: "Philosophy", v: "Quiet luxury. Strong identity." },
                  { k: "Performance", v: "Elegant sillage, long wear." },
                  { k: "Release", v: "Small batches & limited drops." },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="flex items-start justify-between gap-6"
                  >
                    <p className="text-[10px] tracking-[0.26em] uppercase text-[rgba(42,34,22,0.55)]">
                      {x.k}
                    </p>
                    <p className="text-[12px] sm:text-[13px] text-[rgba(42,34,22,0.70)] text-right">
                      {x.v}
                    </p>
                  </div>
                ))}
              </div>

              <div
                ref={lineRef}
                className="mt-7 h-px w-full origin-left bg-gradient-to-r from-[rgba(184,147,62,0)] via-[rgba(184,147,62,0.55)] to-[rgba(184,147,62,0)]"
              />

              <p className="mt-5 text-[rgba(42,34,22,0.65)] text-[12px] leading-relaxed">
                A wardrobe of scent — designed to feel tailored, polished, and
                personal.
              </p>
            </div>
          </div>
        </div>

        {/* 3-column values */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Ingredients",
              text: "Curated materials chosen for clarity, balance, and a refined dry-down.",
            },
            {
              title: "Craft",
              text: "Built with precision — from maceration to final evaluation on skin.",
            },
            {
              title: "Signature",
              text: "Scents that evolve with you: intimate projection, unforgettable presence.",
            },
          ].map((item) => (
            <div key={item.title} className={`${card} p-7 sm:p-8`}>
              <p className="text-[10px] tracking-[0.30em] uppercase text-[rgba(42,34,22,0.55)]">
                {item.title}
              </p>
              <div className="mt-4 h-px w-10 bg-[rgba(184,147,62,0.55)]" />
              <p className="mt-4 text-[#6C5A3B] text-[13px] sm:text-[14px] leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* bottom divider */}
        <div className="mt-16 h-px w-full bg-[rgba(184,147,62,0.18)]" />

        {/* footer microcopy */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[10px] tracking-[0.34em] uppercase text-[rgba(42,34,22,0.45)]">
            Crafted for those who prefer understatement.
          </p>
          <a href="#shop" className={pill}>
            Explore Scents <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
