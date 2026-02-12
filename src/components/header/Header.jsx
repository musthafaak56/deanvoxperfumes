import React, { useEffect, useRef, useState } from "react";
import logo from "../../assets/public/images/logos/DEANVOX-white.png";

const navItems = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const headerRef = useRef(null);
  const [translateY, setTranslateY] = useState(0);
  const [isDockedTop, setIsDockedTop] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const headerEl = headerRef.current;
      if (!headerEl) return;

      const headerH = headerEl.offsetHeight || 72;
      const viewportH = window.innerHeight || 0;

      const startY = Math.max(0, viewportH - headerH);
      const travelDistance = startY;

      const progress =
        travelDistance === 0 ? 1 : Math.min(window.scrollY / travelDistance, 1);

      const y = Math.round(startY * (1 - progress));

      setTranslateY(y);
      setIsDockedTop(progress >= 1);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    const onResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={[
        "fixed top-0 left-0 right-0 z-[9999] overflow-hidden will-change-transform",
        "h-[64px] sm:h-[72px] lg:h-[92px]",
        "border-y border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.35)]",
        "backdrop-blur-[16px]",
        "before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:opacity-[0.9]",
        "before:[background:radial-gradient(900px_160px_at_15%_50%,rgba(255,255,255,0.06),transparent_60%),radial-gradient(900px_160px_at_85%_50%,rgba(255,255,255,0.05),transparent_60%)]",
        isDockedTop ? "bg-[rgba(10,10,16,0.34)]" : "bg-[rgba(10,10,16,0.26)]",
      ].join(" ")}
      style={{ transform: `translateY(${translateY}px)` }}
    >
      {/* Center divider ONLY on desktop */}
      <span className="absolute top-0 bottom-0 left-[calc(50%+7.5px)] w-px -translate-x-[0.5px] pointer-events-none bg-white/10 hidden lg:block" />

      <div className="relative w-full h-full flex items-center justify-between px-4 sm:px-6 lg:px-[56px]">
        {/* Logo: small, top-left feel */}
        <a className="inline-flex items-center no-underline shrink-0" href="/">
          <img
            src={logo}
            alt="Logo"
            className="block w-[110px] sm:w-[130px] lg:w-[180px] h-auto"
          />
        </a>

        {/* Nav: always horizontal, smaller on mobile */}
        <nav
          className="flex items-center gap-4 sm:gap-6 lg:gap-[54px] flex-wrap justify-end"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="no-underline text-[13px] sm:text-[14px] lg:text-[18px] font-medium tracking-[0.2px] text-[rgba(255,255,255,0.55)] transition-colors duration-[180ms] ease-[ease] hover:text-[rgba(255,255,255,0.85)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
