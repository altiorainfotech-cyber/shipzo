"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface Card {
  type: "img" | "text";
  src?: string;
  label?: string;
  fx: number;   // final X offset from viewport center, vw
  fy: number;   // final Y offset from viewport center, vh
  fw: number;   // card width, vw
  ar: string;   // aspect-ratio
  rx: number;   // rotateX deg
  ry: number;   // rotateY deg
  rz: number;   // rotateZ deg
  sp: number;   // scroll progress when card starts appearing
  zi: number;   // z-index
}

const DUR = 0.13; // scroll % each card takes to fully appear

const CARDS: Card[] = [
  // Appear in scroll order (ascending sp)
  { type: "img",  src: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700&q=80",
    fx: 26,  fy: -20, fw: 23, ar: "16/10", rx: -6, ry: -14, rz:  2, sp: 0.04, zi: 8 },
  { type: "img",  src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=80",
    fx: 40,  fy:  -4, fw: 20, ar: "16/10", rx:  3, ry: -18, rz: -3, sp: 0.08, zi: 7 },
  { type: "text", label: "Whey\nIsolate",
    fx: 34,  fy: -30, fw: 10, ar: "auto",  rx: -4, ry: -10, rz:  1, sp: 0.11, zi: 6 },
  { type: "img",  src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=700&q=80",
    fx: 38,  fy:  26, fw: 21, ar: "16/10", rx: 10, ry:  -8, rz:  3, sp: 0.14, zi: 9 },
  { type: "img",  src: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=700&q=80",
    fx: 16,  fy:  34, fw: 27, ar: "4/3",   rx: 12, ry:  -5, rz: -4, sp: 0.17, zi: 10 },
  { type: "text", label: "Plant\nBased",
    fx: 44,  fy:  16, fw:  9, ar: "auto",  rx:  5, ry: -16, rz:  2, sp: 0.20, zi: 5 },
  { type: "img",  src: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=700&q=80",
    fx:  8,  fy: -37, fw: 16, ar: "16/10", rx:-12, ry:   6, rz: -3, sp: 0.22, zi: 7 },
  { type: "img",  src: "https://images.unsplash.com/photo-1544033527-b192dacd1574?w=700&q=80",
    fx:-22,  fy: -26, fw: 18, ar: "16/10", rx: -9, ry:  16, rz:  4, sp: 0.25, zi: 8 },
  { type: "text", label: "100%\nPure",
    fx:-32,  fy: -18, fw:  9, ar: "auto",  rx: -4, ry:  12, rz: -2, sp: 0.28, zi: 5 },
  { type: "img",  src: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=700&q=80",
    fx:-38,  fy:   6, fw: 22, ar: "16/10", rx:  3, ry:  20, rz: -5, sp: 0.31, zi: 9 },
  { type: "img",  src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&q=80",
    fx:-27,  fy:  28, fw: 20, ar: "16/10", rx: 14, ry:  10, rz:  3, sp: 0.34, zi: 8 },
  { type: "text", label: "Raw\nQuality",
    fx:-40,  fy:  32, fw:  9, ar: "auto",  rx:  8, ry:  14, rz: -2, sp: 0.36, zi: 5 },
  { type: "img",  src: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?w=700&q=80",
    fx: -5,  fy:  40, fw: 23, ar: "16/10", rx: 16, ry:  -3, rz:  4, sp: 0.39, zi: 9 },
  { type: "img",  src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&q=80",
    fx:-43,  fy: -12, fw: 15, ar: "16/10", rx: -7, ry:  20, rz: -3, sp: 0.41, zi: 6 },
  { type: "img",  src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80",
    fx: 45,  fy: -27, fw: 15, ar: "16/10", rx:-10, ry: -20, rz: -4, sp: 0.43, zi: 6 },
  { type: "text", label: "Casein\nProtein",
    fx: 36,  fy: -38, fw:  9, ar: "auto",  rx: -5, ry: -12, rz:  2, sp: 0.45, zi: 5 },
  { type: "img",  src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=80",
    fx:-16,  fy:  12, fw: 17, ar: "4/3",   rx:  5, ry:  14, rz: -4, sp: 0.47, zi: 7 },
  { type: "img",  src: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=700&q=80",
    fx:-10,  fy: -41, fw: 19, ar: "16/10", rx:-15, ry:   5, rz:  3, sp: 0.49, zi: 7 },
  { type: "img",  src: "https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?w=700&q=80",
    fx: 45,  fy:  35, fw: 16, ar: "16/10", rx: 14, ry: -12, rz:  5, sp: 0.51, zi: 6 },
  { type: "img",  src: "https://images.unsplash.com/photo-1514354316975-78f9afaed6e2?w=700&q=80",
    fx: 20,  fy:  44, fw: 15, ar: "16/10", rx: 18, ry:  -4, rz:  5, sp: 0.53, zi: 6 },
  { type: "text", label: "Zero\nFillers",
    fx:-14,  fy:  44, fw:  9, ar: "auto",  rx: 14, ry:   8, rz: -3, sp: 0.55, zi: 5 },
  { type: "img",  src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=700&q=80",
    fx: 12,  fy:  20, fw: 25, ar: "16/10", rx:  8, ry:  -6, rz: -2, sp: 0.57, zi: 10 },
];

