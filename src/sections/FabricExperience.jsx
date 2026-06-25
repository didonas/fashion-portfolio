import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { fabrics } from '../data/products';

const fabricVisuals = {
  silk: {
    bg: 'linear-gradient(135deg, #f5e07b 0%, #c6a84b 25%, #f5e07b 50%, #8b6914 75%, #f5e07b 100%)',
    shimmer: true,
    waveColor: 'rgba(255,248,200,0.5)',
    desc: 'Pure · Lustrous · Breathable',
  },
  velvet: {
    bg: 'linear-gradient(135deg, #2d0a4e 0%, #5b1d8a 30%, #7c3aed 55%, #4a1579 75%, #2d0a4e 100%)',
    shimmer: false,
    waveColor: 'rgba(167,139,250,0.4)',
    desc: 'Opulent · Soft · Deep',
  },
  cotton: {
    bg: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 30%, #f59e0b 55%, #fde68a 75%, #fef3c7 100%)',
    shimmer: false,
    waveColor: 'rgba(253,230,138,0.5)',
    desc: 'Natural · Cool · Timeless',
  },
  embroidery: {
    bg: 'linear-gradient(135deg, #78350f 0%, #b45309 25%, #d97706 50%, #c6a84b 75%, #78350f 100%)',
    shimmer: true,
    waveColor: 'rgba(217,119,6,0.5)',
    desc: 'Ancient · Gold · Handcrafted',
  },
};

export default function FabricExperience() {
  const [activeFabric, setActiveFabric] = useState(null);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 0.3], [40, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0806 0%, #0d0a05 100%)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header — scroll-driven */}
        <motion.div
          className="text-center mb-16"
          style={{ y: titleY, opacity: titleOpacity }}
        >
          <p className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-600/60 mb-3">Touch & Feel</p>
          <h2 className="section-title gold-text mb-4">Fabric Experience</h2>
          <p className="text-sm font-body text-cream/40 max-w-md mx-auto tracking-wide">
            Hover to experience each fabric's unique texture, origin, and story
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fabrics.map((fabric, i) => {
            const visual = fabricVisuals[fabric.id];
            const isActive = activeFabric === fabric.id;

            return (
              <motion.div
                key={fabric.id}
                className="relative cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
                onMouseEnter={() => setActiveFabric(fabric.id)}
                onMouseLeave={() => setActiveFabric(null)}
              >
                <motion.div
                  className="relative overflow-hidden"
                  animate={{
                    y: isActive ? -12 : 0,
                    boxShadow: isActive
                      ? '0 24px 70px rgba(0,0,0,0.85), 0 0 50px rgba(198,168,75,0.18)'
                      : '0 4px 20px rgba(0,0,0,0.4)',
                    borderColor: isActive ? 'rgba(198,168,75,0.55)' : 'rgba(198,168,75,0.1)',
                  }}
                  transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                  style={{ border: '1px solid rgba(198,168,75,0.1)' }}
                >
                  {/* Fabric swatch */}
                  <div className="relative overflow-hidden" style={{ height: 190 }}>
                    {/* Base gradient — animates slowly */}
                    <motion.div
                      className="absolute inset-0"
                      style={{ background: visual.bg, backgroundSize: '300% 300%' }}
                      animate={isActive
                        ? { backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }
                        : { backgroundPosition: '0% 0%' }
                      }
                      transition={isActive ? { duration: 4, repeat: Infinity, ease: 'linear' } : {}}
                    />

                    {/* Woven texture grid */}
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 4px)',
                      }}
                    />

                    {/* Shimmer sweep — only for silk/embroidery */}
                    <AnimatePresence>
                      {isActive && visual.shimmer && (
                        <motion.div
                          className="absolute inset-0 pointer-events-none"
                          initial={{ x: '-100%' }}
                          animate={{ x: '200%' }}
                          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.5 }}
                          style={{
                            background: `linear-gradient(105deg, transparent 25%, ${visual.waveColor} 50%, transparent 75%)`,
                          }}
                        />
                      )}
                    </AnimatePresence>

                    {/* Velvet depth effect */}
                    {isActive && fabric.id === 'velvet' && (
                      <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{
                          background: 'radial-gradient(ellipse at 50% 30%, rgba(167,139,250,0.3) 0%, transparent 70%)',
                        }}
                      />
                    )}

                    {/* Fabric name */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span
                        className="font-display text-xl font-bold tracking-wider"
                        style={{
                          color: fabric.id === 'cotton' ? '#78350f' : 'rgba(255,255,255,0.92)',
                          textShadow: '0 2px 12px rgba(0,0,0,0.5)',
                        }}
                        animate={{ scale: isActive ? 1.12 : 1, letterSpacing: isActive ? '0.15em' : '0.05em' }}
                        transition={{ duration: 0.4 }}
                      >
                        {fabric.name}
                      </motion.span>
                    </div>

                    {/* Origin tag on hover */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 p-3"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.75) 0%, transparent 100%)' }}
                        >
                          <p className="text-[10px] font-body tracking-widest uppercase text-cream/70">
                            📍 {fabric.origin}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Info panel */}
                  <div className="p-5" style={{ background: 'rgba(10,8,6,0.97)' }}>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-serif text-sm text-cream/90">{fabric.name}</h3>
                      <motion.div
                        className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
                        style={{ background: 'linear-gradient(135deg, #c6a84b, #f5e07b)' }}
                        animate={{ scale: isActive ? [1, 1.8, 1] : 1, opacity: isActive ? [1, 0.5, 1] : 0.6 }}
                        transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
                      />
                    </div>

                    <p className="text-[10px] font-body tracking-widest uppercase text-gold-600/55 mb-2">
                      {visual.desc}
                    </p>

                    <p className="text-xs font-body text-cream/38 leading-relaxed mb-3">
                      {fabric.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-body tracking-widest text-cream/28 uppercase">
                        {fabric.care}
                      </span>
                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            className="text-[9px] font-body tracking-widest uppercase px-2 py-1"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            style={{
                              background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
                              color: '#0A0806',
                            }}
                          >
                            Feel it ✦
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
