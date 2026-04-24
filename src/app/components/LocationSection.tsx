"use client";

import { useEffect, useRef } from "react";

// Cards positioned as % of the full-section width/height.
// Negative values and values > 100 intentionally go off-screen.
const CARDS = [
  // ── off-left ──────────────────────────────────────────────────────
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80", left: -14, top: 26,  w: 25, delay: 0.05, z: 8  },
  { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80", left: -7,  top: 58,  w: 20, delay: 0.08, z: 8  },
  // ── off-top ────────────────────────────────────────────────────────
  { src: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=80", left: 34,  top: -16, w: 27, delay: 0.04, z: 8  },
  { src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80", left: 64,  top: -8,  w: 19, delay: 0.07, z: 10 },
  // ── off-right ──────────────────────────────────────────────────────
  { src: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=800&q=80", left: 91,  top: 16,  w: 22, delay: 0.06, z: 10 },
  { src: "https://images.unsplash.com/photo-1567598508481-65985588e295?w=800&q=80", left: 108, top: 44,  w: 20, delay: 0.09, z: 8  },
  { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80", left: 95,  top: 62,  w: 18, delay: 0.07, z: 8  },
  // ── visible main cluster (behind / in front of text) ───────────────
  { src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80", left: 8,   top: 9,   w: 21, delay: 0.03, z: 12 },
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80", left: 38,  top: 35,  w: 29, delay: 0.00, z: 16 },
  { src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80", left: 68,  top: 32,  w: 21, delay: 0.02, z: 12 },
  { src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80", left: 14,  top: 58,  w: 23, delay: 0.04, z: 20 },
  { src: "https://images.unsplash.com/photo-1583454155184-870a1f63aebc?w=800&q=80", left: 42,  top: 65,  w: 25, delay: 0.02, z: 16 },
  { src: "https://images.unsplash.com/photo-1526506118085-60122a070475?w=800&q=80", left: 70,  top: 60,  w: 21, delay: 0.05, z: 14 },
  { src: "https://images.unsplash.com/photo-1485395578879-6e31d5c79f67?w=800&q=80", left: 3,   top: 74,  w: 16, delay: 0.06, z: 26 },
];

// Where every card starts clustered — centre-bottom of the section
const CLUSTER = { x: 50, y: 74 };

export default function LocationSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const offsets    = useRef<{ x: number; y: number }[]>([]);

  const computeOffsets = () => {
    const section = sectionRef.current;
    if (!section) return;
    const W = section.clientWidth;
    const H = section.clientHeight;
    const cx = (CLUSTER.x / 100) * W;
    const cy = (CLUSTER.y / 100) * H;

    CARDS.forEach((card, i) => {
      const el = cardRefs.current[i];
      if (!el) return;
      const cardCx = (card.left / 100) * W + (card.w / 100) * W / 2;
      const cardCy = (card.top  / 100) * H + el.offsetHeight / 2;
      offsets.current[i] = { x: cx - cardCx, y: cy - cardCy };

      el.style.transform = `translate(${offsets.current[i].x}px,${offsets.current[i].y}px) scale(0.06)`;
      el.style.opacity   = "0";
    });
  };

  useEffect(() => {
    // Wait one frame so layout is complete before measuring
    const raf = requestAnimationFrame(computeOffsets);
    window.addEventListener("resize", computeOffsets);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", computeOffsets); };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      const raw        = -wrapper.getBoundingClientRect().top / scrollable;
      const progress   = Math.min(Math.max(raw, 0), 1);

      cardRefs.current.forEach((el, i) => {
        if (!el || !offsets.current[i]) return;
        const { x, y } = offsets.current[i];
        const p        = Math.min(Math.max((progress - CARDS[i].delay) / 0.82, 0), 1);
        const eased    = 1 - Math.pow(1 - p, 3);

        el.style.transform = `translate(${x * (1 - eased)}px,${y * (1 - eased)}px) scale(${0.06 + eased * 0.94})`;
        el.style.opacity   = String(Math.min(eased * 3.5, 1));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="locations" className="border-t border-white/5">
      <div ref={wrapperRef} style={{ height: "280vh", position: "relative" }}>
        <div
          ref={sectionRef}
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            /* clipPath clips off-screen cards without creating a scroll container */
            clipPath: "inset(0)",
          }}
        >
          {/* ── Image cards — full width, some off-screen ── */}
          {CARDS.map((card, i) => (
            <div
              key={i}
              ref={el => { cardRefs.current[i] = el; }}
              style={{
                position: "absolute",
                left:    `${card.left}%`,
                top:     `${card.top}%`,
                width:   `${card.w}%`,
                aspectRatio: "16 / 10",
                opacity: 0,
                zIndex:  card.z,
                willChange: "transform, opacity",
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: "0 12px 50px rgba(0,0,0,0.55)",
              }}
            >
              <img
                src={card.src}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          ))}

          {/* ── Left text overlay (sits above background cards, below foreground cards) ── */}
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: "8%",
              width: "38%",
              paddingLeft: "clamp(2rem, 5vw, 5rem)",
              zIndex: 22,
              pointerEvents: "none",
            }}
          >
            <p style={{ color: "#f7931e", fontSize: 10, letterSpacing: "0.35em", textTransform: "uppercase", marginBottom: "1.2rem" }}>
              06 — Locations
            </p>
            <h2
              className="font-black uppercase text-white"
              style={{ fontSize: "clamp(2.4rem, 5vw, 5.5rem)", lineHeight: 0.92, letterSpacing: "-0.02em", marginBottom: "1.2rem" }}
            >
              FIND A<br />RAWDOSE<br />NEAR YOU.
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.8, maxWidth: 270, marginBottom: "1.6rem" }}>
              Available at premium gyms across the country. New locations added every month.
            </p>
            <a
              href="#cta"
              className="hover:text-[#f7931e] transition-colors duration-300"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                color: "rgba(255,255,255,0.5)",
                fontSize: 10,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                textDecoration: "none",
                pointerEvents: "auto",
              }}
            >
              Request your gym
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Small dot — decorative, matches OFF+BRAND style */}
          <div
            style={{
              position: "absolute",
              left: "clamp(2rem, 5vw, 5rem)",
              bottom: "4%",
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#f7931e",
              zIndex: 22,
            }}
          />
        </div>
      </div>
    </section>
  );
}
