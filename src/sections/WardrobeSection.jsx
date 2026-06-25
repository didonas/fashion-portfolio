import { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';

const wardrobeItems = [
  {
    id: 1, label: "Women's", sub: 'Sarees · Lehengas · Anarkalis',
    color: '#800020', path: '/collections/women',
    img: 'https://images.unsplash.com/photo-1583391265-9e66e3b23e8a?auto=format&fit=crop&w=400&h=600&q=80',
    accent: '#c6344b',
  },
  {
    id: 2, label: "Men's", sub: 'Sherwani · Kurta · Indo-Western',
    color: '#1a1a2e', path: '/collections/men',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=600&q=80',
    accent: '#4a6fa5',
  },
  {
    id: 3, label: 'Festival', sub: 'Diwali · Navratri · Eid',
    color: '#7b3800', path: '/collections/festival',
    img: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=400&h=600&q=80',
    accent: '#f59e0b',
  },
  {
    id: 4, label: "Kids'", sub: 'Traditional · Festive · Fun',
    color: '#1a3a5c', path: '/collections/kids',
    img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf5?auto=format&fit=crop&w=400&h=600&q=80',
    accent: '#60a5fa',
  },
  {
    id: 5, label: 'Wedding', sub: 'Bridal · Groom · Family',
    color: '#3d1a5e', path: '/collections/wedding',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&h=600&q=80',
    accent: '#c084fc',
  },
  {
    id: 6, label: 'Boutique', sub: 'Limited · Designer · Bespoke',
    color: '#0f1a0f', path: '/collections/boutique',
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&h=600&q=80',
    accent: '#34d399',
  },
];

export default function WardrobeSection() {
  const [hoveredId, setHoveredId] = useState(null);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Parallax horizontal drift on scroll
  const x = useTransform(scrollYProgress, [0, 1], ['3%', '-3%']);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      className="py-24 overflow-hidden relative"
      style={{ background: 'linear-gradient(180deg, #0A0806 0%, #0f0c08 100%)' }}
    >
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.4), transparent)' }} />

      <motion.div style={{ opacity: sectionOpacity }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-600/60 mb-3">The Atelier</p>
            <h2 className="section-title gold-text mb-4">The Collections</h2>
            <div className="flex items-center justify-center gap-4">
              <motion.div
                className="h-px w-16"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.4))' }}
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
              <span className="text-gold-500/60 text-sm">✦</span>
              <motion.div
                className="h-px w-16"
                style={{ background: 'linear-gradient(270deg, transparent, rgba(198,168,75,0.4))' }}
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </div>
            <p className="text-sm font-body text-cream/40 mt-4 max-w-md mx-auto tracking-wide">
              A curated showroom of India's finest heritage fashion — from heirlooms to festival wear
            </p>
          </motion.div>

          {/* Rail system */}
          <div className="relative mb-8">
            {/* Rail bar */}
            <div className="relative h-8 flex items-center mb-2">
              <div
                className="absolute left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.35), transparent)' }}
              />
              {/* Rail brackets */}
              {[0, 16.6, 33.3, 50, 66.6, 83.3].map((pct, i) => (
                <div
                  key={i}
                  className="absolute w-px h-3 top-1/2 -translate-y-1/2"
                  style={{ left: `${pct + 8}%`, background: 'rgba(198,168,75,0.4)' }}
                />
              ))}
            </div>

            {/* Cards row */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
              style={{ x }}
            >
              {wardrobeItems.map((item, i) => (
                <WardrobeCard
                  key={item.id}
                  item={item}
                  index={i}
                  hovered={hoveredId === item.id}
                  onHover={setHoveredId}
                />
              ))}
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Link
              to="/collections"
              className="inline-block luxury-btn-outline text-[10px] tracking-widest"
              style={{ padding: '12px 44px' }}
            >
              View All Collections
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function WardrobeCard({ item, index, hovered, onHover }) {
  // Magnetic tilt
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { damping: 20, stiffness: 200 });
  const springY = useSpring(rotateY, { damping: 20, stiffness: 200 });
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-cy * 14);
    rotateY.set(cx * 14);
  }, [rotateX, rotateY]);

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    onHover(null);
  }, [rotateX, rotateY, onHover]);

  return (
    <motion.div
      className="flex-shrink-0 relative"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Hanger SVG */}
      <div className="flex justify-center mb-1">
        <svg width="56" height="26" viewBox="0 0 56 26" fill="none">
          <line x1="28" y1="4" x2="28" y2="0" stroke="rgba(198,168,75,0.7)" strokeWidth="1.5" />
          <path d="M28 7 C28 7 18 9 7 18 C4 21 2 25 2 25 L54 25 C54 25 52 21 49 18 C38 9 28 7 28 7Z"
            stroke="rgba(198,168,75,0.5)" strokeWidth="1.2" fill="rgba(198,168,75,0.06)" />
          <circle cx="28" cy="4.5" r="2.5" stroke="rgba(198,168,75,0.7)" strokeWidth="1.2" fill="none" />
        </svg>
      </div>

      {/* 3D card */}
      <Link to={item.path}>
        <motion.div
          ref={cardRef}
          className="relative overflow-hidden"
          style={{
            transformStyle: 'preserve-3d',
            rotateX: springX,
            rotateY: springY,
            transformPerspective: 800,
            border: hovered ? '1px solid rgba(198,168,75,0.55)' : '1px solid rgba(198,168,75,0.1)',
          }}
          animate={{
            y: hovered ? -10 : 0,
            boxShadow: hovered
              ? `0 24px 60px rgba(0,0,0,0.85), 0 0 30px ${item.accent}22, 0 0 60px rgba(198,168,75,0.08)`
              : '0 8px 30px rgba(0,0,0,0.5)',
          }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          onMouseEnter={() => onHover(item.id)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Image */}
          <div className="relative overflow-hidden" style={{ aspectRatio: '2/3' }}>
            <motion.img
              src={item.img}
              alt={item.label}
              className="w-full h-full object-cover"
              animate={{ scale: hovered ? 1.1 : 1 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            />

            {/* Dynamic gradient overlay */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: hovered
                  ? `linear-gradient(180deg, transparent 20%, ${item.color}dd 100%)`
                  : 'linear-gradient(180deg, transparent 50%, rgba(10,8,6,0.85) 100%)',
              }}
              transition={{ duration: 0.4 }}
            />

            {/* Fabric shimmer sweep */}
            {hovered && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ x: '-100%', opacity: 0 }}
                animate={{ x: '200%', opacity: [0, 0.35, 0] }}
                transition={{ duration: 0.9 }}
                style={{
                  background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)',
                }}
              />
            )}

            {/* Gold accent particle spray */}
            {hovered && [...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full pointer-events-none"
                style={{
                  bottom: `${15 + i * 10}%`,
                  left: `${20 + i * 10}%`,
                  background: '#c6a84b',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.5, 0], opacity: [0, 1, 0], y: -30 }}
                transition={{ duration: 0.8, delay: i * 0.07 }}
              />
            ))}
          </div>

          {/* Info panel */}
          <div className="p-4" style={{ background: 'linear-gradient(180deg, rgba(20,14,4,0.97), rgba(10,8,6,0.99))' }}>
            <h3
              className="font-display text-sm tracking-widest mb-0.5"
              style={{
                background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}
            >
              {item.label}
            </h3>
            <p className="text-[10px] font-body text-cream/35 tracking-wider leading-tight">{item.sub}</p>
            <motion.div
              className="flex items-center gap-1 mt-2 text-[10px] font-body tracking-widest uppercase overflow-hidden"
              style={{ color: item.accent, height: 16 }}
              animate={{ opacity: hovered ? 1 : 0.5 }}
            >
              <span>Explore</span>
              <motion.span animate={{ x: hovered ? 3 : 0 }} transition={{ duration: 0.2 }}>→</motion.span>
            </motion.div>
          </div>

          {/* Glass reflection overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
              borderRadius: 'inherit',
            }}
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}
