"use client";

import { useEffect, useRef, useState } from "react";

/* ─── Data ──────────────────────────────────────────────────── */
const SERVICES = [
  {
    title: "Brand\nIdentity",
    cards: [
      { src: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=700&q=80", w: 260, x: 8, y: 80, r: -4, aspect: 0.72 },
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80", w: 200, x: 50, y: 280, r: 6, aspect: 1.3 },
    ],
  },
  {
    title: "Digital\nExperiences",
    cards: [
      { src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=700&q=80", w: 280, x: 5, y: 60, r: 3, aspect: 0.65 },
      { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80", w: 190, x: 55, y: 260, r: -5, aspect: 1.2 },
      { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80", w: 220, x: 25, y: 360, r: 8, aspect: 0.9 },
    ],
  },
  {
    title: "WebGL\n/ VR",
    cards: [
      { src: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=700&q=80", w: 300, x: 3, y: 70, r: -2, aspect: 0.7 },
      { src: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=700&q=80", w: 210, x: 52, y: 300, r: 7, aspect: 1.1 },
    ],
  },
  {
    title: "UX / UI",
    cards: [
      { src: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=700&q=80", w: 250, x: 10, y: 65, r: 5, aspect: 0.75 },
      { src: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=700&q=80", w: 200, x: 54, y: 285, r: -6, aspect: 1.15 },
    ],
  },
  {
    title: "Brand\nStrategy",
    cards: [
      { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=80", w: 290, x: 4, y: 55, r: -3, aspect: 0.68 },
      { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80", w: 195, x: 56, y: 270, r: 9, aspect: 1.25 },
    ],
  },
  {
    title: "App\nDevelopment",
    cards: [
      { src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80", w: 230, x: 12, y: 75, r: 4, aspect: 0.5 },
      { src: "https://images.unsplash.com/photo-1601972599748-41f2f9b5e5c8?w=700&q=80", w: 210, x: 5, y: 280, r: -7, aspect: 1.05 },
      { src: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=700&q=80", w: 170, x: 52, y: 360, r: 5, aspect: 1.2 },
    ],
  },
  {
    title: "Web3",
    cards: [
      { src: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=700&q=80", w: 280, x: 6, y: 60, r: -5, aspect: 0.7 },
      { src: "https://images.unsplash.com/photo-1621504450181-5d356f61d307?w=700&q=80", w: 200, x: 53, y: 280, r: 6, aspect: 1.1 },
    ],
  },
  {
    title: "Art\nDirection",
    cards: [
      { src: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=700&q=80", w: 270, x: 7, y: 70, r: 3, aspect: 0.72 },
      { src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=700&q=80", w: 195, x: 55, y: 295, r: -4, aspect: 1.3 },
    ],
  },
  {
    title: "Product\nDesign",
    cards: [
      { src: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=700&q=80", w: 260, x: 9, y: 65, r: -3, aspect: 0.8 },
      { src: "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=700&q=80", w: 205, x: 53, y: 290, r: 7, aspect: 1.15 },
    ],
  },
];

/* ─── FloatingCard ───────────────────────────────────────────── */
function FloatingCard({
  src, w, x, y, r, aspect, visible, delay,
}: {
  src: string; w: number; x: number; y: number;
  r: number; aspect: number; visible: boolean; delay: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: y,
        width: w,
        height: w * aspect,
        borderRadius: 6,
        overflow: "hidden",
        transform: `rotate(${r}deg) translateY(${visible ? 0 : 50}px) scale(${visible ? 1 : 0.9})`,
        opacity: visible ? 1 : 0,
        transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.35)",
        willChange: "transform, opacity",
        zIndex: 2 + delay,
      }}
    >
      <img
        src={src}
        alt=""
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        loading="lazy"
      />
    </div>
  );
}

/* ─── Main ───────────────────────────────────────────────────── */
export default function ElevatingBrands() {
  const rightRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const right = rightRef.current;
      if (!right) return;
      const rows = right.querySelectorAll<HTMLDivElement>("[data-row]");
      const mid = window.innerHeight * 0.42;
      let found = 0;
      rows.forEach((row, i) => {
        const rect = row.getBoundingClientRect();
        if (rect.top <= mid) found = i;
      });
      setActiveIndex(found);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400&display=swap');
        .eb-wrap { background: #0b0b0b; font-family: sans-serif; }
        .eb-grid {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 48px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: start;
        }
        .eb-left {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-right: 48px;
          overflow: visible;
        }
        .eb-heading {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(44px, 5.5vw, 82px);
          font-weight: 400;
          letter-spacing: 3px;
          line-height: 0.9;
          color: #fff;
          margin: 0;
          position: relative;
          z-index: 1;
        }
        .eb-tag {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 4px;
          color: rgba(255,255,255,0.28);
          margin-bottom: 22px;
          display: block;
        }
        .eb-right { padding-top: 28vh; padding-bottom: 32vh; }
        .eb-divider { border: none; border-top: 1px solid rgba(255,255,255,0.07); margin: 0; }
        .eb-row {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 44px 0;
          min-height: 148px;
        }
        .eb-num {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 2px;
          min-width: 28px;
          transition: color 0.4s;
        }
        .eb-title {
          flex: 1;
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(48px, 6vw, 88px);
          font-weight: 400;
          letter-spacing: 2.5px;
          line-height: 0.9;
          white-space: pre-line;
          transition: color 0.45s ease;
          margin: 0;
        }
        .eb-arrow {
          font-size: 15px;
          font-family: 'DM Mono', monospace;
          transition: color 0.4s, transform 0.4s;
        }
      `}</style>

      <section className="eb-wrap">
        <div className="eb-grid">

          {/* LEFT — sticky panel */}
          <div className="eb-left">
            <span className="eb-tag">✦ ✦ ✦ ✦</span>
            <h2 className="eb-heading">
              Elevating<br />
              <span style={{ color: "rgba(255,255,255,0.28)" }}>Brands in</span><br />
              Unexpected<br />
              <span style={{ color: "rgba(255,255,255,0.28)" }}>Ways.</span>
            </h2>

            {/* Cards layer — absolutely positioned over the sticky panel */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                overflow: "visible",
                pointerEvents: "none",
              }}
            >
              {SERVICES.map((svc, si) =>
                svc.cards.map((card, ci) => (
                  <FloatingCard
                    key={`${si}-${ci}`}
                    {...card}
                    visible={activeIndex === si}
                    delay={ci * 90}
                  />
                ))
              )}
            </div>
          </div>

          {/* RIGHT — scrollable rows */}
          <div className="eb-right" ref={rightRef}>
            {SERVICES.map((svc, i) => {
              const active = activeIndex === i;
              return (
                <div key={i} data-row={i}>
                  <hr className="eb-divider" />
                  <div className="eb-row">
                    <span
                      className="eb-num"
                      style={{ color: active ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.15)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className="eb-title"
                      style={{ color: active ? "#ffffff" : "rgba(255,255,255,0.12)" }}
                    >
                      {svc.title}
                    </h3>
                    <span
                      className="eb-arrow"
                      style={{
                        color: active ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.1)",
                        transform: active ? "translateX(5px)" : "translateX(0)",
                      }}
                    >
                      →
                    </span>
                  </div>
                </div>
              );
            })}
            <hr className="eb-divider" />
          </div>

        </div>
      </section>
    </>
  );
}