"use client";

import { useState } from "react";

const ITEMS = [
  {
    title: "High Quality Protein",
    desc: "Every gram dispensed is sourced directly from our vetted partnership brands. No fillers, no blends — just clean, premium protein your body actually wants.",
  },
  {
    title: "Precise Dosing Every Time",
    desc: "Our machine dispenses the exact amount you pay for. No wastage, no guesswork. Your perfect measured serving, consistently delivered.",
  },
  {
    title: "No Tub. No Mess.",
    desc: "Forget dragging a 2 kg tub to the gym. RAWDOSE is right there — a fresh portion whenever you need it, zero hassle, zero prep.",
  },
  {
    title: "Partnership Brands Only",
    desc: "We partner exclusively with premium, trusted protein brands. Every batch is quality-checked before it goes into our machines. No compromises.",
  },
  {
    title: "Mix & Go in Seconds",
    desc: "Collect your portion, pour it into your shaker with water or milk, shake for 10 seconds, and you're ready. Nutrition that fits your pace.",
  },
];

export default function WhyRawdose() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-52 px-8 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-5">
          04 — Why RAWDOSE
        </p>
        <div className="grid items-start" style={{ gridTemplateColumns: "40% 60%", gap: "4rem" }}>

          {/* left — sticky heading */}
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tight md:sticky md:top-28">
            BUILT FOR<br />SERIOUS<br />ATHLETES.
          </h2>

          {/* right — accordion list */}
          <div style={{ backgroundColor: "#1a0d05", padding: "2rem", borderRadius: "24px" }}>
            {ITEMS.map(({ title, desc }, i) => {
              const isActive = hovered === i;
              const isLast   = i === ITEMS.length - 1;
              return (
                <div
                  key={title}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    borderTop: "1px solid rgb(250 250 250 / 34%)",
                    borderLeft: "1px solid rgb(250 250 250 / 34%)",
                    borderRight: "1px solid rgb(250 250 250 / 34%)",
                    borderBottom: isLast ? "1px solid rgb(250 250 250 / 34%)" : "none",
                    borderRadius: "21px 21px 0 0",
                    marginTop: i === 0 ? 0 : "-3px",
                    padding: "2.05rem 1.5rem",
                    backgroundColor: isActive ? "#ffffff" : "rgba(255,255,255,0.02)",
                    transition: "background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    position: "relative",
                    zIndex: isActive ? 2 : 1,
                    cursor: "default",
                  }}
                >
                  {/* title row */}
                  <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                    <span style={{
                      color: isActive ? "#000000" : "#f7931e",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.25em",
                      flexShrink: 0,
                      transition: "color 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 style={{
                      fontSize: "clamp(1rem, 2vw, 1.4rem)",
                      fontWeight: 900,
                      textTransform: "uppercase",
                      letterSpacing: "-0.01em",
                      color: isActive ? "#000000" : "#ffffff",
                      transition: "color 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}>
                      {title}
                    </h3>
                  </div>

                  {/*
                    Grid-rows trick: animating grid-template-rows from 0fr → 1fr
                    expands to the content's natural height with no layout jump.
                    Far smoother than max-height because the browser knows the
                    exact target size at every frame.
                  */}
                  <div style={{
                    display: "grid",
                    gridTemplateRows: isActive ? "1fr" : "0fr",
                    transition: "grid-template-rows 0.55s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}>
                    <div style={{ overflow: "hidden" }}>
                      <p style={{
                        color: "rgba(0,0,0,0.58)",
                        fontSize: 13,
                        lineHeight: 1.8,
                        paddingTop: "0.75rem",
                        paddingLeft: "2.5rem",
                        paddingBottom: "0.25rem",
                      }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
