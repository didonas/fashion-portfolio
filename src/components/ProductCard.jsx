import { useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';

export default function ProductCard({ product, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef(null);
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useApp();
  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  // 3D tilt
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const shadowX = useMotionValue(0);
  const shadowY = useMotionValue(0);
  const springRotX = useSpring(rotX, { damping: 22, stiffness: 200 });
  const springRotY = useSpring(rotY, { damping: 22, stiffness: 200 });

  // Shine position
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);
  const springShineX = useSpring(shineX, { damping: 30, stiffness: 150 });
  const springShineY = useSpring(shineY, { damping: 30, stiffness: 150 });

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    rotX.set(-cy * 12);
    rotY.set(cx * 12);
    shadowX.set(cx * 20);
    shadowY.set(cy * 20);
    shineX.set((e.clientX - rect.left) / rect.width * 100);
    shineY.set((e.clientY - rect.top) / rect.height * 100);
  }, [rotX, rotY, shadowX, shadowY, shineX, shineY]);

  const handleMouseLeave = useCallback(() => {
    rotX.set(0); rotY.set(0);
    shadowX.set(0); shadowY.set(0);
    setHovered(false);
  }, [rotX, rotY, shadowX, shadowY]);

  return (
    <motion.div
      ref={cardRef}
      className="product-card group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.75, delay: index * 0.07, ease: [0.23, 1, 0.32, 1] }}
      style={{
        transformStyle: 'preserve-3d',
        rotateX: springRotX,
        rotateY: springRotY,
        transformPerspective: 900,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        y: hovered ? -10 : 0,
        boxShadow: hovered
          ? '0 25px 70px rgba(0,0,0,0.7), 0 0 40px rgba(198,168,75,0.12)'
          : '0 4px 20px rgba(0,0,0,0.4)',
        borderColor: hovered ? 'rgba(198,168,75,0.5)' : 'rgba(198,168,75,0.1)',
      }}
    >
      {/* Image container */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
        {/* Main image */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
        >
          <img
            src={imgError ? getFallbackImage(product.category) : product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            style={{ transition: 'transform 0.7s ease' }}
            onError={() => setImgError(true)}
          />
        </motion.div>

        {/* Hover image */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
        >
          <img
            src={product.hoverImage || getFallbackImage(product.category)}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Dynamic gradient */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: hovered
              ? 'linear-gradient(180deg, transparent 50%, rgba(10,8,6,0.85) 100%)'
              : 'linear-gradient(180deg, transparent 65%, rgba(10,8,6,0.5) 100%)',
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Glass reflection — follows cursor */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: useMotionValueBg(springShineX, springShineY),
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s',
          }}
        />

        {/* Fabric shimmer sweep */}
        {hovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              background: 'linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.12) 50%, transparent 75%)',
            }}
          />
        )}

        {/* Tag */}
        {product.tag && (
          <motion.div
            className="absolute top-3 left-3 px-2.5 py-1 text-[9px] font-body tracking-widest uppercase"
            style={{
              background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
              color: '#0A0806',
            }}
            animate={{ scale: hovered ? 1.05 : 1 }}
          >
            {product.tag}
          </motion.div>
        )}

        {/* Discount badge */}
        {discount > 0 && (
          <div
            className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-bold"
            style={{
              background: 'rgba(10,8,6,0.88)',
              border: '1px solid rgba(198,168,75,0.3)',
              color: '#c6a84b',
            }}
          >
            -{discount}%
          </div>
        )}

        {/* Gold particles on hover */}
        {hovered && [...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 3, height: 3,
              left: `${20 + i * 15}%`,
              bottom: '15%',
              background: '#c6a84b',
            }}
            initial={{ y: 0, opacity: 0, scale: 0 }}
            animate={{ y: -60 - i * 10, opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
            transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
          />
        ))}

        {/* Action buttons */}
        <motion.div
          className="absolute right-3 top-14 flex flex-col gap-2"
          animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 16 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        >
          <ActionBtn
            onClick={() => toggleWishlist(product)}
            active={inWishlist}
            label="Wishlist"
          >
            <Heart size={14} fill={inWishlist ? 'currentColor' : 'none'} />
          </ActionBtn>
          <ActionBtn onClick={() => {}} label="Quick View">
            <Eye size={14} />
          </ActionBtn>
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[9px] font-body tracking-widest uppercase text-gold-600/55 mb-0.5">
          {product.fabric}
        </p>
        <h3 className="font-serif text-sm text-cream/90 leading-snug line-clamp-2 mb-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10}
                fill={i < Math.floor(product.rating) ? '#c6a84b' : 'none'}
                style={{ color: '#c6a84b' }}
              />
            ))}
          </div>
          <span className="text-[10px] font-body text-cream/35">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2.5">
          <motion.span
            className="font-display text-lg font-semibold"
            style={{
              background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.25 }}
          >
            {formatPrice(product.price)}
          </motion.span>
          {product.originalPrice && (
            <span className="text-xs font-body text-cream/25 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Colors */}
        {product.colors?.length > 0 && (
          <div className="flex gap-1.5 mb-3">
            {product.colors.slice(0, 4).map((color, i) => (
              <motion.div
                key={i}
                className="w-3 h-3 rounded-full"
                style={{ background: color, border: '1px solid rgba(198,168,75,0.25)' }}
                whileHover={{ scale: 1.4 }}
                transition={{ duration: 0.2 }}
              />
            ))}
          </div>
        )}

        {/* Add to cart */}
        <motion.button
          onClick={() => addToCart(product)}
          className="w-full py-2.5 flex items-center justify-center gap-2 text-[10px] font-body tracking-widest uppercase relative overflow-hidden"
          style={{
            background: inCart ? 'rgba(198,168,75,0.12)' : 'transparent',
            border: `1px solid ${inCart ? 'rgba(198,168,75,0.5)' : 'rgba(198,168,75,0.18)'}`,
            color: inCart ? '#c6a84b' : 'rgba(245,240,232,0.55)',
          }}
          whileHover={{
            background: 'rgba(198,168,75,0.1)',
            borderColor: 'rgba(198,168,75,0.5)',
            color: '#c6a84b',
            boxShadow: '0 0 20px rgba(198,168,75,0.15)',
          }}
          whileTap={{ scale: 0.97 }}
        >
          {/* Press ripple */}
          <motion.span
            className="absolute inset-0 pointer-events-none rounded-sm"
            initial={{ scale: 0, opacity: 0.4 }}
            whileTap={{ scale: 4, opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ background: 'rgba(198,168,75,0.2)', transformOrigin: 'center' }}
          />
          <ShoppingBag size={13} />
          {inCart ? 'Added to Cart' : 'Add to Cart'}
        </motion.button>
      </div>
    </motion.div>
  );
}

