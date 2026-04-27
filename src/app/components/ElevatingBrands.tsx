"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CDN = "/hg-images";

const VIBRANT_20_IMAGES = [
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
  "68386aa95754018c2361b63b_Save & invest - 5.webp"
];

const FINAL_POOL = [...VIBRANT_20_IMAGES, ...VIBRANT_20_IMAGES, ...VIBRANT_20_IMAGES];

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

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=350%",
        pin: true,
        scrub: 1.15,
      },
    });

    items.forEach((item, i) => {
      const startTime = gsap.utils.random(0, 0.85); 
      
      tl.fromTo(item, 
        {
          autoAlpha: 0,
          scale: 0.05,
          z: () => gsap.utils.random(-12000, -5000),
          xPercent: gsap.utils.random(-250, 250),
          yPercent: gsap.utils.random(400, 800),
          rotationX: gsap.utils.random(-45, 45),
        },
        {
          autoAlpha: 1, // FORCE opaque arrival
          scale: gsap.utils.random(3.5, 6.5), 
          z: 14000,
          yPercent: -2200,
          xPercent: gsap.utils.random(-300, 300),
          rotationX: 0,
          duration: 1.5,
          ease: "none"
        },
        startTime
      );
    });

    tl.fromTo(heading, 
      { autoAlpha: 0, x: -100 },
      { autoAlpha: 1, x: 0, duration: 0.5, ease: "power2.out" },
      0.5
    );

    tl.to(orb, { scale: 1.8, autoAlpha: 0.25, yPercent: -40 }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: "#080808", height: "100vh" }}
    >
      {/* ── BACKGROUND SIDE ── */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-40">
        <div 
          ref={orbRef}
          style={{
            width: "80vw",
            height: "80vw",
            background: "radial-gradient(circle, #f7d794 0%, #ff6b6b 40%, #4834d4 75%, transparent 100%)",
            filter: "blur(180px)",
            borderRadius: "100%",
            // Removed mixBlendMode: "screen" to prevent images from looking washed out/transparent
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
            {[2, 4, 6, 8].map((i) => (
                <div key={i} className="absolute border border-white/30 rounded-full" style={{ width: `${i * 12}vw`, height: `${i * 12}vw` }} />
            ))}
        </div>
      </div>

      <div 
        ref={headingRef}
        className="absolute left-[6vw] top-[50%] -translate-y-[50%] z-50 pointer-events-none"
        style={{ opacity: 0 }}
      >
        <h2 style={{
          fontSize: "clamp(3rem, 8vw, 10rem)",
          fontWeight: 950,
          lineHeight: 0.85,
          letterSpacing: "-0.04em",
          color: "#fff",
          textTransform: "uppercase",
          margin: 0,
        }}>
          FIND A<br />
          RAWDOSE<br />
          NEAR YOU.
        </h2>
      </div>

      <div
        ref={containerRef}
        className="relative z-10 w-full h-full flex items-center justify-center overflow-visible"
        style={{ perspective: "1100px", perspectiveOrigin: "50% 120%", transformStyle: "preserve-3d" }}
      >
        {FINAL_POOL.map((img, i) => (
          <div
            key={i}
            className="hg-item absolute"
            style={{
               width: i % 2 === 0 ? "420px" : "580px",
               aspectRatio: i % 4 === 0 ? "16/9" : "14/10",
               transformStyle: "preserve-3d",
               willChange: "transform, opacity",
            }}
          >
            <img
              src={`${CDN}/${img}`}
              alt=""
              className="w-full h-full object-cover rounded-md shadow-[0_45px_100px_-20px_rgba(0,0,0,1)] border border-white/5"
              style={{ display: "block" }} // ensure image is fully opaque
            />
            {/* Removed the dark overlay div that might be reducing punch/transparency */}
          </div>
        ))}
      </div>
    </section>
  );
}
