import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { products, formatPrice } from '../data/products';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingBag, ChevronLeft, ChevronRight, Star, RotateCcw } from 'lucide-react';

// ── Cube face definitions ───────────────────────────────────────────────────
const FACES = [
  {
    id: 'men',
    label: "Men's",
    emoji: '👘',
    rotateY: 0,
    accent: '#c6a84b',
    glow: 'rgba(198,168,75,0.3)',
    bg: 'linear-gradient(160deg, #0d0a02 0%, #1a1000 50%, #0a0800 100%)',
    hero: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&h=500&q=80',
    heroTitle: "The Maharaja's Wardrobe",
    heroSub: 'Royal Sherwanis · Heritage Kurtas · Festival Sets',
    subcats: ['Full Sets', 'Kurta Pajama', 'Sherwani', 'Festival', 'Wedding'],
    category: 'men',
  },
  {
    id: 'women',
    label: "Women's",
    emoji: '👗',
    rotateY: -90,
    accent: '#e879a0',
    glow: 'rgba(232,121,160,0.25)',
    bg: 'linear-gradient(160deg, #0d0208 0%, #200a14 50%, #0d0208 100%)',
    hero: 'https://images.unsplash.com/photo-1583391265-9e66e3b23e8a?auto=format&fit=crop&w=900&h=500&q=80',
    heroTitle: 'The Rani Collection',
    heroSub: 'Sarees · Lehengas · Anarkalis · Boutique',
    subcats: ['Sarees', 'Lehengas', 'Anarkalis', 'Festival Wear', 'Boutique'],
    category: 'women',
  },
  {
    id: 'kids',
    label: "Kids'",
    emoji: '🌸',
    rotateY: -180,
    accent: '#60d9b0',
    glow: 'rgba(96,217,176,0.2)',
    bg: 'linear-gradient(160deg, #020d0a 0%, #061a14 50%, #020d0a 100%)',
    hero: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf5?auto=format&fit=crop&w=900&h=500&q=80',
    heroTitle: 'Little Royals',
    heroSub: 'Traditional · Festival · Family Matching Sets',
    subcats: ['Traditional', 'Festival Dresses', 'Ethnic Sets', 'Family Sets'],
    category: 'kids',
  },
  {
    id: 'festival',
    label: 'Festival',
    emoji: '✨',
    rotateY: 90,
    accent: '#f59e0b',
    glow: 'rgba(245,158,11,0.3)',
    bg: 'linear-gradient(160deg, #0d0800 0%, #1a0e00 50%, #0d0800 100%)',
    hero: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&h=500&q=80',
    heroTitle: 'Celebration Couture',
    heroSub: 'Diwali · Navratri · Wedding Season · Eid',
    subcats: ['Diwali', 'Navratri', 'Wedding Season', 'Eid'],
    category: 'festival',
  },
];

// face index → which faces are prev/next
const FACE_COUNT = 4;

// ── Particle burst during rotation ────────────────────────────────────────
function SpinParticles({ active }) {
  if (!active) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 20 }}>
      {Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * 360;
        const dist = 120 + Math.random() * 200;
        const size = 2 + Math.random() * 4;
        return (
          <motion.div
            key={i}
            style={{
              position: 'absolute', top: '50%', left: '50%',
              width: size, height: size, borderRadius: '50%',
              background: `rgba(198,168,75,${0.6 + Math.random() * 0.4})`,
              boxShadow: '0 0 6px rgba(198,168,75,0.8)',
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos((angle * Math.PI) / 180) * dist,
              y: Math.sin((angle * Math.PI) / 180) * dist,
              opacity: 0, scale: 0,
            }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: Math.random() * 0.1 }}
          />
        );
      })}
    </div>
  );
}

