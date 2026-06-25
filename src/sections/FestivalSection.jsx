import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

const festivals = [
  {
    id: 'diwali', name: 'Diwali', subtitle: 'Festival of Lights',
    tagline: 'Illuminate your celebrations',
    description: 'Opulent silks and rich embroideries that capture the golden glow of Diwali diyas.',
    color: '#f59e0b', glow: 'rgba(245,158,11,0.35)', emoji: '🪔',
    path: '/collections/festival',
    img: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&h=560&q=80',
    particles: ['#f59e0b', '#fcd34d', '#f97316', '#fbbf24'],
  },
  {
    id: 'wedding', name: 'Wedding Season', subtitle: 'Shaadi Couture',
    tagline: 'Dress for forever',
    description: 'Heirloom-quality bridal and groom wear crafted for the most important day of your life.',
    color: '#c6a84b', glow: 'rgba(198,168,75,0.35)', emoji: '💍',
    path: '/collections/wedding',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&h=560&q=80',
    particles: ['#c6a84b', '#f5e07b', '#e0c56a', '#d4a843'],
  },
  {
    id: 'navratri', name: 'Navratri', subtitle: '9 Nights of Joy',
    tagline: 'Dance in colour',
    description: 'Vibrant chaniya cholis and bandhani prints made for the rhythms of Garba and Dandiya.',
    color: '#e74c3c', glow: 'rgba(231,76,60,0.35)', emoji: '🌺',
    path: '/collections/festival',
    img: 'https://images.unsplash.com/photo-1583391265-9e66e3b23e8a?auto=format&fit=crop&w=900&h=560&q=80',
    particles: ['#e74c3c', '#f97316', '#facc15', '#4ade80'],
  },
];

