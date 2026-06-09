"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CDN = "/hg-images";

const IMAGES = [
  "64ddf4bc1951138700a64251_Breeder - 1.jpg",
  "64de01641951138700b44b78_Bitget-1-2.jpeg",
  "64de016490d3da8a29779e65_Save & Invest - 4-2.jpeg",
  "64ddf4bc53f7418145c54414_Kairon - 1.jpg",
  "64ddf4bc89aeb93f1651f9b2_Mantra - 1.jpg",
  "64ddf4bc9a064f7034c1c2ab_DL - 1.jpg",
  "64ddf4bcb71a4e6f4396844d_Mantra - 2.jpg",
  "64ddf4bce7a3a91e4da982ab_Mantra - 3.jpg",
  "64ddf4be12def5051b902d01_Niftypays - 2.jpg",
  "64ddf4be1951138700a64499_Morningstar - 1.jpg",
  "64ddf4be459a01ddf7cdc040_Morningstar - 2.jpg",
  "64ddf4be8c75728dbc28ce86_Mantra - 5.jpg",
  "64ddf4bf45b1336a14496621_Soma.jpg",
  "688216a05de42d3adfe4bf47_aether1-awwwards-main.webp",
  "64ddf4bf7e247bf012d69bde_TOS - 3.jpg",
  "64ddf4bfab742eb1f32ca74a_Totem - 1.jpg",
  "64ddf4c07db8d486d213c60e_VitalXP - 2.jpg",
  "64ddf4c08dfeff7554b9d81e_Youmeme.jpg",
  "6734a0e12af1829d3c649f35_bella-cs-hero-img.webp",
  "68386aa95754018c2361b63b_Save & invest - 5.webp",
];

// 5 columns × 4 rows = 20 slots
// Columns tightly spaced so the perspective fan-out fills the screen
const COL_FRAC = [0.22, 0.35, 0.50, 0.65, 0.78];
const ROW_FRAC = [0.18, 0.36, 0.56, 0.76];

export default function ElevatingBrands() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const orb = orbRef.current;
    const heading = headingRef.current;
    if (!section || !container || !orb || !heading) return;

    const items = container.querySelectorAll<HTMLElement>(".hg-item");
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Pin each image at its final 2D position — only z will animate.
    // With perspectiveOrigin at bottom-center, objects at large negative z
    // project near the vanishing point (bottom-center, tiny).
    // As z increases they grow and spread to their CSS x,y positions.
    items.forEach((item, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5) % 4;
      gsap.set(item, {
        x: COL_FRAC[col] * vw + gsap.utils.random(-vw * 0.022, vw * 0.022),
        y: ROW_FRAC[row] * vh + gsap.utils.random(-vh * 0.030, vh * 0.030),
        xPercent: -50,
        yPercent: -50,
        autoAlpha: 1,
      });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=380%",
        pin: true,
        scrub: 1.3,
      },
    });

    items.forEach((item) => {
      // Far-back images (z very negative) → tiny and near vanishing point at bottom
      // Close images (z positive)          → large and at their actual x,y position
      const zStart = gsap.utils.random(-6000, -3000);
      const zEnd   = gsap.utils.random(1100, 1550);
      // Slight stagger so images cascade in rather than all appearing at once
      const t0 = gsap.utils.random(0, 0.50);

      tl.fromTo(
        item,
        {
          z: zStart,
          rotationX: gsap.utils.random(-14, 14),
          rotationY: gsap.utils.random(-10, 10),
        },
        {
          z: zEnd,
          rotationX: 0,
          rotationY: 0,
          duration: 1,
          ease: "none",
        },
        t0
      );
    });

    tl.fromTo(
      heading,
      { autoAlpha: 0, x: -70 },
      { autoAlpha: 1, x: 0, duration: 0.45, ease: "power2.out" },
      0.08
    );
    tl.to(orb, { scale: 1.25, yPercent: -18, autoAlpha: 0.7 }, 0);

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: "#000", height: "100vh" }}
    >
      {/* BACKGROUND ORB */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div
          ref={orbRef}
          style={{
            width: "60vw",
            height: "60vw",
            background:
              "radial-gradient(circle, rgba(247,215,148,1) 0%, rgba(255,107,107,0.8) 30%, rgba(72,52,212,0.5) 60%, transparent 100%)",
            filter: "blur(100px)",
            borderRadius: "100%",
            opacity: 0.8,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          {[2, 4, 6].map((i) => (
            <div
              key={i}
              className="absolute border border-white/10 rounded-full"
              style={{ width: `${i * 15}vw`, height: `${i * 15}vw` }}
            />
          ))}
        </div>
      </div>

      {/* HEADING */}
      <div
        ref={headingRef}
        className="absolute left-[8vw] top-[50%] -translate-y-[50%] z-50 pointer-events-none"
        style={{ opacity: 0 }}
      >
        <h2
          style={{
            fontSize: "clamp(3.5rem, 9vw, 11rem)",
            fontWeight: 950,
            lineHeight: 0.82,
            letterSpacing: "-0.05em",
            color: "#fff",
            textTransform: "uppercase",
            margin: 0,
            textShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          FIND A<br />
          RAWDOSE<br />
          NEAR YOU.
        </h2>
      </div>

      {/* 3-D IMAGE TUNNEL
          perspectiveOrigin "50% 100%" = vanishing point at bottom-center.
          Items far back (z << 0) appear tiny near that point;
          as z grows they zoom out to their actual x,y positions. */}
      <div
        ref={containerRef}
        className="absolute inset-0 z-10 overflow-visible"
        style={{
          perspective: "1800px",
          perspectiveOrigin: "50% 100%",
          transformStyle: "preserve-3d",
        }}
      >
        {IMAGES.map((img, i) => (
          <div
            key={i}
            className="hg-item absolute"
            style={{
              width: i % 2 === 0 ? "400px" : "540px",
              aspectRatio: i % 4 === 0 ? "16/9" : "3/2",
              transformStyle: "preserve-3d",
              willChange: "transform, opacity",
              left: 0,
              top: 0,
            }}
          >
            <img
              src={`${CDN}/${img}`}
              alt=""
              className="w-full h-full object-cover rounded-lg shadow-2xl"
              style={{ display: "block" }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
