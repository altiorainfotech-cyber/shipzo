"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface GridItem {
  type: "img" | "text";
  src?: string;
  label?: string;
  parallax: number; // px offset at scroll=0, converges to 0
}

const ITEMS: GridItem[] = [
  // row 1
  { type: "img",  src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80", parallax: -200 },
  { type: "text", label: "Whey\nIsolate",  parallax: 0 },
  { type: "img",  src: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=80", parallax: 160 },
  { type: "img",  src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80", parallax: -110 },
  { type: "img",  src: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800&q=80", parallax: 180 },
  // row 2
  { type: "img",  src: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=800&q=80", parallax: 120 },
  { type: "img",  src: "https://images.unsplash.com/photo-1544033527-b192dacd1574?w=800&q=80", parallax: -170 },
  { type: "text", label: "Plant\nBased",   parallax: 0 },
  { type: "img",  src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80", parallax: 140 },
  { type: "img",  src: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=800&q=80", parallax: -90 },
  // row 3
  { type: "img",  src: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?w=800&q=80", parallax: -150 },
  { type: "img",  src: "https://images.unsplash.com/photo-1567013127542-490d757e6349?w=800&q=80", parallax: 195 },
  { type: "img",  src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80", parallax: -80 },
  { type: "text", label: "100%\nPure",     parallax: 0 },
  { type: "img",  src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80", parallax: 160 },
  // row 4
  { type: "img",  src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80", parallax: 105 },
  { type: "img",  src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80", parallax: -180 },
  { type: "img",  src: "https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?w=800&q=80", parallax: 145 },
  { type: "img",  src: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80", parallax: -125 },
  { type: "text", label: "Raw\nQuality",   parallax: 0 },
];

function GridCell({
  item,
  scrollYProgress,
}: {
  item: GridItem;
  scrollYProgress: MotionValue<number>;
}) {
  const y = useTransform(scrollYProgress, [0, 0.75], [item.parallax, 0]);
  const imgScale = useTransform(scrollYProgress, [0, 0.75], [1.25, 1.0]);

  if (item.type === "text") {
    return (
      <div
        className="flex items-center justify-center aspect-[14/9]"
      >
        <motion.p
          style={{ y }}
          className="text-white/60 text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em] text-center leading-loose pointer-events-none select-none"
        >
          {item.label?.split("\n").map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </motion.p>
      </div>
    );
  }

  return (
    <div className="aspect-[14/9] overflow-hidden">
      <motion.div style={{ y }} className="w-full h-full">
        <motion.img
          src={item.src}
          alt=""
          loading="lazy"
          draggable={false}
          style={{ scale: imgScale }}
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}

export default function ImageGridScroll() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Grid wrapper animates from perspective-tilted + small → flat + large
  const rotateX  = useTransform(scrollYProgress, [0, 0.75], [22, 0]);
  const scale    = useTransform(scrollYProgress, [0, 0.75], [0.44, 1.22]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.08], [0.3, 1]);

  // Headline fades in at start, stays, then fades out as grid fills viewport
  const headingOpacity = useTransform(scrollYProgress, [0, 0.08, 0.6, 0.72], [0, 1, 1, 0]);
  const headingY       = useTransform(scrollYProgress, [0, 0.08], [24, 0]);

  return (
    <section ref={ref} className="relative h-[400vh] bg-[#080808]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080808]">

        {/* Sticky headline */}
        <motion.div
          className="absolute top-0 left-0 right-0 z-20 px-8 md:px-16 pt-16 pointer-events-none"
          style={{ opacity: headingOpacity, y: headingY }}
        >
          <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-3">
            04 — Our Quality
          </p>
          <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-black uppercase leading-[0.93] tracking-tight text-white">
            FUELLING EVERY<br />REP YOU TAKE.
          </h2>
        </motion.div>

        {/* Perspective wrapper */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ perspective: "4000px" }}
        >
          <motion.div
            style={{
              rotateX,
              scale,
              opacity: gridOpacity,
              transformStyle: "preserve-3d",
            }}
            className="w-full px-3 md:px-5"
          >
            <div
              className="grid gap-1.5"
              style={{ gridTemplateColumns: "repeat(5, 1fr)" }}
            >
              {ITEMS.map((item, i) => (
                <GridCell key={i} item={item} scrollYProgress={scrollYProgress} />
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