function FloatingCard({
  card,
  scrollYProgress,
}: {
  card: Card;
  scrollYProgress: MotionValue<number>;
}) {
  const end = Math.min(card.sp + DUR, 1);

  // Scale up from a small "background" size to full size
  const scale = useTransform(
    scrollYProgress,
    [0, card.sp, Math.min(end * 0.9, 1), end],
    [0.25, 0.25, 1.05, 1.0]
  );

  // Fade in as card enters
  const opacity = useTransform(
    scrollYProgress,
    [card.sp, Math.min(card.sp + DUR * 0.45, 1)],
    [0, 1]
  );

  // Slight movement away from center as card enters
  const moveDir = card.fy < 0 ? -30 : 30;
  const y = useTransform(
    scrollYProgress,
    [0, card.sp, end],
    [-moveDir * 0.3, -moveDir * 0.3, 0]
  );

  const inner =
    card.type === "text" ? (
      <div className="flex items-center justify-center px-4 py-3">
        <p className="text-black/50 font-black uppercase tracking-[0.28em] text-center leading-loose select-none"
           style={{ fontSize: "clamp(7px, 0.7vw, 11px)" }}>
          {card.label?.split("\n").map((l, i) => (
            <span key={i} className="block">{l}</span>
          ))}
        </p>
      </div>
    ) : (
      <img
        src={card.src}
        alt=""
        loading="lazy"
        draggable={false}
        className="w-full h-full object-cover block"
        style={{ aspectRatio: card.ar }}
      />
    );

  return (
    // Outer: CSS positioning (no conflict with Framer Motion transforms)
    <div
      style={{
        position: "absolute",
        left: `calc(50% + ${card.fx}vw)`,
        top: `calc(50% + ${card.fy}vh)`,
        width: `${card.fw}vw`,
        transform: "translate(-50%, -50%)",
        zIndex: card.zi,
        perspective: "700px",
      }}
    >
      {/* Inner: Framer Motion only */}
      <motion.div
        style={{
          scale,
          opacity,
          y,
          rotateX: card.rx,
          rotateY: card.ry,
          rotateZ: card.rz,
          willChange: "transform, opacity",
        }}
        className={
          card.type === "img"
            ? "overflow-hidden rounded-xl shadow-2xl"
            : "rounded-lg"
        }
      >
        {inner}
      </motion.div>
    </div>
  );
}

export default function FloatingCardsScroll() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.07, 0.55, 0.65],
    [0, 1, 1, 0]
  );
  const headingY = useTransform(scrollYProgress, [0, 0.07], [28, 0]);

  return (
    <section ref={ref} className="relative" style={{ height: "560vh", background: "#f0efeb" }}>
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{ background: "#f0efeb" }}
      >
        {/* Orbit ring */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: "76vw",
            height: "76vw",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -52%)",
            border: "1px dashed rgba(0,0,0,0.12)",
            zIndex: 1,
          }}
        />

        {/* Black circle — cards emerge from behind this */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: "60vw",
            height: "60vw",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -52%)",
            background: "#000",
            zIndex: 3,
          }}
        />

        {/* All floating cards (rendered below and above the circle via z-index) */}
        {CARDS.map((card, i) => (
          <FloatingCard key={i} card={card} scrollYProgress={scrollYProgress} />
        ))}

        {/* Headline — bottom-left, like itsoffbrand */}
        <motion.div
          className="absolute z-20 left-10 md:left-16 bottom-14 pointer-events-none"
          style={{ opacity: headingOpacity, y: headingY }}
        >
          <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-3">
            04 — Our Quality
          </p>
          <h2
            className="font-black uppercase leading-[0.92] tracking-tight text-black"
            style={{ fontSize: "clamp(2.2rem, 6vw, 5.5rem)" }}
          >
            PURE PROTEIN.<br />EVERY REP.
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
