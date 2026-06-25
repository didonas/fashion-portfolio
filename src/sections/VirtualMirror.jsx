import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Sparkles, User } from 'lucide-react';

const outfits = [
  { id: 1, name: 'Royal Bridal', color: '#800020', emoji: '👗', accent: '#c6a84b', desc: 'Crimson silk lehenga' },
  { id: 2, name: 'Festival Silk', color: '#f59e0b', emoji: '✨', accent: '#fde68a', desc: 'Diwali special saree' },
  { id: 3, name: 'Velvet Gown', color: '#4c1d95', emoji: '💜', accent: '#a78bfa', desc: 'Royal velvet drape' },
  { id: 4, name: 'Classic Saree', color: '#065f46', emoji: '🌿', accent: '#6ee7b7', desc: 'Heritage Kanjivaram' },
];

export default function VirtualMirror() {
  const [selected, setSelected] = useState(outfits[0]);
  const mirrorRef = useRef(null);

  // Mouse-tracked mirror tilt
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { damping: 25, stiffness: 150 });
  const springY = useSpring(rotY, { damping: 25, stiffness: 150 });

  const handleMirrorMove = useCallback((e) => {
    if (!mirrorRef.current) return;
    const rect = mirrorRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    rotX.set(-cy * 8);
    rotY.set(cx * 8);
  }, [rotX, rotY]);

  const handleMirrorLeave = useCallback(() => {
    rotX.set(0); rotY.set(0);
  }, [rotX, rotY]);

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050302 0%, #0A0806 100%)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.3), transparent)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-600/60 mb-3">Digital Atelier</p>
          <h2 className="section-title gold-text mb-4">Virtual Fashion Mirror</h2>
          <p className="text-sm font-body text-cream/40 max-w-md mx-auto tracking-wide">
            Experience our collections digitally — move your cursor over the mirror
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* 3D Mirror */}
          <motion.div
            className="relative mx-auto"
            style={{ maxWidth: 360, transformStyle: 'preserve-3d', perspective: 1000 }}
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Mirror glow aura */}
            <motion.div
              className="absolute -inset-6 rounded-full pointer-events-none"
              animate={{
                background: `radial-gradient(ellipse at center, ${selected.color}25 0%, transparent 70%)`,
                boxShadow: `0 0 80px ${selected.color}30`,
              }}
              transition={{ duration: 0.8 }}
              style={{ filter: 'blur(12px)' }}
            />

            {/* Mirror frame */}
            <motion.div
              ref={mirrorRef}
              style={{
                rotateX: springX,
                rotateY: springY,
                transformStyle: 'preserve-3d',
                transformPerspective: 800,
              }}
              onMouseMove={handleMirrorMove}
              onMouseLeave={handleMirrorLeave}
            >
              <div
                className="relative overflow-hidden"
                style={{
                  borderRadius: '50% 50% 42% 42% / 28% 28% 38% 38%',
                  aspectRatio: '3/4',
                  border: '3px solid rgba(198,168,75,0.4)',
                  boxShadow: `0 0 60px rgba(198,168,75,0.12), 0 0 120px ${selected.color}18, inset 0 0 40px rgba(0,0,0,0.3)`,
                }}
              >
                {/* Mirror background */}
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    background: `radial-gradient(ellipse at 50% 25%, ${selected.color}40 0%, ${selected.color}18 35%, rgba(10,8,6,0.96) 100%)`
                  }}
                  transition={{ duration: 0.8 }}
                />

                {/* Mirror reflection stripe */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(125deg, rgba(255,255,255,0.07) 0%, transparent 40%, rgba(255,255,255,0.03) 100%)',
                  }}
                />

                {/* Outfit silhouette */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selected.id}
                      className="text-center"
                      initial={{ opacity: 0, y: 25, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
                    >
                      {/* Head */}
                      <div
                        className="w-12 h-12 rounded-full mx-auto mb-1"
                        style={{
                          background: 'radial-gradient(circle at 40% 35%, rgba(230,185,140,0.85), rgba(190,140,100,0.6))',
                          border: '1px solid rgba(198,168,75,0.15)',
                        }}
                      />
                      {/* Bodice */}
                      <div
                        className="w-20 h-28 mx-auto rounded-t-2xl relative"
                        style={{
                          background: `linear-gradient(180deg, ${selected.accent}55 0%, ${selected.color}99 100%)`,
                          boxShadow: `0 0 30px ${selected.color}55`,
                        }}
                      >
                        {/* Zari detail lines */}
                        {[35, 55, 70].map(pct => (
                          <div
                            key={pct}
                            className="absolute left-1/2 -translate-x-1/2"
                            style={{
                              top: `${pct}%`,
                              width: '55%',
                              height: '1px',
                              background: `${selected.accent}70`,
                            }}
                          />
                        ))}
                      </div>
                      {/* Skirt/lehenga flare */}
                      <div
                        className="w-44 h-24 mx-auto"
                        style={{
                          background: `linear-gradient(180deg, ${selected.color}aa 0%, ${selected.color}55 100%)`,
                          clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)',
                          boxShadow: `0 10px 30px ${selected.color}33`,
                        }}
                      />

                      {/* Outfit name */}
                      <motion.p
                        className="font-display text-base tracking-widest mt-3"
                        style={{ color: selected.accent }}
                        key={selected.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        {selected.name}
                      </motion.p>
                      <p className="text-[10px] font-body tracking-wider mt-0.5" style={{ color: `${selected.accent}80` }}>
                        {selected.desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Mirror sparkles */}
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-xs pointer-events-none"
                    style={{
                      left: `${8 + i * 9}%`,
                      top: `${8 + (i % 5) * 18}%`,
                      color: selected.accent,
                      fontSize: 10,
                    }}
                    animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0], rotate: [0, 180, 360] }}
                    transition={{ duration: 2.5, delay: i * 0.25, repeat: Infinity }}
                  >
                    ✦
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Mirror stand */}
            <div className="flex justify-center mt-3">
              <div className="w-4 h-10 mx-auto" style={{ background: 'linear-gradient(180deg, rgba(198,168,75,0.4), rgba(198,168,75,0.1))' }} />
            </div>
            <div className="flex justify-center">
              <div className="w-20 h-3 rounded-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.3), transparent)' }} />
            </div>

            {/* AI badge */}
            <motion.div
              className="absolute top-3 right-3 px-3 py-1.5 text-[9px] font-body tracking-widest uppercase flex items-center gap-1.5"
              style={{
                background: 'rgba(10,8,6,0.88)',
                border: '1px solid rgba(198,168,75,0.3)',
                color: '#c6a84b',
                backdropFilter: 'blur(8px)',
              }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles size={9} />
              AI Mirror Soon
            </motion.div>
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-[10px] font-body tracking-[0.4em] uppercase text-gold-600/60 mb-3">Select Style</p>
            <h3 className="font-display text-3xl tracking-widest gold-text mb-4">Try Virtually</h3>
            <p className="text-sm font-body text-cream/40 leading-relaxed mb-8 tracking-wide">
              Move your cursor over the mirror to see it respond in 3D. Our AI-powered virtual try-on launches soon.
            </p>

            {/* Outfit grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {outfits.map((outfit) => (
                <motion.button
                  key={outfit.id}
                  onClick={() => setSelected(outfit)}
                  className="p-4 text-left relative overflow-hidden"
                  style={{
                    background: selected.id === outfit.id ? `${outfit.color}18` : 'rgba(255,255,255,0.02)',
                    border: selected.id === outfit.id ? `1px solid ${outfit.color}60` : '1px solid rgba(198,168,75,0.1)',
                    boxShadow: selected.id === outfit.id ? `0 0 25px ${outfit.color}20` : 'none',
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {selected.id === outfit.id && (
                    <motion.div
                      className="absolute inset-0"
                      layoutId="outfitActive"
                      style={{ background: `${outfit.color}08` }}
                      transition={{ type: 'spring', duration: 0.4 }}
                    />
                  )}
                  <span className="text-2xl mb-2 block relative z-10">{outfit.emoji}</span>
                  <span
                    className="text-xs font-body tracking-widest uppercase relative z-10 block"
                    style={{ color: selected.id === outfit.id ? outfit.accent : 'rgba(245,240,232,0.38)' }}
                  >
                    {outfit.name}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <motion.button
                className="w-full py-3.5 flex items-center justify-center gap-3 text-xs font-body tracking-widest uppercase"
                style={{ background: 'linear-gradient(135deg, #c6a84b, #f5e07b)', color: '#0A0806' }}
                whileHover={{ boxShadow: '0 10px 40px rgba(198,168,75,0.4)', y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <User size={14} />
                Start Virtual Preview
              </motion.button>
              <motion.button
                className="w-full py-3 flex items-center justify-center gap-2 text-xs font-body tracking-widest uppercase"
                style={{ border: '1px solid rgba(198,168,75,0.2)', color: 'rgba(198,168,75,0.55)' }}
                whileHover={{ borderColor: 'rgba(198,168,75,0.5)', color: '#c6a84b' }}
              >
                <Sparkles size={13} />
                Notify Me When AI Mirror Launches
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
