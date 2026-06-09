"use client";

import { useRef } from "react";
import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";

const GRID_ITEMS = [
  // Row 1
  { type: "img",  src: "/hg-images/64ddf4bc1951138700a64251_Breeder - 1.jpg",            tz: -5233 },
  { type: "text", label: "BRAND\nIDENTITY",                                               tz: -1325 },
  { type: "img",  src: "/hg-images/64de01641951138700b44b78_Bitget-1-2.jpeg",             tz: -4631 },
  { type: "text", label: "UX/UI",                                                          tz: -1987 },
  { type: "img",  src: "/hg-images/64ddf4bc89aeb93f1651f9b2_Mantra - 1.jpg",              tz: -4912 },
  { type: "img",  src: "/hg-images/64de016490d3da8a29779e65_Save & Invest - 4-2.jpeg",    tz: -4889 },
  { type: "text", label: "WEBGL/VR",                                                       tz: -4096 },
  { type: "img",  src: "/hg-images/64ddf4bc9a064f7034c1c2ab_DL - 1.jpg",                  tz: -3393 },
  // Row 2
  { type: "img",  src: "/hg-images/64ddf4bcb71a4e6f4396844d_Mantra - 2.jpg",              tz: -1096 },
  { type: "img",  src: "/hg-images/64ddf4bce7a3a91e4da982ab_Mantra - 3.jpg",              tz: -4042 },
  { type: "text", label: "APP\nDEVELOPMENT",                                              tz: -4134 },
  { type: "img",  src: "/hg-images/64ddf4be12def5051b902d01_Niftypays - 2.jpg",           tz: -1762 },
  { type: "img",  src: "/hg-images/64ddf4be1951138700a64499_Morningstar - 1.jpg",         tz: -1828 },
  { type: "text", label: "BRAND\nSTRATEGY",                                               tz: -2966 },
  { type: "img",  src: "/hg-images/64ddf4be459a01ddf7cdc040_Morningstar - 2.jpg",         tz: -210  },
  { type: "img",  src: "/hg-images/64ddf4be8c75728dbc28ce86_Mantra - 5.jpg",              tz: -4413 },
  // Row 3
  { type: "text", label: "WEB3",                                                           tz: -3574 },
  { type: "img",  src: "/hg-images/64ddf4bf45b1336a14496621_Soma.jpg",                    tz: -145  },
  { type: "img",  src: "/hg-images/64ddf4bf7e247bf012d69bde_TOS - 3.jpg",                 tz: -4793 },
  { type: "img",  src: "/hg-images/64ddf4bfab742eb1f32ca74a_Totem - 1.jpg",               tz: -5995 },
  { type: "text", label: "MY\nART",                                                        tz: -2609 },
  { type: "img",  src: "/hg-images/64ddf4c07db8d486d213c60e_VitalXP - 2.jpg",             tz: -3606 },
  { type: "img",  src: "/hg-images/64ddf4c08dfeff7554b9d81e_Youmeme.jpg",                 tz: -3628 },
  { type: "text", label: "ART\nDIRECTION",                                                tz: -2226 },
  // Row 4
  { type: "img",  src: "/hg-images/688216a05de42d3adfe4bf47_aether1-awwwards-main.webp",  tz: -1160 },
  { type: "img",  src: "/hg-images/6734a0e12af1829d3c649f35_bella-cs-hero-img.webp",      tz: -980  },
  { type: "text", label: "PRODUCT\nDESIGN",                                               tz: -1719 },
  { type: "img",  src: "/hg-images/68386aa95754018c2361b63b_Save & invest - 5.webp",      tz: -871  },
  { type: "img",  src: "/hg-images/64ddf4bc53f7418145c54414_Kairon - 1.jpg",              tz: -4427 },
  { type: "text", label: "DIGITAL\nEXPERIENCES",                                          tz: -1057 },
  { type: "img",  src: "/hg-images/64ddf4bcb71a4e6f4396844d_Mantra - 2.jpg",              tz: -253  },
  { type: "img",  src: "/hg-images/64ddf4bc53f7418145c54414_Kairon - 1.jpg",              tz: -5189 },
  // Row 5
  { type: "img",  src: "/hg-images/64ddf4bce7a3a91e4da982ab_Mantra - 3.jpg",              tz: -5486 },
  { type: "text", label: "MOTION",                                                         tz: -3217 },
  { type: "img",  src: "/hg-images/64ddf4be12def5051b902d01_Niftypays - 2.jpg",           tz: -4017 },
  { type: "img",  src: "/hg-images/64de016490d3da8a29779e65_Save & Invest - 4-2.jpeg",    tz: -4656 },
  { type: "text", label: "STRATEGY",                                                       tz: -3326 },
  { type: "img",  src: "/hg-images/64ddf4be459a01ddf7cdc040_Morningstar - 2.jpg",         tz: -1523 },
  { type: "img",  src: "/hg-images/64ddf4bf45b1336a14496621_Soma.jpg",                    tz: -1625 },
  { type: "img",  src: "/hg-images/64ddf4c07db8d486d213c60e_VitalXP - 2.jpg",             tz: -2105 },
];

export default function AboutSection() {
  // The OUTER tall container controls scroll distance
  // The INNER sticky div stays at 100vh during scroll — exactly like itsoffbrand
  const outerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start end", "end start"],
  });

  // rotateX: tilted forward entering (25deg) → flat in middle (8deg) → slight back leaving (-5deg)
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [28, 8, 8, -4]
  );

  return (
    <>
      {/* Outer tall div — creates the scroll space (2× viewport height) */}
      <div ref={outerRef} id="about" className="relative" style={{ height: "200vh" }}>

        {/* Sticky inner — stays pinned for the full scroll duration */}
        <div className="sticky top-0 h-screen overflow-hidden bg-[#0a0a0a]">

          {/* Heading — absolute, bottom-left, always visible */}
          <div className="absolute left-[5vw] bottom-[8vh] z-20 pointer-events-none">
            <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-3">
              01 — What Is RAWDOSE
            </p>
            <h2
              className="font-black uppercase leading-[0.88] tracking-tight text-white"
              style={{ fontSize: "clamp(3rem, 7.5vw, 8rem)" }}
            >
              PROTEIN,
              <br />
              YOUR WAY,
              <br />
              INSTANTLY.
            </h2>
            <p className="mt-4 text-white/45 text-base leading-relaxed max-w-[320px]">
              RAWDOSE is an advanced dispensing machine built
              exclusively for gyms — precision protein, on demand.
            </p>
          </div>

          {/* 3D Grid — fills entire screen, perspective container */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ perspective: "4000px" }}
          >
            <motion.div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(8, 1fr)",
                gap: "10px",
                width: "90vw",
                transformStyle: "preserve-3d",
                rotateX,
              }}
            >
              {GRID_ITEMS.map((item, i) => (
                <div
                  key={i}
                  className="rounded-lg overflow-hidden"
                  style={{
                    aspectRatio: "16/10",
                    transform: `translateZ(${item.tz}px)`,
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                  }}
                >
                  {item.type === "img" ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-white/5 rounded-lg border border-white/10">
                      <span className="text-white/60 text-[10px] font-semibold uppercase tracking-wider text-center whitespace-pre-line leading-tight px-2">
                        {item.label}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </>
  );
}