// ── Silk sweep overlay during rotation ────────────────────────────────────
function SilkSweep({ rotating }) {
  return (
    <AnimatePresence>
      {rotating && (
        <motion.div
          style={{
            position: 'fixed', inset: 0, zIndex: 9990, pointerEvents: 'none',
            background: 'linear-gradient(90deg, transparent 0%, rgba(198,168,75,0.06) 40%, rgba(198,168,75,0.12) 50%, rgba(198,168,75,0.06) 60%, transparent 100%)',
          }}
          initial={{ x: '-100%', skewX: '-5deg' }}
          animate={{ x: '200%' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
    </AnimatePresence>
  );
}


// ── Single product card (compact, showroom style) ─────────────────────────
function ShowroomCard({ product, index, accent }) {
  const [hov, setHov] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const inWish = isInWishlist(product.id);

  return (
    <motion.div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      style={{
        position: 'relative', flexShrink: 0, width: 200,
        border: `1px solid ${hov ? accent + '80' : 'rgba(198,168,75,0.12)'}`,
        background: 'rgba(10,8,6,0.85)',
        cursor: 'pointer',
        transition: 'border-color 0.3s',
        boxShadow: hov ? `0 16px 48px rgba(0,0,0,0.7), 0 0 30px ${accent}18` : '0 4px 20px rgba(0,0,0,0.5)',
        transform: hov ? 'translateY(-8px)' : 'translateY(0)',
        transitionProperty: 'transform, box-shadow',
        transitionDuration: '0.4s',
        transitionTimingFunction: 'cubic-bezier(0.23,1,0.32,1)',
      }}
    >
      {/* Hanger */}
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 8 }}>
        <svg width="48" height="22" viewBox="0 0 48 22" fill="none">
          <line x1="24" y1="3" x2="24" y2="0" stroke={accent} strokeWidth="1.5" />
          <path d="M24 6C24 6 15 8 5 16C2 19 1 22 1 22L47 22C47 22 46 19 43 16C33 8 24 6 24 6Z"
            stroke={accent} strokeWidth="1" strokeOpacity="0.5" fill={accent} fillOpacity="0.04" />
          <circle cx="24" cy="4" r="2.5" stroke={accent} strokeWidth="1" fill="none" strokeOpacity="0.7" />
        </svg>
      </div>

      {/* Image */}
      <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
        <motion.img
          src={hov ? (product.hoverImage || product.image) : product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          animate={{ scale: hov ? 1.08 : 1 }}
          transition={{ duration: 0.6 }}
          onError={e => { e.target.src = product.image; }}
        />
        {/* Shimmer */}
        {hov && (
          <motion.div
            style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(105deg,transparent 30%,rgba(255,255,255,0.1) 50%,transparent 70%)',
            }}
            initial={{ x: '-100%' }} animate={{ x: '200%' }}
            transition={{ duration: 0.7 }}
          />
        )}
        {/* Tag */}
        {product.tag && (
          <div style={{
            position: 'absolute', top: 8, left: 8,
            padding: '2px 8px', fontSize: 9, fontFamily: 'Raleway,sans-serif',
            letterSpacing: '0.15em', textTransform: 'uppercase',
            background: `linear-gradient(135deg,${accent},#f5e07b)`, color: '#0A0806',
          }}>
            {product.tag}
          </div>
        )}
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 55%,rgba(10,8,6,0.9) 100%)' }} />
      </div>

      {/* Info */}
      <div style={{ padding: '10px 12px 12px' }}>
        <div style={{ fontSize: 9, fontFamily: 'Raleway,sans-serif', letterSpacing: '0.15em', textTransform: 'uppercase', color: accent + 'aa', marginBottom: 3 }}>
          {product.fabric}
        </div>
        <div style={{ fontSize: 12, fontFamily: '"Playfair Display",serif', color: 'rgba(245,240,232,0.9)', lineHeight: 1.3, marginBottom: 6, height: 32, overflow: 'hidden' }}>
          {product.name}
        </div>
        {/* Rating */}
        <div style={{ display: 'flex', gap: 2, marginBottom: 6 }}>
          {[1,2,3,4,5].map(s => (
            <svg key={s} width="8" height="8" viewBox="0 0 10 10" fill={s <= Math.floor(product.rating) ? accent : 'none'} stroke={accent} strokeWidth="1">
              <polygon points="5,0.5 6.2,3.8 9.5,3.8 6.9,5.9 7.9,9.3 5,7.3 2.1,9.3 3.1,5.9 0.5,3.8 3.8,3.8" />
            </svg>
          ))}
          <span style={{ fontSize: 9, color: 'rgba(245,240,232,0.3)', fontFamily: 'Raleway,sans-serif', marginLeft: 4 }}>({product.reviews})</span>
        </div>
        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
          <span style={{ fontFamily: '"Cinzel",serif', fontSize: 15, background: `linear-gradient(135deg,${accent},#f5e07b)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {formatPrice(product.price)}
          </span>
          <span style={{ fontSize: 10, color: 'rgba(245,240,232,0.25)', textDecoration: 'line-through', fontFamily: 'Raleway,sans-serif' }}>
            {formatPrice(product.originalPrice)}
          </span>
        </div>
        {/* Buttons */}
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            onClick={() => addToCart(product)}
            style={{
              flex: 1, padding: '6px 0', fontSize: 9, fontFamily: 'Raleway,sans-serif',
              letterSpacing: '0.15em', textTransform: 'uppercase',
              background: `linear-gradient(135deg,${accent},#f5e07b)`, color: '#0A0806',
              border: 'none', cursor: 'pointer',
            }}
          >
            Add to Cart
          </button>
          <button
            onClick={() => toggleWishlist(product)}
            style={{
              width: 30, display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `1px solid ${inWish ? accent : 'rgba(198,168,75,0.2)'}`,
              background: inWish ? accent + '20' : 'transparent', cursor: 'pointer',
            }}
          >
            <Heart size={12} fill={inWish ? accent : 'none'} style={{ color: accent }} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}


// ── Horizontal product carousel ────────────────────────────────────────────
function ProductRail({ items, accent, title, subtitle }) {
  const railRef = useRef(null);
  const scroll = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 220, behavior: 'smooth' });
  };

  if (!items.length) return null;

  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, paddingLeft: 16, paddingRight: 16 }}>
        <div>
          <div style={{ fontSize: 9, fontFamily: 'Raleway,sans-serif', letterSpacing: '0.4em', textTransform: 'uppercase', color: accent + 'aa', marginBottom: 3 }}>
            {subtitle}
          </div>
          <div style={{ fontFamily: '"Cinzel",serif', fontSize: 18, letterSpacing: '0.15em', color: accent }}>
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[-1, 1].map(dir => (
            <button key={dir} onClick={() => scroll(dir)} style={{
              width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `1px solid ${accent}40`, background: 'transparent', cursor: 'pointer', color: accent,
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = accent + '20'; e.currentTarget.style.boxShadow = `0 0 12px ${accent}60`; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              {dir === -1 ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={railRef}
        style={{
          display: 'flex', gap: 16,
          paddingLeft: 16, paddingRight: 16, paddingBottom: 8,
          overflowX: 'auto', scrollbarWidth: 'none',
        }}
      >
        {items.map((p, i) => <ShowroomCard key={p.id} product={p} index={i} accent={accent} />)}
      </div>
    </div>
  );
}


// ── Subcategory filter pills ───────────────────────────────────────────────
function SubcatPills({ subcats, active, onChange, accent }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: '0 16px 16px' }}>
      {['All', ...subcats].map(s => (
        <button key={s} onClick={() => onChange(s)} style={{
          padding: '4px 14px', fontSize: 9, fontFamily: 'Raleway,sans-serif',
          letterSpacing: '0.18em', textTransform: 'uppercase',
          border: `1px solid ${active === s ? accent + '80' : 'rgba(198,168,75,0.12)'}`,
          background: active === s ? accent + '18' : 'transparent',
          color: active === s ? accent : 'rgba(245,240,232,0.4)', cursor: 'pointer',
          transition: 'all 0.2s',
        }}>
          {s}
        </button>
      ))}
    </div>
  );
}

