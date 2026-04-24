"use client";

import { useEffect, useRef, useState } from "react";

const CARDS = [
  {
    step: "01",
    title: "Approach\nthe Machine",
    desc: "Walk up to the RAWDOSE dispenser at your gym. The touchscreen shows all available flavours, brand info, and serving sizes.",
  },
  {
    step: "02",
    title: "Select Your\nFlavour",
    desc: "Browse from 6+ flavours — Chocolate, Vanilla, Strawberry, Mango, Mint Choc, or Unflavoured. Pick your portion size.",
  },
  {
    step: "03",
    title: "Pay\nInstantly",
    desc: "Pay via card, UPI, or contactless in seconds. No app required. Your payment is confirmed on screen immediately.",
  },
  {
    step: "04",
    title: "Dispense\n& Mix",
    desc: "Collect your precisely measured protein portion. Mix into your shaker with water or milk. Shake, drink, and go.",
  },
];

const STEPS = CARDS.length - 1; // 3

export default function HowItWorks() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const cardRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const section   = sectionRef.current;
      const container = containerRef.current;
      if (!section || !container) return;

      const rect     = section.getBoundingClientRect();
      const total    = section.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const perSlot  = total / STEPS;

      const stepIndex = Math.min(Math.floor(scrolled / perSlot), STEPS - 1);
      const stepP     = (scrolled - stepIndex * perSlot) / perSlot;

      // active = card currently dominant in slot 1
      // before any scroll: card 0. After step N completes: card N+1
      const active = stepP > 0.5 ? stepIndex + 1 : stepIndex;
      setActiveCard(active);

      // card width + gap in px
      const cardW = container.offsetWidth / 2 - 8; // half width minus half gap
      const gap   = 16;
      // slot1 center offset from container left = 0
      // slot2 center offset = cardW + gap
      const slot2X = cardW + gap;

      CARDS.forEach((_, i) => {
        const card = cardRefs.current[i];
        if (!card) return;

        if (i === 0) {
          card.style.transform = "translateX(0px)";
          card.style.opacity   = "1";
          card.style.zIndex    = "1";
          return;
        }

        const stepsAgo = stepIndex - (i - 1);

        if (stepsAgo < 0) {
          // not yet visible — parked at slot2 + one full container width to the right
          card.style.transform = `translateX(${slot2X + container.offsetWidth}px)`;
          card.style.opacity   = "0";
          card.style.zIndex    = "2";
        } else if (stepsAgo === 0) {
          // sliding from slot2 → slot1
          const x = slot2X * (1 - stepP);
          card.style.transform = `translateX(${x}px)`;
          card.style.opacity   = "1";
          card.style.zIndex    = String(i + 2);
        } else {
          // already stacked on slot1
          card.style.transform = "translateX(0px)";
          card.style.opacity   = "1";
          card.style.zIndex    = String(i + 2);
        }

        // next card slides into slot2 simultaneously
        const nextI = stepIndex + 2; // next card index
        if (i === nextI && nextI < CARDS.length) {
          const fromX = slot2X + container.offsetWidth;
          const x     = fromX - stepP * container.offsetWidth;
          card.style.transform = `translateX(${x}px)`;
          card.style.opacity   = "1";
          card.style.zIndex    = "2";
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="how" className="border-t border-white/5">
      <div ref={sectionRef} style={{ height: `calc(100vh + ${STEPS * 100}vh)`, position: "relative" }}>
        <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", overflow: "hidden" }}>

          {/* ── LEFT 38% ── */}
          <div
            className="flex flex-col justify-center px-8 md:px-16 shrink-0"
            style={{ width: "38%", borderRight: "1px solid rgba(255,255,255,0.05)", paddingTop: "5rem" }}
          >
            <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-5">
              02 — How It Works
            </p>
            <h2 className="text-[clamp(2rem,3.5vw,3.8rem)] font-black uppercase leading-[0.95] tracking-tight">
              FOUR<br />STEPS<br />TO FUEL.
            </h2>
            <div className="mt-10 flex flex-col gap-4">
              {CARDS.map((c, i) => {
                const isActive = i === activeCard;
                return (
                  <div key={c.step} className="flex items-center gap-3" style={{ transition: "opacity 0.3s ease" }}>
                    <span style={{ color: "#f7931e", fontSize: 10, fontWeight: 700, letterSpacing: "0.25em", opacity: isActive ? 1 : 0.35 }}>
                      {c.step}
                    </span>
                    <span style={{
                      fontSize: 11,
                      fontWeight: isActive ? 700 : 400,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: isActive ? "#ffffff" : "rgba(255,255,255,0.25)",
                      transition: "color 0.3s ease, font-weight 0.3s ease",
                    }}>
                      {c.title.replace("\n", " ")}
                    </span>
                    {isActive && (
                      <div style={{ width: 20, height: 1, background: "#f7931e", marginLeft: 4 }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT 62% ── */}
          <div style={{ width: "62%", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "5rem 2rem 2rem 2rem" }}>
            {/* centered container — cards are positioned relative to this */}
            <div
              ref={containerRef}
              style={{ position: "relative", width: "100%", height: "50%", maxHeight: "500px" }}
            >
              {CARDS.map((card, i) => (
                <div
                  key={card.step}
                  ref={el => { cardRefs.current[i] = el; }}
                  style={{
                    position: "absolute",
                    top: 0, bottom: 0, left: 0,
                    width: "calc(50% - 8px)",
                    background: "linear-gradient(145deg, #111 0%, #0a0a0a 100%)",
                    border: "1px solid rgba(247,147,30,0.15)",
                    overflow: "hidden",
                    willChange: "transform, opacity",
                    transform: i === 0 ? "translateX(0px)" : i === 1 ? "translateX(calc(100% + 16px))" : "translateX(300%)",
                    opacity: i <= 1 ? 1 : 0,
                    zIndex: i + 1,
                  }}
                >
                  {/* glowing orange corner top-left */}
                  <div style={{
                    position: "absolute", top: 0, left: 0,
                    width: 120, height: 120,
                    background: "radial-gradient(circle at 0% 0%, rgba(247,147,30,0.18) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }} />

                  {/* bottom-right glow */}
                  <div style={{
                    position: "absolute", bottom: 0, right: 0,
                    width: 100, height: 100,
                    background: "radial-gradient(circle at 100% 100%, rgba(175,45,5,0.15) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }} />

                  {/* content */}
                  <div style={{ position: "relative", zIndex: 1, padding: "2rem", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>

                    {/* top row — step badge */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        border: "1px solid rgba(247,147,30,0.3)",
                        padding: "4px 12px",
                        borderRadius: 2,
                      }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#f7931e" }} />
                        <span style={{ color: "#f7931e", fontSize: 10, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
                          Step {card.step}
                        </span>
                      </div>
                      <span style={{ color: "rgba(255,255,255,0.1)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase" }}>04</span>
                    </div>

                    {/* title */}
                    <div>
                      <h3
                        className="font-black uppercase whitespace-pre-line"
                        style={{
                          fontSize: "clamp(1.3rem, 1.8vw, 2rem)",
                          lineHeight: 1.05,
                          letterSpacing: "-0.02em",
                          marginBottom: "0.75rem",
                        }}
                      >
                        {card.title}
                      </h3>
                      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, lineHeight: 1.7 }}>
                        {card.desc}
                      </p>
                    </div>

                    {/* bottom — large step number + divider */}
                    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                      <div style={{
                        width: 36, height: 1,
                        background: "linear-gradient(90deg, #f7931e, transparent)",
                      }} />
                      <span
                        className="font-black select-none"
                        style={{
                          fontSize: "clamp(3.5rem, 5vw, 5rem)",
                          lineHeight: 1,
                          background: "linear-gradient(135deg, rgba(247,147,30,0.12), rgba(175,45,5,0.06))",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        {card.step}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
