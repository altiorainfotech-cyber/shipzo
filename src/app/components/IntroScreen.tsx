"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "#060606",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Animated Background Orbs (itsoffbrand style) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                x: [-20, 20, -20],
                y: [-30, 30, -30],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              style={{
                position: "absolute",
                top: "20%",
                left: "30%",
                width: "40vw",
                height: "40vw",
                background: "radial-gradient(circle, rgba(247, 147, 30, 0.15) 0%, transparent 70%)",
                filter: "blur(80px)",
              }}
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                x: [30, -30, 30],
                y: [20, -20, 20],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              style={{
                position: "absolute",
                bottom: "10%",
                right: "20%",
                width: "50vw",
                height: "50vw",
                background: "radial-gradient(circle, rgba(255, 77, 117, 0.1) 0%, transparent 70%)",
                filter: "blur(100px)",
              }}
            />
          </div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ position: "relative", zIndex: 10 }}
          >
            <div style={{ width: "clamp(120px, 15vw, 180px)", textAlign: "center" }}>
              <motion.img
                initial={{ filter: "brightness(0)" }}
                animate={{ filter: "brightness(1)" }}
                transition={{ duration: 2, delay: 0.5 }}
                src="/SIPZO-logonew logo-.png"
                alt="SIPZO"
                style={{ width: "100%", height: "auto", display: "inline-block" }}
              />
              
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1], delay: 0.8 }}
                style={{
                  position: "absolute",
                  inset: -10,
                  backgroundColor: "#060606",
                  transformOrigin: "right center",
                }}
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              style={{
                marginTop: "20px",
                fontSize: "10px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.3)",
                textAlign: "center",
              }}
            >
              Elevating Standards
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
