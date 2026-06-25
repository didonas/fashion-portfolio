import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GoldParticle = ({ seed }) => {
  const startX = (seed * 37) % 100;
  const size = 2 + (seed % 4);
  const dur = 4 + (seed % 6);
  const delay = (seed * 0.3) % 4;
  return (
    <motion.div
      style={{
        position: "absolute", bottom: 0, left: startX + "%",
        width: size, height: size, borderRadius: "50%",
        background: "radial-gradient(circle, #ffd700, #b8860b)",
        pointerEvents: "none",
      }}
      animate={{ y: [0, -(300 + (seed % 200))], x: [0, ((seed % 3) - 1) * 40], opacity: [0, 0.8, 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: "easeOut" }}
    />
  );
};

const DoorPanel = ({ side, isDoorOpen, isHovered, onHover, onLeave, onClick }) => {
  const isLeft = side === "left";
  return (
    <motion.div
      onClick={onClick}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      animate={{ rotateY: isDoorOpen ? (isLeft ? -88 : 88) : 0 }}
      transition={{ duration: 2.5, ease: [0.65, 0, 0.35, 1] }}
      style={{
        position: "absolute", top: 0, bottom: 0,
        left: isLeft ? 0 : "50%",
        width: "50%",
        transformOrigin: isLeft ? "left center" : "right center",
        transformStyle: "preserve-3d",
        cursor: "pointer",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute", inset: 0,
          background: isLeft
            ? "linear-gradient(100deg, #1e0c03 0%, #5c2d0e 40%, #8b4513 70%, #3d1f0a 100%)"
            : "linear-gradient(260deg, #1e0c03 0%, #5c2d0e 40%, #8b4513 70%, #3d1f0a 100%)",
          boxShadow: isLeft
            ? "inset -6px 0 20px rgba(0,0,0,0.7)"
            : "inset 6px 0 20px rgba(0,0,0,0.7)",
        }}
      >
        {[...Array(10)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", left: 0, right: 0,
            top: 5 + i * 10 + "%", height: 1,
            background: "rgba(212,175,55,0.07)",
          }} />
        ))}
        {[
          { top: "6%", height: "22%" },
          { top: "32%", height: "32%" },
          { top: "68%", height: "24%" },
        ].map((p, i) => (
          <div key={i} style={{
            position: "absolute", left: "10%", right: "10%",
            top: p.top, height: p.height,
            border: "1.5px solid rgba(212,175,55,0.45)",
            borderRadius: 3,
            boxShadow: "inset 0 2px 8px rgba(0,0,0,0.5), 0 0 0 1px rgba(212,175,55,0.1)",
            background: "linear-gradient(135deg,rgba(0,0,0,0.25),rgba(139,69,19,0.08))",
          }}>
            {[{top:-3,left:-3},{top:-3,right:-3},{bottom:-3,left:-3},{bottom:-3,right:-3}].map((c,j)=>(
              <div key={j} style={{
                position:"absolute",...c,
                width:7,height:7,borderRadius:"50%",
                background:"#d4af37",boxShadow:"0 0 5px rgba(212,175,55,0.9)",
              }}/>
            ))}
          </div>
        ))}
        <div style={{
          position:"absolute",top:0,bottom:0,
          [isLeft?"right":"left"]:"9%",
          width:2,
          background:"linear-gradient(180deg,transparent,#d4af37 25%,#ffd700 50%,#d4af37 75%,transparent)",
          opacity:0.55,
        }}/>
        <motion.div style={{
          position:"absolute",inset:0,
          background:`radial-gradient(ellipse at ${isLeft?"75%":"25%"} 50%,rgba(212,175,55,0.2),transparent 60%)`,
          pointerEvents:"none",
        }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        />
        <div style={{
          position:"absolute",top:"50%",
          [isLeft?"right":"left"]:"13%",
          transform:"translateY(-50%)",
        }}>
          <motion.div
            animate={{ boxShadow: isHovered ? "0 0 18px rgba(212,175,55,1)" : "0 0 6px rgba(212,175,55,0.5)" }}
            transition={{ duration: 0.3 }}
            style={{
              width:13,height:46,borderRadius:7,
              background:"linear-gradient(180deg,#b8860b,#ffd700,#d4af37,#b8860b)",
              display:"flex",alignItems:"center",justifyContent:"center",
            }}
          >
            <div style={{width:5,height:28,borderRadius:3,background:"rgba(0,0,0,0.35)"}}/>
          </motion.div>
          <div style={{
            width:8,height:8,borderRadius:"50%",marginTop:4,marginLeft:2.5,
            background:"#150800",border:"1.5px solid #d4af37",
            boxShadow:"0 0 5px rgba(212,175,55,0.7)",
          }}/>
        </div>
      </div>
    </motion.div>
  );
};

