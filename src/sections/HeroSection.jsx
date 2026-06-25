import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { gsap } from 'gsap';

const heroImages = [
  'https://images.unsplash.com/photo-1583391265-9e66e3b23e8a?auto=format&fit=crop&w=1920&h=1080&q=85',
  'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=1920&h=1080&q=85',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&h=1080&q=85',
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const ref = useRef(null);
  const titleRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const bgX = useSpring(mouseX, { damping: 40, stiffness: 80 });
  const bgY = useSpring(mouseY, { damping: 40, stiffness: 80 });
  const textX = useSpring(useMotionValue(0), { damping: 50, stiffness: 100 });
  const textY = useSpring(useMotionValue(0), { damping: 50, stiffness: 100 });

  const handleMouseMove = useCallback((e) => {
    const cx = (e.clientX / window.innerWidth - 0.5);
    const cy = (e.clientY / window.innerHeight - 0.5);
    mouseX.set(cx * 20);
    mouseY.set(cy * 10);
    textX.set(cx * -8);
    textY.set(cy * -5);
  }, [mouseX, mouseY, textX, textY]);

  // Slide rotation
  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(s => (s + 1) % heroImages.length), 5500);
    return () => clearInterval(timer);
  }, []);

  // GSAP title reveal
  useEffect(() => {
    if (!titleRef.current) return;
    const chars = titleRef.current.querySelectorAll('.char');
    gsap.fromTo(chars,
      { y: 80, opacity: 0, rotationX: -40 },
      {
        y: 0, opacity: 1, rotationX: 0,
        duration: 1.2, stagger: 0.06,
        ease: 'power4.out', delay: 0.2,
      }
    );
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] overflow-hidden"
      aria-label="Hero"
      onMouseMove={handleMouseMove}
    >
      {/* Parallax background layers */}
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        {heroImages.map((src, i) => (
          <motion.div
            key={src}
            className="absolute inset-0"
            animate={{ opacity: i === currentSlide ? 1 : 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          >
            <motion.img
              src={src}
              alt={`Fashion slide ${i + 1}`}
              className="w-full h-full object-cover"
              style={{ x: bgX, y: bgY }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(10,8,6,0.25) 0%, rgba(10,8,6,0.15) 35%, rgba(10,8,6,0.65) 80%, rgba(10,8,6,0.96) 100%)',
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Floating gold dust */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${60 + Math.random() * 40}%`,
              background: `rgba(198,168,75,${Math.random() * 0.5 + 0.1})`,
              filter: 'blur(0.5px)',
            }}
            animate={{
              y: [0, -(60 + Math.random() * 100)],
              x: [(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 40],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              delay: Math.random() * 6,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4"
        style={{ opacity }}
      >
        <motion.div style={{ x: textX, y: textY }}>
          {/* Eyebrow */}
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            <motion.div
              className="h-px w-12"
              style={{ background: 'rgba(198,168,75,0.5)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
            <span className="font-body text-[10px] tracking-[0.5em] uppercase" style={{ color: 'rgba(198,168,75,0.7)' }}>
              Est. 2024 · Luxury Boutique
            </span>
            <motion.div
              className="h-px w-12"
              style={{ background: 'rgba(198,168,75,0.5)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
          </motion.div>

          {/* Main title — GSAP char animation */}
          <div ref={titleRef} className="overflow-hidden mb-2" style={{ perspective: '600px' }}>
            <div className="flex justify-center flex-wrap gap-x-2">
              {'ZARI'.split('').map((ch, i) => (
                <span
                  key={i}
                  className="char inline-block font-display font-bold"
                  style={{
                    fontSize: 'clamp(4rem, 12vw, 9rem)',
                    lineHeight: 1,
                    letterSpacing: '0.1em',
                    background: 'linear-gradient(135deg, #c6a84b 0%, #f5e07b 40%, #c6a84b 60%, #8b6914 100%)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'goldShimmer 5s linear infinite',
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>
            <div className="text-center mt-1">
              <span
                className="inline-block font-sans italic font-light tracking-[0.3em] char"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                  color: 'rgba(245,240,232,0.88)',
                }}
              >
                Elara
              </span>
            </div>
          </div>

          {/* Divider + tagline */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-8 mt-3"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.6))' }} />
            <span className="font-serif text-base md:text-lg italic text-cream/60 tracking-wide">
              Where Tradition Meets Timeless Fashion
            </span>
            <div className="h-px w-16" style={{ background: 'linear-gradient(270deg, transparent, rgba(198,168,75,0.6))' }} />
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <HeroButton to="/collections" primary>
              Explore Collections
            </HeroButton>
            <HeroButton to="/about">
              Our Story
            </HeroButton>
          </motion.div>
        </motion.div>

        {/* Slide dots */}
        <div className="absolute bottom-24 flex gap-2">
          {heroImages.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setCurrentSlide(i)}
              animate={{
                width: i === currentSlide ? 28 : 8,
                background: i === currentSlide ? '#c6a84b' : 'rgba(198,168,75,0.25)',
              }}
              transition={{ duration: 0.4 }}
              style={{ height: 2, border: 'none', borderRadius: 1 }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <motion.div
            className="w-px h-10 origin-top"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(198,168,75,0.5))' }}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <ChevronDown size={14} style={{ color: 'rgba(198,168,75,0.4)' }} />
        </motion.div>
      </motion.div>

      {/* Vertical label */}
      <motion.div
        className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
        style={{ writingMode: 'vertical-rl', color: 'rgba(198,168,75,0.28)' }}
      >
        <span className="text-[9px] font-body tracking-[0.45em] uppercase">
          Traditional · Festival · Boutique
        </span>
      </motion.div>
    </section>
  );
}

function HeroButton({ to, children, primary }) {
  return (
    <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
      <Link
        to={to}
        className="relative inline-block overflow-hidden px-9 py-3.5 text-xs font-body tracking-widest uppercase group"
        style={{
          background: primary
            ? 'linear-gradient(135deg, #c6a84b 0%, #f5e07b 50%, #8b6914 100%)'
            : 'transparent',
          border: primary ? '1px solid transparent' : '1px solid rgba(198,168,75,0.5)',
          color: primary ? '#0A0806' : '#c6a84b',
          transition: 'box-shadow 0.4s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = primary
            ? '0 12px 40px rgba(198,168,75,0.5)'
            : '0 0 30px rgba(198,168,75,0.25)';
        }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
      >
        {/* Ripple shimmer */}
        <span
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%)',
            transform: 'translateX(-100%)',
            transition: 'transform 0.6s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(150%)'; }}
        />
        {children}
      </Link>
    </motion.div>
  );
}
