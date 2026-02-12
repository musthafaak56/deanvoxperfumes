import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import ArrowUpRight from "../../components/ArrowUpRight";

// If you already have a PDF, replace this import path with your perfume brand deck/catalog PDF.
// import brandDeck from "../../assets/public/documents/dean-vox-collection.pdf";

const Hero = () => {
  const wordRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const words = ["PARFUM", "EXTRAIT", "SCENT", "FRAGRANCE"];
    let i = 0;

    const tick = () => {
      if (!wordRef.current) return;

      gsap.to(wordRef.current, {
        opacity: 0,
        y: 6,
        duration: 0.32,
        ease: "power2.out",
        onComplete: () => {
          if (!wordRef.current) return;
          wordRef.current.textContent = words[i];
          gsap.fromTo(
            wordRef.current,
            { opacity: 0, y: -6 },
            { opacity: 1, y: 0, duration: 0.34, ease: "power2.out" },
          );
          i = (i + 1) % words.length;
        },
      });
    };

    const interval = setInterval(tick, 2400);
    return () => clearInterval(interval);
  }, []);

  // Off-white / gold palette (like your white poster)
  const OFFWHITE = "#FBF7EF";
  const INK = "#2A2216";
  const BODY = "#6C5A3B";
  const GOLD = "#B8933E";
  const GOLD_SOFT = "#C6A55A";
  const HAIR = "rgba(184,147,62,0.28)";

  const pill =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 " +
    "text-[13px] sm:text-[14px] font-semibold tracking-wide " +
    "text-[#B8933E] bg-white/70 border border-[rgba(184,147,62,0.40)] " +
    "backdrop-blur-md hover:bg-white hover:border-[rgba(184,147,62,0.55)] " +
    "shadow-[0_10px_30px_rgba(0,0,0,0.06)] " +
    "transition active:scale-[0.99]";

  // Optional: make "Explore the Collection" also feel premium, but keep it outlined
  const primary =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 " +
    "text-[13px] sm:text-[14px] font-semibold tracking-wide " +
    "text-[#B8933E] bg-transparent border border-[rgba(184,147,62,0.70)] " +
    "shadow-[0_18px_60px_rgba(0,0,0,0.10)] " +
    "hover:bg-[#B8933E]/10 hover:border-[rgba(184,147,62,0.90)] transition active:scale-[0.99]";

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#FBF7EF] text-[#2A2216]"
    >
      {/* hairline frame */}
      <div className="absolute inset-x-0 top-0 h-px bg-[rgba(184,147,62,0.18)]" />
      <div className="absolute inset-y-0 left-0 w-px bg-[rgba(184,147,62,0.18)]" />
      <div className="absolute inset-y-0 right-0 w-px bg-[rgba(184,147,62,0.18)]" />

      {/* background: off-white silk + gentle blooms */}
      <div className="absolute inset-0">
        {/* subtle noise */}
        <div className="absolute inset-0 opacity-[0.05] mix-blend-multiply [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%2280%22 height=%2280%22 filter=%22url(%23n)%22 opacity=%220.32%22/></svg>')]" />

        {/* off-white wash */}
        <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_20%_16%,rgba(184,147,62,0.10),transparent_60%),radial-gradient(900px_520px_at_86%_18%,rgba(255,255,255,0.95),transparent_60%),linear-gradient(to_bottom,#FFFFFF_0%,#FBF7EF_55%,#FFFFFF_100%)]" />

        {/* warm gold bloom */}
        <div className="absolute -top-40 -left-44 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(184,147,62,0.16),transparent_62%)] blur-2xl" />

        {/* pearl shadow bloom */}
        <div className="absolute -bottom-72 -right-44 h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.06),transparent_60%)] blur-2xl" />
      </div>

      {/* layout */}
      <div className="relative min-h-screen w-full">
        {/* top label row */}
        <div className="pt-10 sm:pt-12 px-6 sm:px-10 lg:px-[84px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full border border-[rgba(184,147,62,0.35)] bg-white/80 backdrop-blur-md flex items-center justify-center shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
                <span className="text-[11px] tracking-[0.22em] text-[#B8933E]">
                  DV
                </span>
              </div>
              <div className="leading-tight">
                <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[rgba(42,34,22,0.70)]">
                  DEAN VOX
                </p>
                <p className="text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[rgba(42,34,22,0.50)]">
                  Maison de Parfum
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <span className="text-[10px] tracking-[0.24em] uppercase text-[rgba(42,34,22,0.50)]">
                Limited Drops
              </span>
              <span className="h-[10px] w-[10px] rounded-full bg-[#B8933E] shadow-[0_0_0_6px_rgba(184,147,62,0.14)]" />
            </div>
          </div>

          <div className="mt-6 h-px w-full bg-[rgba(184,147,62,0.18)]" />
        </div>

        {/* main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT */}
          <div className="relative z-10 flex items-center">
            <div className="w-full px-6 sm:px-10 lg:px-[84px] py-14 sm:py-16 lg:py-[92px]">
              <p className="text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[rgba(42,34,22,0.55)]">
                Crafted in small batches • Long-wearing • Modern classics
              </p>

              <h1 className="mt-4 font-[650] leading-[1.02] tracking-[-0.03em] text-[44px] sm:text-[56px] lg:text-[64px] text-[#2A2216]">
                A signature
                <br />
                of{" "}
                <span className="relative inline-block">
                  <span ref={wordRef} className="text-[#B8933E] inline-block">
                    PARFUM
                  </span>
                  <span className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B8933E]/70 to-transparent" />
                </span>
                .
              </h1>

              <p className="mt-5 text-[14px] sm:text-[16px] lg:text-[17px] leading-relaxed text-[#6C5A3B] max-w-[54ch]">
                <span className="text-[#B8933E]">DEAN VOX</span> is a luxury
                perfume house dedicated to refined ingredients, intimate
                projection, and unforgettable dry-downs. Discover scents that
                feel tailored — like a second skin.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-start gap-3">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={primary}
                >
                  Explore the Collection <ArrowUpRight />
                </button>

                <a href="#shop" className={pill}>
                  Shop Now <ArrowUpRight />
                </a>

                <a href="#stores" className={pill}>
                  Find a Boutique
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 max-w-[520px]">
                {[
                  { k: "Concentration", v: "Extrait / Parfum" },
                  { k: "Character", v: "Warm • Clean • Noir" },
                  { k: "Sillage", v: "Elegant, lasting" },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-2xl border border-[rgba(184,147,62,0.22)] bg-white/70 backdrop-blur-md p-4 shadow-[0_18px_55px_rgba(0,0,0,0.06)]"
                  >
                    <p className="text-[10px] tracking-[0.26em] uppercase text-[rgba(42,34,22,0.55)]">
                      {x.k}
                    </p>
                    <p className="mt-2 text-[12px] sm:text-[13px] text-[rgba(42,34,22,0.78)]">
                      {x.v}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative z-10 overflow-hidden min-h-[420px] lg:min-h-[calc(100vh-140px)]">
            {/* center divider (desktop) */}
            <div className="hidden lg:block absolute top-0 bottom-0 left-0 w-px bg-[rgba(184,147,62,0.18)]" />

            {/* “product” panel */}
            <div className="relative h-full w-full flex items-center justify-center px-6 sm:px-10 lg:px-14 py-14">
              <div className="w-full max-w-[560px]">
                <div className="rounded-[30px] border border-[rgba(184,147,62,0.24)] bg-white/70 backdrop-blur-xl p-8 sm:p-10 shadow-[0_40px_100px_rgba(0,0,0,0.10)]">
                  {/* micro header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.30em] uppercase text-[rgba(42,34,22,0.55)]">
                      The House Notes
                    </span>
                    <span className="text-[10px] tracking-[0.26em] uppercase text-[rgba(42,34,22,0.45)]">
                      2026
                    </span>
                  </div>

                  <div className="mt-6 h-px w-full bg-[rgba(184,147,62,0.18)]" />

                  {/* notes “pills” */}
                  <div className="mt-6 grid grid-cols-2 gap-2 text-[11px]">
                    {[
                      "Bergamot",
                      "Saffron",
                      "Iris",
                      "Amberwood",
                      "Musk",
                      "Vanilla",
                      "Rose",
                      "Incense",
                    ].map((t) => (
                      <div
                        key={t}
                        className="rounded-full border border-[rgba(184,147,62,0.22)] bg-white/80 px-3 py-2 text-[rgba(42,34,22,0.70)]"
                      >
                        {t}
                      </div>
                    ))}
                  </div>

                  {/* centerpiece: “bottle silhouette” (light version) */}
                  <div className="mt-8 flex items-center justify-center">
                    <div className="relative h-[210px] w-[170px]">
                      <div className="absolute inset-x-8 top-0 h-10 rounded-xl border border-[rgba(184,147,62,0.26)] bg-white/85" />
                      <div className="absolute inset-x-6 top-7 h-14 rounded-2xl border border-[rgba(184,147,62,0.26)] bg-white/80" />
                      <div className="absolute inset-0 top-16 rounded-[26px] border border-[rgba(184,147,62,0.26)] bg-[radial-gradient(120px_120px_at_50%_25%,rgba(184,147,62,0.18),transparent_62%),linear-gradient(to_bottom,rgba(255,255,255,0.95),rgba(255,255,255,0.60))] shadow-[0_30px_70px_rgba(0,0,0,0.08)]" />
                      <div className="absolute left-6 right-6 top-[110px] h-px bg-[rgba(184,147,62,0.55)]" />
                      <div className="absolute left-0 right-0 bottom-3 text-center">
                        <p className="text-[10px] tracking-[0.34em] uppercase text-[#B8933E]">
                          DEAN VOX
                        </p>
                        <p className="mt-1 text-[10px] tracking-[0.26em] uppercase text-[rgba(42,34,22,0.55)]">
                          No. 01 • OBSESSION
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-8 text-[#6C5A3B] text-[12px] sm:text-[13px] leading-relaxed">
                    Clean top notes, a heart of florals and spice, and a deep
                    resinous base — designed to linger like memory.
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <a href="#story" className={pill}>
                      Our Story
                    </a>
                    <a href="#ingredients" className={pill}>
                      Ingredients
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* bottom fade */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FBF7EF] to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Modal (optional: replace iframe with your brand PDF / lookbook) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 px-4">
          <div className="relative w-full md:w-4/5 lg:w-3/5 xl:w-1/2 h-[82vh] overflow-hidden rounded-3xl border border-[rgba(184,147,62,0.28)] bg-[#FBF7EF] shadow-[0_50px_140px_rgba(0,0,0,0.22)]">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 h-10 w-10 rounded-full border border-[rgba(184,147,62,0.30)] bg-white/80 text-[#2A2216] text-xl leading-none flex items-center justify-center hover:bg-white transition"
              aria-label="Close modal"
            >
              &times;
            </button>

            <div className="absolute inset-x-0 top-0 h-px bg-[rgba(184,147,62,0.35)]" />

            {/* Replace this with your PDF iframe if you have one */}
            {/* <iframe src={brandDeck} title="DEAN VOX Collection" className="w-full h-full" frameBorder="0" /> */}

            <div className="h-full flex flex-col items-center justify-center p-10 text-center">
              <p className="text-[10px] tracking-[0.34em] uppercase text-[rgba(42,34,22,0.55)]">
                DEAN VOX
              </p>
              <h2 className="mt-3 text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#2A2216]">
                Collection Preview
              </h2>
              <p className="mt-4 text-[#6C5A3B] text-[13px] sm:text-[14px] leading-relaxed max-w-[52ch]">
                Plug in your lookbook PDF (or replace this with a product
                gallery). This modal is styled for a luxury “catalog” feel.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a href="#shop" className={primary}>
                  Shop the Collection <span className="opacity-80">↗</span>
                </a>
                <button onClick={() => setIsModalOpen(false)} className={pill}>
                  Continue Browsing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