const LoadingScreen = ({ onComplete }) => {
  const [phase, setPhase] = useState("intro");
  const [isDoorOpen, setIsDoorOpen] = useState(false);
  const [hoveredSide, setHoveredSide] = useState(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [exitNow, setExitNow] = useState(false);
  const [progress, setProgress] = useState(0);
  const phaseRef = useRef("intro");
  const containerRef = useRef(null);
  const triggered = useRef(false);

  phaseRef.current = phase;

  useEffect(() => {
    const start = Date.now();
    const total = 4500;
    const tick = () => {
      const p = Math.min((Date.now() - start) / total, 1);
      setProgress(p);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, []);

  const triggerOpen = useCallback(() => {
    if (triggered.current) return;
    triggered.current = true;
    setPhase("opening");
    setIsDoorOpen(true);
    setTimeout(() => {
      setExitNow(true);
      setTimeout(() => { onComplete && onComplete(); }, 1400);
    }, 2800);
  }, [onComplete]);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("door"), 1500);
    const t2 = setTimeout(() => triggerOpen(), 4500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [triggerOpen]);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current || isDoorOpen) return;
    const rect = containerRef.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: -dy * 2.5, y: dx * 2.5 });
  }, [isDoorOpen]);

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "radial-gradient(ellipse at center, #0e0700 0%, #020100 100%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        overflow: "hidden",
      }}
      animate={{ opacity: exitNow ? 0 : 1 }}
      transition={{ duration: 1.3, delay: exitNow ? 0.3 : 0 }}
      exit={{ opacity: 0 }}
    >
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {Array.from({ length: 28 }, (_, i) => <GoldParticle key={i} seed={i} />)}
      </div>
      <motion.div
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        animate={{ opacity: isDoorOpen ? 2 : 0.6 }}
        transition={{ duration: 2 }}
      >
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 50% 35% at 50% 50%, rgba(212,175,55,0.1), transparent)",
        }} />
      </motion.div>
      <motion.div
        style={{ position: "absolute", top: "7%", textAlign: "center", zIndex: 10 }}
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <div style={{
          fontFamily: "'Cinzel', Georgia, serif",
          fontSize: "clamp(1.2rem,2.5vw,2rem)",
          letterSpacing: "0.5em", color: "#d4af37",
          textTransform: "uppercase",
          textShadow: "0 0 30px rgba(212,175,55,0.6)",
        }}>
          ZARI ELARA
        </div>
        <div style={{
          marginTop: 5, fontFamily: "Georgia,serif",
          fontSize: "clamp(0.5rem,1vw,0.65rem)",
          letterSpacing: "0.35em", color: "rgba(212,175,55,0.55)",
          textTransform: "uppercase",
        }}>
          ✦ Est. 2024 · Luxury Boutique ✦
        </div>
      </motion.div>
      <motion.div
        style={{ position: "relative", width: "min(360px,80vw)", height: "min(540px,75vh)", zIndex: 5 }}
        animate={{ rotateX: tilt.x, rotateY: tilt.y, scale: exitNow ? 2.8 : 1 }}
        transition={{
          rotateX: { duration: 0.5, ease: "easeOut" },
          rotateY: { duration: 0.5, ease: "easeOut" },
          scale: { duration: 1.4, ease: [0.4, 0, 0.2, 1] },
        }}
      >
        <div style={{ position: "absolute", inset: -14, border: "2px solid rgba(212,175,55,0.4)", borderRadius: 5, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: -24, left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 36, height: 1, background: "linear-gradient(90deg,transparent,#d4af37)" }} />
            <div style={{ width: 10, height: 10, background: "#d4af37", transform: "rotate(45deg)", boxShadow: "0 0 8px rgba(212,175,55,0.9)" }} />
            <div style={{ width: 36, height: 1, background: "linear-gradient(270deg,transparent,#d4af37)" }} />
          </div>
        </div>
        <div style={{ position: "relative", width: "100%", height: "100%", perspective: "1200px" }}>
          <motion.div
            style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center,rgba(255,200,80,0.4) 0%,rgba(212,175,55,0.15) 45%,transparent 75%)", zIndex: 0, pointerEvents: "none" }}
            animate={{ opacity: isDoorOpen ? 1 : 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          />
          <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 1, background: "linear-gradient(180deg,transparent,rgba(212,175,55,0.6) 20%,rgba(212,175,55,0.6) 80%,transparent)", transform: "translateX(-50%)", zIndex: 1, pointerEvents: "none", opacity: isDoorOpen ? 0 : 1 }} />
          <DoorPanel side="left" isDoorOpen={isDoorOpen} isHovered={hoveredSide === "left"} onHover={() => setHoveredSide("left")} onLeave={() => setHoveredSide(null)} onClick={triggerOpen} />
          <DoorPanel side="right" isDoorOpen={isDoorOpen} isHovered={hoveredSide === "right"} onHover={() => setHoveredSide("right")} onLeave={() => setHoveredSide(null)} onClick={triggerOpen} />
        </div>
      </motion.div>
      <AnimatePresence>
        {(phase === "door" || phase === "opening") && (
          <motion.div
            style={{ position: "absolute", bottom: "16%", textAlign: "center", zIndex: 10, pointerEvents: "none" }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ fontFamily: "Georgia,serif", fontSize: "clamp(0.6rem,1.2vw,0.78rem)", letterSpacing: "0.35em", color: "rgba(212,175,55,0.75)", textTransform: "uppercase" }}>
              {isDoorOpen ? "Welcome to the Atelier" : '"Where Tradition Meets Timeless Fashion"'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        style={{ position: "absolute", bottom: "8%", left: "50%", transform: "translateX(-50%)", width: "min(200px,45vw)", zIndex: 10 }}
        animate={{ opacity: phase === "opening" || exitNow ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ height: 1, background: "rgba(212,175,55,0.18)", borderRadius: 1, overflow: "hidden" }}>
          <motion.div style={{ height: "100%", background: "linear-gradient(90deg,#b8860b,#ffd700)", transformOrigin: "left", scaleX: progress }} />
        </div>
        <div style={{ marginTop: 5, textAlign: "center", fontSize: "0.6rem", letterSpacing: "0.25em", color: "rgba(212,175,55,0.45)", fontFamily: "monospace" }}>
          {Math.round(progress * 100)}%
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;