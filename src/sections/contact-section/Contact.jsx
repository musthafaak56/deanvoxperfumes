import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowUpRight from "../../components/ArrowUpRight";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const targets = section.querySelectorAll("[data-animate]");
    gsap.set(targets, { opacity: 0, y: 34 });

    gsap.to(targets, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        end: "bottom 65%",
        scrub: false,
      },
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.14,
    });
  }, []);

  // Off-white / gold palette (same as Hero + About)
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

  // Golden gradient (initially) for the main submit button
  const primary =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 " +
    "text-[12px] sm:text-[13px] font-semibold tracking-[0.12em] " +
    "text-white border border-[rgba(184,147,62,0.70)] " +
    "bg-gradient-to-r from-[#CFA24A] via-[#B8933E] to-[#E2C27A] " +
    "shadow-[0_18px_50px_rgba(184,147,62,0.26)] " +
    "hover:from-[#E2C27A] hover:via-[#B8933E] hover:to-[#CFA24A] " +
    "transition active:scale-[0.99]";

  const inputBase =
    "w-full rounded-2xl px-5 py-4 text-[14px] sm:text-[15px] " +
    "text-[#2A2216] placeholder:text-[rgba(42,34,22,0.45)] " +
    "bg-white/80 border border-[rgba(184,147,62,0.26)] " +
    "focus:border-[rgba(184,147,62,0.55)] focus:bg-white outline-none transition";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden bg-[#FBF7EF] text-[#2A2216]"
    >
      {/* hairline frame */}
      <div className="absolute inset-x-0 top-0 h-px bg-[rgba(184,147,62,0.18)] z-10" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-[rgba(184,147,62,0.18)] z-10" />
      <div className="absolute inset-y-0 left-0 w-px bg-[rgba(184,147,62,0.18)] z-10" />
      <div className="absolute inset-y-0 right-0 w-px bg-[rgba(184,147,62,0.18)] z-10" />

      {/* off-white silk blooms + grain */}
      <div className="absolute inset-0 pointer-events-none">
        {/* subtle grain */}
        <div className="absolute inset-0 opacity-[0.05] mix-blend-multiply [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%2280%22 height=%2280%22 filter=%22url(%23n)%22 opacity=%220.32%22/></svg>')]" />

        {/* wash */}
        <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_18%_16%,rgba(184,147,62,0.10),transparent_60%),radial-gradient(900px_520px_at_86%_18%,rgba(255,255,255,0.95),transparent_60%),linear-gradient(to_bottom,#FFFFFF_0%,#FBF7EF_55%,#FFFFFF_100%)]" />

        {/* warm gold bloom */}
        <div className="absolute -top-44 -left-52 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(184,147,62,0.14),transparent_62%)] blur-2xl" />

        {/* pearl shadow bloom */}
        <div className="absolute -bottom-60 -right-56 h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.06),transparent_60%)] blur-2xl" />
      </div>

      {/* 50/50 layout */}
      <div className="relative z-10 w-full min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* center divider (desktop only) */}
        <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-[rgba(184,147,62,0.18)] z-20 pointer-events-none" />

        {/* LEFT — Concierge form */}
        <div className="relative z-10 flex items-center">
          <div className="w-full px-6 sm:px-10 lg:px-[84px] py-16 lg:py-[92px]">
            <div data-animate className="max-w-xl">
              <div className="rounded-[30px] border border-[rgba(184,147,62,0.24)] bg-white/70 backdrop-blur-xl p-7 sm:p-9 shadow-[0_40px_110px_rgba(20,15,10,0.10)]">
                <div className="flex items-center justify-between text-[10px] sm:text-[11px]">
                  <span className="tracking-[0.30em] uppercase text-[rgba(42,34,22,0.60)]">
                    Concierge
                  </span>
                  <span className="tracking-[0.26em] uppercase text-[rgba(42,34,22,0.45)]">
                    DEAN VOX • {new Date().getFullYear()}
                  </span>
                </div>

                <div className="mt-5 h-px w-full bg-[rgba(184,147,62,0.18)]" />

                <p className="mt-5 text-[12px] sm:text-[13px] leading-relaxed text-[#6C5A3B]">
                  For orders, press, collaborations, or boutique inquiries.
                  Share your city and the scent you’re drawn to — we’ll respond
                  within 24–48 hours.
                </p>

                <form
                  action="https://docs.google.com/forms/d/e/1FAIpQLScIPybTph_xJmDJrQeanGkd4uZFdcGOKpuTnmYG9eh3Vli0xg/formResponse"
                  method="POST"
                  target="hidden_iframe"
                  className="mt-6 grid gap-3"
                  onSubmit={() => setSubmitted(true)}
                >
                  <input
                    type="text"
                    name="entry.438655960"
                    placeholder="Full Name"
                    className={inputBase}
                    required
                  />
                  <input
                    type="email"
                    name="entry.1744493154"
                    placeholder="Email Address"
                    className={inputBase}
                    required
                  />
                  <input
                    type="text"
                    name="entry.1285674891"
                    placeholder="Topic (Order, Press, Boutique, Wholesale)"
                    className={inputBase}
                  />
                  <textarea
                    name="entry.1037060367"
                    rows={4}
                    placeholder="Message"
                    className={`${inputBase} resize-none`}
                    required
                  />

                  <button type="submit" className={primary}>
                    Send to Concierge <span className="opacity-90">↗</span>
                  </button>
                </form>

                {submitted && (
                  <p className="mt-4 text-[12px] text-[rgba(42,34,22,0.70)]">
                    <span className="text-[#B8933E]">Received.</span> Thank you
                    — we’ll reply shortly.
                  </p>
                )}

                <div className="mt-6 h-px w-full bg-gradient-to-r from-[rgba(184,147,62,0)] via-[rgba(184,147,62,0.55)] to-[rgba(184,147,62,0)]" />
              </div>

              <iframe
                name="hidden_iframe"
                style={{ display: "none" }}
                title="hidden_iframe"
              />
            </div>
          </div>
        </div>

        {/* RIGHT — Contact info / brand tone */}
        <div className="relative z-10 flex items-center">
          <div className="w-full px-6 sm:px-10 lg:px-[84px] py-16 lg:py-[92px]">
            <div data-animate className="max-w-3xl">
              <p className="mb-3 text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[rgba(42,34,22,0.55)]">
                Contact
              </p>

              <h2 className="m-0 font-[650] leading-[1.05] tracking-[-0.03em] text-[40px] sm:text-[52px] lg:text-[58px] text-[#2A2216]">
                Speak with <span className="text-[#B8933E]">DEAN VOX</span>
              </h2>

              <p className="mt-5 text-[14px] sm:text-[16px] leading-relaxed text-[#6C5A3B] max-w-[56ch]">
                Whether you’re searching for a signature scent, requesting press
                materials, or exploring boutique placement — our concierge is
                ready to assist.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-start gap-3">
                <a href="mailto:concierge@deanvox.com" className={pill}>
                  concierge@deanvox.com <ArrowUpRight />
                </a>

                <a href="tel:+971523687398" className={pill}>
                  Call: +971 52 368 7398
                </a>

                <a href="#stores" className={pill}>
                  Boutiques &amp; Stockists <ArrowUpRight />
                </a>
              </div>

              {/* small “promise” cards */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { k: "Response", v: "24–48 hours" },
                  { k: "Availability", v: "Mon–Sat" },
                  { k: "Requests", v: "Press • Orders • Wholesale" },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-2xl border border-[rgba(184,147,62,0.22)] bg-white/70 backdrop-blur-xl p-5 shadow-[0_30px_80px_rgba(20,15,10,0.10)]"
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
        </div>
      </div>

      {/* subtle bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FBF7EF] to-transparent pointer-events-none" />
    </section>
  );
};

export default Contact;
