"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroSection() {
  const wrapperRef   = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const textRef      = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 5200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const wrapper = wrapperRef.current;
      const media   = mediaWrapRef.current;
      const text    = textRef.current;
      if (!wrapper || !media) return;

      const scrolled  = -wrapper.getBoundingClientRect().top;
      const progress  = Math.min(Math.max(scrolled / window.innerHeight, 0), 1);

      const scale  = 0.18 + progress * 0.82;
      const radius = Math.round(600 - progress * 584);
      media.style.transform    = `scale(${scale})`;
      media.style.borderRadius = `${radius}px`;

      if (text) {
        const translateY = progress * -38;
        const opacity    = Math.max(0, 1 - progress * 2.2);
        text.style.transform = `translateY(${translateY}vh)`;
        text.style.opacity   = String(opacity);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={wrapperRef} style={{ height: "200vh" }}>

      <section
        className="relative bg-[#0a0a0a] text-white"
        style={{
          height: "100vh",
          position: "sticky",
          top: 0,
          clipPath: "inset(0)",
        }}
      >
        {/* nav spacer */}
        <div style={{ height: "72px" }} />

        {/* ── TEXT CONTENT ── */}
        <div
          ref={textRef}
          className="flex flex-col items-center text-center px-6"
          style={{ paddingTop: "4vh", willChange: "transform, opacity" }}
        >
          <h1
            className="font-black uppercase leading-[0.87] tracking-tight mb-5"
            style={{ fontSize: "clamp(2.2rem, 8.5vw, 8.5rem)", overflow: "hidden" }}
          >
            {["FUEL", "THE", "GYM"].map((word, i) => (
              <span
                key={word}
                style={{
                  display: "inline-block",
                  opacity: animate ? 1 : 0,
                  transform: animate ? "translateY(0)" : "translateY(60px)",
                  transition: animate
                    ? `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${i * 0.12}s, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${i * 0.12}s`
                    : "none",
                  marginRight: "0.25em",
                }}
              >
                {word}
              </span>
            ))}
            <br />
            <span
              style={{
                display: "inline-block",
                opacity: animate ? 1 : 0,
                transform: animate ? "translateY(0)" : "translateY(60px)",
                transition: animate
                  ? `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${3 * 0.12}s, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${3 * 0.12}s`
                  : "none",
                background: "linear-gradient(90deg, #af2d05 0%, #f15a24 50%, #f7931e 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              MACHINE.
            </span>
          </h1>

          <p
            className="text-white/40 uppercase leading-loose mb-7 max-w-[400px]"
            style={{
              fontSize: "10px",
              letterSpacing: "0.34em",
              opacity: animate ? 1 : 0,
              transform: animate ? "translateY(0)" : "translateY(60px)",
              transition: animate
                ? "opacity 0.7s cubic-bezier(0.22,1,0.36,1) 0.48s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.48s"
                : "none",
            }}
          >
            WE DISPENSE WITH PRECISION, DELIVERING PREMIUM RAW PROTEIN
            <br />
            THROUGH SMART GYM MACHINES — PAY, SELECT, MIX AND GO.
          </p>

          {/* Circle scroll arrow */}
          <a
            href="#about"
            aria-label="Scroll down"
            className="w-[50px] h-[50px] rounded-full border border-white/20 flex items-center justify-center text-white/40 hover:text-[#f7931e] hover:border-[#f7931e]/50 transition-colors duration-300"
            style={{
              opacity: animate ? 1 : 0,
              transform: animate ? "translateY(0)" : "translateY(60px)",
              transition: animate
                ? "opacity 0.7s cubic-bezier(0.22,1,0.36,1) 0.6s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.6s"
                : "none",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2v12M3 9.5l5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* ── LEFT PILL ── */}
        <a
          href="#about"
          className="absolute bottom-8 left-8 z-20 hidden md:flex items-center px-7 py-[14px] rounded-full border border-white/20 text-[13px] text-white/50 tracking-wide whitespace-nowrap transition-all duration-200"
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.borderColor = "#f15a24";
            (e.currentTarget as HTMLElement).style.color = "#f7931e";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.borderColor = "";
            (e.currentTarget as HTMLElement).style.color = "";
          }}
        >
          Explore Machine
        </a>

        {/* ── RIGHT PILL ── */}
        <a
          href="#cta"
          className="absolute bottom-8 right-8 z-20 hidden md:flex items-center px-7 py-[14px] rounded-full border border-white/20 text-[13px] text-white/50 tracking-wide whitespace-nowrap transition-all duration-200"
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.borderColor = "#f15a24";
            (e.currentTarget as HTMLElement).style.color = "#f7931e";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.borderColor = "";
            (e.currentTarget as HTMLElement).style.color = "";
          }}
        >
          Find a Location
        </a>

        {/* ── MEDIA ── */}
        <div
          ref={mediaWrapRef}
          className="absolute left-0 right-0 bottom-0 z-10"
          style={{
            height: "100vh",
            transform: "scale(0.18)",
            borderRadius: "600px",
            transformOrigin: "bottom center",
            overflow: "hidden",
            willChange: "transform, border-radius",
            opacity: animate ? 1 : 0,
            transition: animate ? "opacity 0.8s cubic-bezier(0.22,1,0.36,1) 1.1s" : "none",
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          >
            <source
              src="https://pub-00cafda969bc42d5aac5365b6609f526.r2.dev/services-videos/blockchain-technology.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        {/* ── MOBILE BUTTONS ── */}
        <div className="absolute bottom-5 left-0 right-0 flex md:hidden justify-center gap-4 px-8 z-20">
          <a href="#about" className="flex-1 text-center px-5 py-3 rounded-full border border-white/20 text-xs text-white/50 tracking-wider hover:text-white transition-all duration-200">
            Explore
          </a>
          <a href="#cta" className="flex-1 text-center px-5 py-3 rounded-full border border-white/20 text-xs text-white/50 tracking-wider hover:text-white transition-all duration-200">
            Find Location
          </a>
        </div>
      </section>
    </div>
  );
}
