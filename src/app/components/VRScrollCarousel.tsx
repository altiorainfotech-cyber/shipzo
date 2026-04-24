"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80", label: "Gym Strength",  fy: -35 },
  { src: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=900&q=80", label: "Whey Isolate",  fy:  45 },
  { src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=900&q=80", label: "Performance",   fy: -20 },
  { src: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=900&q=80", label: "Plant Based",    fy:  60 },
  { src: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=900&q=80", label: "Build Muscle",  fy: -50 },
  { src: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=900&q=80", label: "Pure Protein",  fy:  25 },
  { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=900&q=80", label: "Zero Fillers",  fy: -40 },
  { src: "https://images.unsplash.com/photo-1544033527-b192dacd1574?w=900&q=80", label: "Raw Quality",    fy:  55 },
  { src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80", label: "Nutrition",     fy: -25 },
  { src: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=900&q=80", label: "Recovery",       fy:  30 },
];

const N       = IMAGES.length;   // 10 cards
const ANGLE   = 360 / N;         // 36° per card
const RADIUS  = 650;             // cylinder radius px
const CARD_W  = 360;
const CARD_H  = 225;             // 16:10

export default function VRScrollCarousel() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // One full 360° + one extra slot so the last card fully passes through
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, -(360 + ANGLE)]);

  // Subtle vertical camera tilt — enhances the VR "looking around" feel
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [4, -3, 5, -4, 3]
  );

  // Heading fades out quickly so the VR space opens up
  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.10, 0.18],
    [0, 1, 1, 0]
  );

  // Scroll hint fades out as soon as scrolling begins
  const hintOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative"
      style={{ height: "480vh", background: "#080808" }}
    >
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{ background: "#080808" }}
      >
        {/* ── Perspective container ── */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ perspective: "1200px", perspectiveOrigin: "50% 50%" }}
        >
          {/* ── Cylinder ── width:0, height:0 so children spread from this point ── */}
          <motion.div
            style={{
              rotateY,
              rotateX,
              transformStyle: "preserve-3d",
              width: 0,
              height: 0,
            }}
          >
            {IMAGES.map((img, i) => {
              const angle = ANGLE * i; // degrees around the cylinder
              const topOffset = (-CARD_H / 2) + img.fy; // vary heights for depth

              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width:  `${CARD_W}px`,
                    height: `${CARD_H}px`,
                    left:   `${-CARD_W / 2}px`,
                    top:    `${topOffset}px`,
                    // Place card on the cylinder surface
                    transform: `rotateY(${angle}deg) translateZ(${RADIUS}px)`,
                    // Hides card when it faces away (the "VR behind you" effect)
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className="overflow-hidden rounded-2xl"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover"
                  />

                  {/* Card label */}
                  <div className="absolute bottom-0 left-0 right-0 px-4 py-3"
                       style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75), transparent)" }}>
                    <p className="text-white text-[10px] font-black uppercase tracking-[0.25em]">
                      {img.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* ── Vignette — darkens sides/edges for VR tunnel effect ── */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background:
              "radial-gradient(ellipse 55% 90% at 50% 50%, transparent 35%, #080808 82%)",
          }}
        />

        {/* ── Centre heading — fades before VR begins ── */}
        <motion.div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center pointer-events-none px-8"
          style={{ opacity: headingOpacity }}
        >
          <p className="text-[#f7931e] text-xs tracking-[0.4em] uppercase mb-4">
            04 — Quality
          </p>
          <h2
            className="font-black uppercase leading-[0.92] tracking-tight text-white"
            style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}
          >
            LOOK AROUND.<br />PURE EVERYWHERE.
          </h2>
        </motion.div>

        {/* ── Scroll hint ── */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 pointer-events-none"
          style={{ opacity: hintOpacity }}
        >
          <div className="w-6 h-px bg-white/40" />
          <p className="text-white/40 text-[9px] uppercase tracking-[0.35em]">
            Scroll to rotate
          </p>
          <div className="w-6 h-px bg-white/40" />
        </motion.div>
      </div>
    </section>
  );
}
