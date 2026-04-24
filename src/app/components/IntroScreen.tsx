"use client";

import { useEffect, useState } from "react";

export default function IntroScreen() {
  const [phase, setPhase] = useState<"exit" | "gone" | "">("");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("exit"), 4000);
    const t2 = setTimeout(() => setPhase("gone"), 5200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#080808",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: phase === "exit" ? 0 : 1,
        transition: phase === "exit" ? "opacity 1s ease" : "none",
        pointerEvents: phase === "exit" ? "none" : "all",
      }}
    >
      {/* logo sits here, always rendered */}
      <div style={{ position: "relative", width: "clamp(100px, 14vw, 160px)" }}>
        <img
          src="/SIPZO-logonew logo-.png"
          alt="SIPZO"
          style={{ width: "100%", height: "auto", display: "block" }}
        />

        {/* cover div — same bg color, skewed, slides right to reveal logo underneath */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#080808",
            transform: "skewX(-12deg) scaleX(1.2)",
            transformOrigin: "left center",
            animation: "coverSlide 2.2s linear 0.3s forwards",
          }}
        />
      </div>
    </div>
  );
}
