"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface Card {
  type: "img" | "text";
  src?: string;
  label?: string;
  fx: number;  // final X from viewport centre, vw
  fy: number;  // final Y from viewport centre, vh
  fw: number;  // final card width, vw
  rx: number;  // rotateX deg
  ry: number;  // rotateY deg
  rz: number;  // rotateZ deg
  sp: number;  // scroll-progress when card starts appearing
  dur: number; // fraction of scroll for full entrance
  zi: number;  // z-index  (circle = 4)
}

const CARDS: Card[] = [
  // ── LARGE  (appear early, sit in front of circle) ─────────────────
  { type:"img", fw:23, fx:-18, fy: -5, rx:-5, ry: 12, rz:-2, sp:0.03, dur:0.24, zi:6,
    src:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80" },
  { type:"img", fw:20, fx: 14, fy:-18, rx:-8, ry:-14, rz: 3, sp:0.05, dur:0.24, zi:7,
    src:"https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=900&q=80" },
  { type:"img", fw:21, fx: 40, fy: -4, rx: 3, ry:-18, rz:-3, sp:0.04, dur:0.24, zi:8,
    src:"https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=900&q=80" },
  { type:"img", fw:18, fx:-32, fy: 12, rx: 8, ry: 14, rz:-4, sp:0.07, dur:0.22, zi:6,
    src:"https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=900&q=80" },

  // ── MEDIUM ────────────────────────────────────────────────────────
  { type:"img", fw:15, fx: 28, fy: 17, rx:10, ry: -8, rz: 3, sp:0.09, dur:0.20, zi:5,
    src:"https://images.unsplash.com/photo-1581009137042-c552e485697a?w=700&q=80" },
  { type:"img", fw:14, fx:-23, fy:-28, rx:-12, ry:16, rz: 4, sp:0.10, dur:0.19, zi:5,
    src:"https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=700&q=80" },
  { type:"text", fw:10, fx: 33, fy:-30, rx:-4, ry:-10, rz: 1, sp:0.11, dur:0.17, zi:5,
    label:"Whey\nIsolate" },
  { type:"img", fw:13, fx:-40, fy:  6, rx: 3, ry: 20, rz:-5, sp:0.12, dur:0.19, zi:5,
    src:"https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&q=80" },
  { type:"img", fw:13, fx: 44, fy:-22, rx:-9, ry:-20, rz:-3, sp:0.11, dur:0.18, zi:5,
    src:"https://images.unsplash.com/photo-1544033527-b192dacd1574?w=700&q=80" },
  { type:"text", fw: 9, fx:-35, fy:-20, rx:-5, ry:12, rz:-2, sp:0.13, dur:0.16, zi:5,
    label:"Plant\nBased" },

  // ── SMALL-MEDIUM  (start clustering toward lower area) ────────────
  { type:"img", fw:12, fx:-12, fy: 22, rx: 5, ry: 10, rz:-3, sp:0.14, dur:0.16, zi:3,
    src:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80" },
  { type:"img", fw:11, fx:  6, fy: 24, rx:-4, ry: -8, rz: 2, sp:0.15, dur:0.15, zi:3,
    src:"https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?w=600&q=80" },
  { type:"text", fw: 9, fx:-20, fy: 26, rx: 3, ry:  8, rz:-2, sp:0.16, dur:0.14, zi:3,
    label:"100%\nPure" },
  { type:"img", fw:11, fx: 20, fy: 28, rx: 8, ry: -6, rz: 2, sp:0.17, dur:0.15, zi:3,
    src:"https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=80" },
  { type:"img", fw:10, fx: -4, fy: 30, rx:-6, ry:  5, rz: 4, sp:0.18, dur:0.14, zi:3,
    src:"https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80" },

  // ── TINY  (deep background, clustered at bottom — the depth pile) ──
  { type:"img", fw: 8, fx: -8, fy: 34, rx: 4, ry:  6, rz:-3, sp:0.20, dur:0.13, zi:2,
    src:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=70" },
  { type:"img", fw: 7, fx:  4, fy: 36, rx:-3, ry: -5, rz: 3, sp:0.21, dur:0.12, zi:2,
    src:"https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?w=500&q=70" },
  { type:"text", fw: 7, fx: 24, fy: 32, rx: 5, ry: -8, rz: 2, sp:0.22, dur:0.12, zi:2,
    label:"Lab\nTested" },
  { type:"img", fw: 7, fx: 12, fy: 38, rx:-5, ry:  4, rz:-4, sp:0.23, dur:0.12, zi:2,
    src:"https://images.unsplash.com/photo-1514354316975-78f9afaed6e2?w=500&q=70" },
  { type:"img", fw: 6, fx:-16, fy: 38, rx: 6, ry: -4, rz: 3, sp:0.24, dur:0.11, zi:2,
    src:"https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&q=70" },
  { type:"img", fw: 8, fx:  8, fy: 40, rx:-4, ry:  6, rz:-2, sp:0.25, dur:0.11, zi:2,
    src:"https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=500&q=70" },
  { type:"img", fw: 7, fx: -2, fy: 42, rx: 3, ry: -3, rz: 4, sp:0.26, dur:0.11, zi:2,
    src:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=70" },
  { type:"img", fw: 8, fx: 22, fy: 40, rx:-6, ry: -5, rz:-3, sp:0.25, dur:0.12, zi:2,
    src:"https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=500&q=70" },
  { type:"text", fw: 7, fx:-28, fy: 32, rx: 8, ry: 12, rz:-2, sp:0.22, dur:0.12, zi:2,
    label:"Raw\nQuality" },
];

function ScatterCard({
  card,
  scrollYProgress,
}: {
  card: Card;
  scrollYProgress: MotionValue<number>;
}) {
  const end = Math.min(card.sp + card.dur, 1);

  // Grows from near-invisible → full size  (slow, natural ease via keyframes)
  const scale = useTransform(
    scrollYProgress,
    [card.sp, card.sp + card.dur * 0.35, card.sp + card.dur * 0.75, end],
    [0.04, 0.12, 0.88, 1.0]
  );

  // Fades in quickly as card appears
  const opacity = useTransform(
    scrollYProgress,
    [card.sp, card.sp + card.dur * 0.28],
    [0, 1]
  );

  // Slight upward rise for depth feel
  const y = useTransform(
    scrollYProgress,
    [card.sp, end],
    [16, 0]
  );

  const inner =
    card.type === "text" ? (
      <div className="w-full h-full flex items-center justify-center p-2">
        <p
          className="text-black/50 font-black uppercase tracking-[0.28em] text-center leading-loose select-none"
          style={{ fontSize: "clamp(7px, 0.75vw, 11px)" }}
        >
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
      />
    );

  return (
    // Outer div: CSS positioning + centering (no Framer Motion conflict)
    <div
      style={{
        position: "absolute",
        left: `calc(50% + ${card.fx}vw)`,
        top:  `calc(50% + ${card.fy}vh)`,
        width: `${card.fw}vw`,
        transform: "translate(-50%, -50%)",
        zIndex: card.zi,
        perspective: "700px",
      }}
    >
      {/* Inner: Framer Motion only — scale, opacity, y, 3-axis rotation */}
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
        <div style={{ aspectRatio: "16/10" }}>{inner}</div>
      </motion.div>
    </div>
  );
}

export default function HGGridScroll() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Circle grows in at very start
  const circleScale = useTransform(scrollYProgress, [0, 0.06], [0.85, 1]);
  const circleOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  // Dashed ring fades in slightly later
  const ringOpacity = useTransform(scrollYProgress, [0.02, 0.12], [0, 0.18]);

  // Heading visible only at very start, before cards fill the screen
  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.14, 0.22],
    [0, 1, 1, 0]
  );
  const headingY = useTransform(scrollYProgress, [0, 0.04], [20, 0]);

  return (
    <section
      ref={ref}
      className="relative"
      style={{ height: "520vh", background: "#f0efeb" }}
    >
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{ background: "#f0efeb" }}
      >
        {/* ── Dashed orbit ring ── */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: "76vw", height: "76vw",
            left: "50%", top: "50%",
            transform: "translate(-50%, -52%)",
            border: "1px dashed rgba(0,0,0,0.35)",
            zIndex: 1,
            opacity: ringOpacity,
          }}
        />

        {/* ── Black circle — the portal cards emerge from ── */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: "60vw", height: "60vw",
            left: "50%", top: "50%",
            transform: "translate(-50%, -52%)",
            background: "#000",
            zIndex: 4,
            scale: circleScale,
            opacity: circleOpacity,
          }}
        />

        {/* ── All scattered cards ── */}
        {CARDS.map((card, i) => (
          <ScatterCard key={i} card={card} scrollYProgress={scrollYProgress} />
        ))}

        {/* ── Heading — bottom-left, matches itsoffbrand layout ── */}
        <motion.div
          className="absolute z-20 left-10 md:left-14 bottom-14 pointer-events-none"
          style={{ opacity: headingOpacity, y: headingY }}
        >
          <p className="text-[#f7931e] text-xs tracking-[0.38em] uppercase mb-3">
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