export default function FestivalSection() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const fest = festivals[active];

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: '#050302' }}
    >
      {/* Animated ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ background: `radial-gradient(ellipse at 50% 70%, ${fest.glow} 0%, transparent 65%)` }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />

      {/* Physics-like floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => {
          const color = fest.particles[i % fest.particles.length];
          return (
            <motion.div
              key={`${active}-${i}`}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 7 + 3,
                height: Math.random() * 7 + 3,
                left: `${Math.random() * 100}%`,
                background: color,
                filter: 'blur(0.5px)',
                boxShadow: `0 0 8px ${color}`,
              }}
              initial={{ y: '110%', opacity: 0, scale: 0 }}
              animate={{
                y: [`${90 + Math.random() * 10}%`, `${-20 - Math.random() * 30}%`],
                opacity: [0, 0.9, 0.7, 0],
                x: [`${(Math.random() - 0.5) * 20}%`, `${(Math.random() - 0.5) * 60}%`],
                scale: [0, 1, 0.8, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                delay: Math.random() * 3,
                repeat: Infinity,
                ease: [0.23, 1, 0.32, 1],
              }}
            />
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="text-[10px] font-body tracking-[0.5em] uppercase mb-3" style={{ color: 'rgba(198,168,75,0.6)' }}>
            ✦ Special Occasions ✦
          </p>
          <h2 className="section-title gold-text mb-3">Festival Mode</h2>
          <p className="text-sm font-body text-cream/40 max-w-md mx-auto tracking-wide">
            Seasonal collections crafted for India's greatest celebrations
          </p>
        </motion.div>

        {/* Festival tab buttons */}
        <div className="flex justify-center gap-3 mb-14 flex-wrap">
          {festivals.map((f, i) => (
            <motion.button
              key={f.id}
              onClick={() => setActive(i)}
              className="relative flex items-center gap-2 px-7 py-3 text-xs font-body tracking-widest uppercase overflow-hidden"
              style={{
                border: active === i ? `1px solid ${f.color}80` : '1px solid rgba(198,168,75,0.12)',
                background: active === i ? `${f.color}18` : 'transparent',
                color: active === i ? f.color : 'rgba(245,240,232,0.4)',
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              animate={{
                boxShadow: active === i ? `0 0 25px ${f.glow}, 0 0 50px ${f.glow}` : 'none',
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Active fill sweep */}
              {active === i && (
                <motion.span
                  className="absolute inset-0"
                  style={{ background: `${f.color}08` }}
                  layoutId="tabFill"
                  transition={{ type: 'spring', duration: 0.5 }}
                />
              )}
              <span className="text-lg relative z-10">{f.emoji}</span>
              <span className="relative z-10">{f.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Main content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid lg:grid-cols-2 gap-14 items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Image with parallax */}
            <div className="relative overflow-hidden" style={{ borderRadius: 2, aspectRatio: '16/9' }}>
              <motion.img
                src={fest.img}
                alt={fest.name}
                className="w-full h-full object-cover"
                style={{ y: bgY }}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1 }}
              />

              {/* Cinematic overlay */}
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(135deg, transparent 30%, ${fest.color}44 100%)` }}
              />

              {/* Big emoji with float animation */}
              <motion.div
                className="absolute top-5 right-5 text-6xl"
                animate={{
                  y: [0, -10, 0],
                  rotate: [-3, 3, -3],
                  scale: [1, 1.08, 1],
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ filter: `drop-shadow(0 0 20px ${fest.color})` }}
              >
                {fest.emoji}
              </motion.div>

              {/* Glow border */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  border: `1px solid ${fest.color}35`,
                  boxShadow: `inset 0 0 50px ${fest.glow}`,
                }}
              />

              {/* Corner ornaments */}
              {[
                { top: 8, left: 8 }, { top: 8, right: 8 },
                { bottom: 8, left: 8 }, { bottom: 8, right: 8 },
              ].map((pos, i) => (
                <div
                  key={i}
                  className="absolute w-5 h-5 pointer-events-none"
                  style={{
                    ...pos,
                    borderTop: i < 2 ? `1px solid ${fest.color}60` : 'none',
                    borderBottom: i >= 2 ? `1px solid ${fest.color}60` : 'none',
                    borderLeft: i % 2 === 0 ? `1px solid ${fest.color}60` : 'none',
                    borderRight: i % 2 === 1 ? `1px solid ${fest.color}60` : 'none',
                  }}
                />
              ))}
            </div>

            {/* Text content */}
            <div>
              <motion.p
                className="text-xs font-body tracking-[0.4em] uppercase mb-2"
                style={{ color: fest.color }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                {fest.subtitle}
              </motion.p>

              <motion.h3
                className="font-display text-4xl md:text-5xl font-bold tracking-wider mb-3"
                style={{ color: fest.color, textShadow: `0 0 40px ${fest.glow}` }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
              >
                {fest.name}
              </motion.h3>

              <motion.p
                className="font-serif text-xl italic mb-5"
                style={{ color: 'rgba(245,240,232,0.7)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                "{fest.tagline}"
              </motion.p>

              <motion.p
                className="text-sm font-body text-cream/48 leading-relaxed mb-8 tracking-wide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
              >
                {fest.description}
              </motion.p>

              {/* Feature badges */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {['Handcrafted', 'Heritage Fabrics', 'Artisan Made', 'Limited Edition'].map((f, i) => (
                  <motion.div
                    key={f}
                    className="flex items-center gap-2 px-3 py-2"
                    style={{ border: `1px solid ${fest.color}25`, background: `${fest.color}08` }}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: fest.color }} />
                    <span className="text-xs font-body tracking-wider text-cream/55">{f}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
              >
                <Link
                  to={fest.path}
                  className="inline-flex items-center gap-3 px-8 py-4 text-xs font-body tracking-widest uppercase transition-all duration-400 group"
                  style={{
                    background: `linear-gradient(135deg, ${fest.color}25, ${fest.color}10)`,
                    border: `1px solid ${fest.color}55`,
                    color: fest.color,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 30px ${fest.glow}`; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
                >
                  Shop {fest.name} Collection
                  <motion.span
                    className="group-hover:translate-x-1 transition-transform"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