// ── One full cube face ─────────────────────────────────────────────────────
function CubeFace({ face, faceIndex, cubeSize, isVisible }) {
  const [activeSub, setActiveSub] = useState('All');
  const faceProducts = products.filter(p => p.category === face.category);
  const filtered = activeSub === 'All' ? faceProducts : faceProducts.filter(p => p.subcategory === activeSub);
  const topPicks = faceProducts.slice(0, 5);
  const bestSellers = [...faceProducts].sort((a, b) => b.reviews - a.reviews).slice(0, 5);

  // Rotations for each face position
  const rotations = [
    'rotateY(0deg) translateZ(' + cubeSize / 2 + 'px)',    // front  → men
    'rotateY(-90deg) translateZ(' + cubeSize / 2 + 'px)',  // right  → women
    'rotateY(-180deg) translateZ(' + cubeSize / 2 + 'px)', // back   → kids
    'rotateY(90deg) translateZ(' + cubeSize / 2 + 'px)',   // left   → festival
  ];

  return (
    <div
      style={{
        position: 'absolute', width: cubeSize, height: '100%',
        transform: rotations[faceIndex],
        backfaceVisibility: 'hidden',
        background: face.bg,
        overflow: 'hidden',
        borderLeft: `1px solid ${face.accent}18`,
        borderRight: `1px solid ${face.accent}18`,
      }}
    >
      {/* Subtle ambient glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${face.glow} 0%, transparent 65%)`,
      }} />

      {/* Scrollable interior */}
      <div style={{ height: '100%', overflowY: 'auto', scrollbarWidth: 'none' }}>
        {/* Hero banner */}
        <div style={{ position: 'relative', height: 280, overflow: 'hidden', flexShrink: 0 }}>
          <motion.img
            src={face.hero}
            alt={face.label}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            animate={{ scale: isVisible ? 1 : 1.08 }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,8,6,0.25) 0%,rgba(10,8,6,0.7) 100%)' }} />
          {/* Light sweep on enter */}
          {isVisible && (
            <motion.div
              style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg,transparent 30%,rgba(255,255,255,0.08) 50%,transparent 70%)', pointerEvents: 'none' }}
              initial={{ x: '-100%' }} animate={{ x: '200%' }}
              transition={{ duration: 1.2, delay: 0.3 }}
            />
          )}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 24px' }}>
            <div style={{ fontSize: 9, fontFamily: 'Raleway,sans-serif', letterSpacing: '0.5em', textTransform: 'uppercase', color: face.accent + 'cc', marginBottom: 6 }}>
              {face.emoji} Zari Elara
            </div>
            <motion.h2
              style={{ fontFamily: '"Cinzel",serif', fontSize: 'clamp(20px,3vw,32px)', letterSpacing: '0.12em', color: face.accent, marginBottom: 6, lineHeight: 1.2 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              {face.heroTitle}
            </motion.h2>
            <motion.p
              style={{ fontFamily: '"Playfair Display",Georgia,serif', fontStyle: 'italic', fontSize: 13, color: 'rgba(245,240,232,0.65)', letterSpacing: '0.05em' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: isVisible ? 1 : 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {face.heroSub}
            </motion.p>
          </div>
          {/* Gold corner frames */}
          {[{top:8,left:8},{top:8,right:8},{bottom:8,left:8},{bottom:8,right:8}].map((pos,i) => (
            <div key={i} style={{ position: 'absolute', ...pos, width: 16, height: 16,
              borderTop: i < 2 ? `1px solid ${face.accent}60` : 'none',
              borderBottom: i >= 2 ? `1px solid ${face.accent}60` : 'none',
              borderLeft: i%2===0 ? `1px solid ${face.accent}60` : 'none',
              borderRight: i%2===1 ? `1px solid ${face.accent}60` : 'none',
              pointerEvents: 'none'
            }} />
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: `linear-gradient(90deg,transparent,${face.accent}40,transparent)`, margin: '0 16px' }} />

        {/* Subcat pills */}
        <div style={{ paddingTop: 16 }}>
          <SubcatPills subcats={face.subcats} active={activeSub} onChange={setActiveSub} accent={face.accent} />
        </div>

        {/* Top Picks */}
        <ProductRail items={topPicks} accent={face.accent} title="Top Picks" subtitle="Curated Selection" />

        {/* Best Sellers */}
        <ProductRail items={bestSellers} accent={face.accent} title="Best Sellers" subtitle="Most Loved" />

        {/* Filtered by subcat */}
        {activeSub !== 'All' && filtered.length > 0 && (
          <ProductRail items={filtered} accent={face.accent} title={activeSub} subtitle="Filtered Collection" />
        )}

        {/* Bottom pad */}
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}


// ── Navigation Arrow ──────────────────────────────────────────────────────
function CubeArrow({ dir, onClick, accent }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: 'absolute', top: '50%',
        [dir === 'left' ? 'left' : 'right']: 24,
        transform: 'translateY(-50%)',
        zIndex: 30,
        width: 52, height: 52, borderRadius: '50%',
        border: `1.5px solid ${hov ? accent : 'rgba(198,168,75,0.3)'}`,
        background: hov ? `${accent}18` : 'rgba(10,8,6,0.7)',
        boxShadow: hov ? `0 0 24px ${accent}60, 0 0 48px ${accent}20` : '0 4px 20px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(12px)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.3s cubic-bezier(0.23,1,0.32,1)',
      }}
      animate={{ x: hov ? (dir === 'left' ? -3 : 3) : 0, scale: hov ? 1.08 : 1 }}
      transition={{ duration: 0.25 }}
    >
      {dir === 'left'
        ? <ChevronLeft size={22} style={{ color: hov ? accent : 'rgba(198,168,75,0.6)' }} />
        : <ChevronRight size={22} style={{ color: hov ? accent : 'rgba(198,168,75,0.6)' }} />
      }
    </motion.button>
  );
}

// ── Face indicator dots ────────────────────────────────────────────────────
function FaceDots({ current, total, faces, onSelect }) {
  return (
    <div style={{
      position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)',
      display: 'flex', gap: 12, alignItems: 'center', zIndex: 30,
    }}>
      {faces.map((f, i) => (
        <button key={f.id} onClick={() => onSelect(i)} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
        }}>
          <motion.div
            style={{ borderRadius: 2 }}
            animate={{
              width: current === i ? 28 : 8,
              height: 2,
              background: current === i ? f.accent : 'rgba(198,168,75,0.25)',
              boxShadow: current === i ? `0 0 8px ${f.accent}` : 'none',
            }}
            transition={{ duration: 0.3 }}
          />
          {current === i && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: 8, fontFamily: 'Raleway,sans-serif', letterSpacing: '0.25em', textTransform: 'uppercase', color: f.accent + 'cc' }}
            >
              {f.label}
            </motion.span>
          )}
        </button>
      ))}
    </div>
  );
}


