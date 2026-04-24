"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CROSS_PATH =
  "M545.377518,12.434885c-64.355896,92.234289-128.960388,184.303412-193.813599,276.207297" +
  "-72.185516,102.294525-144.676514,204.380554-217.473114,306.258026" +
  ",59.929993,1.315247,119.859985,2.630432,179.789978,3.945679" +
  "-69.658081,152.350281-139.316132,304.7005-208.974197,457.050781" +
  ",146.823654-188.493591,293.647263-376.987183,440.470932-565.480743" +
  "-63.763733-.130096-127.527466-.260223-191.291199-.39032" +
  ",23.062805-57.188385,46.074219-114.389343,69.034241-171.602875" +
  ",40.903442-101.926239,81.655762-203.922173,122.256958-305.987845Z";

export default function BrandAnimation() {
  const ref = useRef<HTMLDivElement>(null);

  // Exact pixel distance from viewport center to bottom edge (minus half SVG height).
  // Calculated client-side so the cross starts right at the bottom centre.
  const [startY, setStartY] = useState(420);
  useEffect(() => {
    const calc = () => setStartY(window.innerHeight / 2 - 130);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // y: shape travels from bottom → centre over first 30% of scroll, then stays
  const y = useTransform(scrollYProgress, [0, 0.3], [startY, 0]);

  // Exponential-feel growth: each keyframe ~3× the last so size feels
  // proportionally continuous — no sudden jump when shape locks to centre
  const scale = useTransform(
    scrollYProgress,
    [0,    0.2,  0.4, 0.58, 0.75],
    [0.12, 0.38, 1.3, 6,    28]
  );

  // Constant-rate rotation throughout both phases
  const rotate = useTransform(scrollYProgress, [0, 0.75], [0, -360]);

  const textOp = useTransform(scrollYProgress, [0.58, 0.72], [0, 1]);
  const textY  = useTransform(scrollYProgress, [0.58, 0.72], [40, 0]);
  const hintOp = useTransform(scrollYProgress, [0, 0.15],    [1, 0]);

  return (
    <div ref={ref} className="h-[300vh]">
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{ backgroundColor: "#080808" }}
      >

        {/* ── GRADIENT LAYER ── */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(255deg, #facb0e, #f06ba8 30%, #78bae6 65%, #fff)",
            }}
          />
          <motion.div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(255deg, #78bae6, #facb0e 40%, #f06ba8 75%, #fff)",
            }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/*
         * ── BLEND CONTAINER ──
         * Full-viewport, always covers the gradient.
         * Only the SVG motion wrapper translates + scales + rotates —
         * the container itself never moves, so gradient stays hidden
         * everywhere except inside the growing cross.
         */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: "#080808", mixBlendMode: "multiply" }}
        >
          <motion.div
            style={{
              scale,
              rotate,
              y,
              transformOrigin: "center center",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 650.284103 1069.112591"
              width="160"
              height="260"
              style={{ display: "block" }}
            >
              <path
                d={CROSS_PATH}
                fill="#ffffff"
                style={{}}
              />
            </svg>
          </motion.div>
        </div>

        {/* ── TEXT ── fades in once gradient floods viewport */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center text-center pointer-events-none px-10"
          style={{ opacity: textOp, y: textY }}
        >
          <h2
            className="font-black uppercase"
            style={{
              fontSize: "clamp(1.4rem, 3.6vw, 3.8rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1.05,
              color: "rgba(18, 30, 22, 0.80)",
            }}
          >
            WHERE RAWDOSE IS THE STANDARD.
            <br />
            CHOOSE YOUR PROTEIN.
          </h2>
        </motion.div>

        {/* ── Scroll hint ── */}
        <motion.p
          className="absolute bottom-10 left-0 right-0 text-center text-xs tracking-[0.4em] uppercase font-semibold text-neutral-400 pointer-events-none z-10"
          style={{ opacity: hintOp }}
        >
          Scroll to reveal
        </motion.p>

      </div>
    </div>
  );
}