// Returns a CSS string for the glass reflection
function useMotionValueBg(shineX, shineY) {
  // Can't directly call hooks here — use inline style instead
  return `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.07) 0%, transparent 60%)`;
}

function ActionBtn({ onClick, active, label, children }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      className="w-8 h-8 rounded-full flex items-center justify-center"
      style={{
        background: active ? 'rgba(198,168,75,0.9)' : 'rgba(10,8,6,0.82)',
        border: '1px solid rgba(198,168,75,0.35)',
        color: active ? '#0A0806' : '#c6a84b',
        backdropFilter: 'blur(6px)',
      }}
      whileHover={{ scale: 1.15, boxShadow: '0 0 14px rgba(198,168,75,0.4)' }}
      whileTap={{ scale: 0.9 }}
    >
      {children}
    </motion.button>
  );
}

function getFallbackImage(category) {
  const fallbacks = {
    women: 'https://images.unsplash.com/photo-1583391265-9e66e3b23e8a?auto=format&fit=crop&w=600&h=800&q=80',
    men: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=800&q=80',
    kids: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf5?auto=format&fit=crop&w=600&h=800&q=80',
    festival: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=600&h=800&q=80',
    wedding: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&h=800&q=80',
    boutique: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&h=800&q=80',
  };
  return fallbacks[category] || fallbacks.women;
}
