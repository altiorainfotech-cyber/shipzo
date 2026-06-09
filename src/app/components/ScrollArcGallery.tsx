"use client";

import { useRef } from "react";
import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";

const COLS = 6;

// 4 rows × 6 cols = 24 cards
const IMAGES = [
  "/hg-images/64ddf4bc1951138700a64251_Breeder - 1.jpg",
  "/hg-images/64de01641951138700b44b78_Bitget-1-2.jpeg",
  "/hg-images/64ddf4bc89aeb93f1651f9b2_Mantra - 1.jpg",
  "/hg-images/64ddf4bc9a064f7034c1c2ab_DL - 1.jpg",
  "/hg-images/64ddf4bcb71a4e6f4396844d_Mantra - 2.jpg",
  "/hg-images/64ddf4bce7a3a91e4da982ab_Mantra - 3.jpg",

  "/hg-images/64ddf4be12def5051b902d01_Niftypays - 2.jpg",
  "/hg-images/64ddf4be1951138700a64499_Morningstar - 1.jpg",
  "/hg-images/64ddf4be459a01ddf7cdc040_Morningstar - 2.jpg",
  "/hg-images/64ddf4be8c75728dbc28ce86_Mantra - 5.jpg",
  "/hg-images/64ddf4bf45b1336a14496621_Soma.jpg",
  "/hg-images/688216a05de42d3adfe4bf47_aether1-awwwards-main.webp",

  "/hg-images/64ddf4bf7e247bf012d69bde_TOS - 3.jpg",
  "/hg-images/64ddf4bfab742eb1f32ca74a_Totem - 1.jpg",
  "/hg-images/64ddf4c07db8d486d213c60e_VitalXP - 2.jpg",
  "/hg-images/64ddf4c08dfeff7554b9d81e_Youmeme.jpg",
  "/hg-images/6734a0e12af1829d3c649f35_bella-cs-hero-img.webp",
  "/hg-images/68386aa95754018c2361b63b_Save & invest - 5.webp",

  "/hg-images/64ddf4bc53f7418145c54414_Kairon - 1.jpg",
  "/hg-images/64de016490d3da8a29779e65_Save & Invest - 4-2.jpeg",
  "/hg-images/64ddf4bc1951138700a64251_Breeder - 1.jpg",
  "/hg-images/64ddf4be12def5051b902d01_Niftypays - 2.jpg",
  "/hg-images/64ddf4bf45b1336a14496621_Soma.jpg",
  "/hg-images/64ddf4bfab742eb1f32ca74a_Totem - 1.jpg",
];

// Parabolic Z: center columns are closest (tz=0), edges pushed farthest back
// This creates the curved arc shape when combined with rotateX
function colZ(col: number): number {
  const t = (col / (COLS - 1)) * 2 - 1; // -1 → 0 → 1
  return -t * t * 2000;
}

export default function ScrollArcGallery() {
  const outerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start end", "end start"],
  });

  // Start heavily tilted (cards appear edge-on), flatten as user scrolls in,
  // slight backward tilt as they scroll out
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [68, 13, 10, -10]
  );

  return (
    <div ref={outerRef} style={{ height: "300vh" }}>
      <div
        className="sticky top-0 h-screen overflow-hidden bg-[#0a0a0a]"
      >
        {/* Heading — bottom-left, always visible */}
        <div className="absolute left-[5vw] bottom-[9vh] z-20 pointer-events-none">
          <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-3">
            04 — Our Partners
          </p>
          <h2
            className="font-black uppercase leading-[0.88] tracking-tight text-white"
            style={{ fontSize: "clamp(3rem, 7vw, 7.5rem)" }}
          >
            ELEVATING
            <br />
            BRANDS.
          </h2>
        </div>

        {/* 3D arc grid */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ perspective: "1400px", perspectiveOrigin: "50% 40%" }}
        >
          <motion.div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${COLS}, clamp(120px, 13vw, 200px))`,
              gap: "12px",
              transformStyle: "preserve-3d",
              rotateX,
            }}
          >
            {IMAGES.map((src, i) => {
              const col = i % COLS;
              const tz = colZ(col);

              return (
                <div
                  key={i}
                  style={{
                    aspectRatio: "16/10",
                    transform: `translateZ(${tz}px)`,
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                  }}
                  className="rounded-xl overflow-hidden"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