// ── Main CollectionsPage ───────────────────────────────────────────────────
export default function CollectionsPage() {
  const { category } = useParams();
  const navigate = useNavigate();

  // Map URL param to face index
  const paramToIndex = { men: 0, women: 1, kids: 2, festival: 3, wedding: 3, boutique: 1 };
  const getInitialIndex = () => {
    if (category && paramToIndex[category] !== undefined) return paramToIndex[category];
    return 0;
  };

  const [currentFace, setCurrentFace] = useState(getInitialIndex);
  const [targetFace, setTargetFace] = useState(getInitialIndex);
  const [rotating, setRotating] = useState(false);
  const [spinParticles, setSpinParticles] = useState(false);
  const [cubeY, setCubeY] = useState(0); // accumulated rotateY
  const [containerSize, setContainerSize] = useState({ w: 900, h: 680 });
  const containerRef = useRef(null);
  const rotLock = useRef(false);

  // Face angles: 0=men, 1=women, 2=kids, 3=festival
  // Cube rotateY to show face i: face 0→0, face 1→90, face 2→180, face 3→-90
  const faceAngles = [0, 90, 180, 270];

  // Responsive size
  useEffect(() => {
    const update = () => {
      const w = Math.min(window.innerWidth - 80, 980);
      const h = Math.min(window.innerHeight - 160, 720);
      setContainerSize({ w, h });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Sync URL → face
  useEffect(() => {
    const idx = getInitialIndex();
    if (idx !== currentFace) rotateTo(idx, 'direct');
  }, [category]);

  // Keyboard left/right
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') rotateTo((currentFace - 1 + FACE_COUNT) % FACE_COUNT, 'prev');
      if (e.key === 'ArrowRight') rotateTo((currentFace + 1) % FACE_COUNT, 'next');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentFace]);

  const rotateTo = useCallback((nextIndex, direction) => {
    if (rotLock.current || nextIndex === currentFace) return;
    rotLock.current = true;
    setRotating(true);
    setSpinParticles(true);

    // Calculate shortest rotation
    let delta;
    if (direction === 'next') delta = -90;
    else if (direction === 'prev') delta = 90;
    else {
      // Direct: shortest path
      const diff = nextIndex - currentFace;
      if (diff === 0) { rotLock.current = false; return; }
      // Go through shortest arc on a 4-face cube
      if (diff === 1 || diff === -3) delta = -90;
      else if (diff === -1 || diff === 3) delta = 90;
      else delta = -180; // opposite face
    }

    setCubeY(prev => prev + delta);
    setTargetFace(nextIndex);
    setCurrentFace(nextIndex);

    // Update URL
    navigate(`/collections/${FACES[nextIndex].id}`, { replace: true });

    setTimeout(() => {
      setRotating(false);
      setTimeout(() => setSpinParticles(false), 300);
      rotLock.current = false;
    }, 1100);
  }, [currentFace, navigate]);

  const goNext = () => rotateTo((currentFace + 1) % FACE_COUNT, 'next');
  const goPrev = () => rotateTo((currentFace - 1 + FACE_COUNT) % FACE_COUNT, 'prev');

  const activeFace = FACES[currentFace];
  const cubeSize = containerSize.w;

  return (
    <div style={{
      minHeight: '100vh', background: '#020100',
      display: 'flex', flexDirection: 'column',
      paddingTop: 80, overflow: 'hidden',
    }}>
      {/* Silk sweep overlay */}
      <SilkSweep rotating={rotating} />

      {/* Page header */}
      <div style={{ textAlign: 'center', padding: '28px 16px 20px', flexShrink: 0 }}>
        <motion.p
          style={{ fontSize: 9, fontFamily: 'Raleway,sans-serif', letterSpacing: '0.5em', textTransform: 'uppercase', color: 'rgba(198,168,75,0.55)', marginBottom: 8 }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          ✦ Zari Elara Atelier ✦
        </motion.p>
        <motion.h1
          style={{ fontFamily: '"Cinzel",serif', fontSize: 'clamp(24px,4vw,42px)', letterSpacing: '0.2em', background: 'linear-gradient(135deg,#c6a84b,#f5e07b,#8b6914)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 8 }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
        >
          The Collections
        </motion.h1>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <div style={{ height: 1, width: 48, background: 'linear-gradient(90deg,transparent,rgba(198,168,75,0.4))' }} />
          <AnimatePresence mode="wait">
            <motion.span
              key={activeFace.id}
              style={{ fontSize: 11, fontFamily: 'Raleway,sans-serif', letterSpacing: '0.35em', textTransform: 'uppercase', color: activeFace.accent }}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {activeFace.emoji} {activeFace.label} Collection
            </motion.span>
          </AnimatePresence>
          <div style={{ height: 1, width: 48, background: 'linear-gradient(270deg,transparent,rgba(198,168,75,0.4))' }} />
        </div>
      </div>

      {/* Keyboard hint */}
      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 9, fontFamily: 'Raleway,sans-serif', letterSpacing: '0.25em', color: 'rgba(198,168,75,0.3)', textTransform: 'uppercase' }}>
          ← → arrow keys · click arrows · tap face tabs
        </span>
      </div>

      {/* 3D Cube container */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: cubeSize,
          height: containerSize.h,
          margin: '0 auto',
          perspective: 1800,
          perspectiveOrigin: '50% 45%',
          flexShrink: 0,
        }}
      >
        {/* Ambient floor glow */}
        <div style={{
          position: 'absolute', bottom: -20, left: '10%', right: '10%', height: 40,
          background: `radial-gradient(ellipse at center,${activeFace.glow} 0%,transparent 70%)`,
          filter: 'blur(8px)', pointerEvents: 'none', zIndex: 1,
          transition: 'background 0.8s',
        }} />

        {/* The 3D cube wrapper */}
        <motion.div
          style={{
            position: 'absolute', inset: 0,
            transformStyle: 'preserve-3d',
            transformOrigin: 'center center',
          }}
          animate={{ rotateY: cubeY }}
          transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
        >
          {FACES.map((face, i) => (
            <CubeFace
              key={face.id}
              face={face}
              faceIndex={i}
              cubeSize={cubeSize}
              isVisible={currentFace === i}
            />
          ))}
        </motion.div>

        {/* Spin particles */}
        <SpinParticles active={spinParticles} />

        {/* Left / Right arrows */}
        <CubeArrow dir="left" onClick={goPrev} accent={activeFace.accent} />
        <CubeArrow dir="right" onClick={goNext} accent={activeFace.accent} />

        {/* Face indicator dots */}
        <FaceDots current={currentFace} total={FACE_COUNT} faces={FACES} onSelect={(i) => {
          const dir = i > currentFace ? 'next' : 'prev';
          rotateTo(i, dir);
        }} />
      </div>

      {/* Face tab strip — below cube */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: '28px 16px 24px', flexWrap: 'wrap', flexShrink: 0 }}>
        {FACES.map((face, i) => (
          <motion.button
            key={face.id}
            onClick={() => rotateTo(i, i > currentFace ? 'next' : 'prev')}
            style={{
              padding: '8px 24px', fontSize: 10, fontFamily: 'Raleway,sans-serif',
              letterSpacing: '0.25em', textTransform: 'uppercase',
              border: `1px solid ${currentFace === i ? face.accent + '80' : 'rgba(198,168,75,0.15)'}`,
              background: currentFace === i ? face.accent + '15' : 'transparent',
              color: currentFace === i ? face.accent : 'rgba(245,240,232,0.4)',
              cursor: 'pointer',
              boxShadow: currentFace === i ? `0 0 20px ${face.accent}25` : 'none',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            animate={{ boxShadow: currentFace === i ? `0 0 20px ${face.accent}30` : 'none' }}
            transition={{ duration: 0.3 }}
          >
            {face.emoji} {face.label}
          </motion.button>
        ))}
      </div>

      {/* Bottom divider */}
      <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(198,168,75,0.2),transparent)', margin: '0 40px' }} />
    </div>
  );
}
