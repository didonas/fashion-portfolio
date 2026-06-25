import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: '1985', title: 'The Foundation', icon: '🏛️',
    desc: 'A small workshop in Varanasi, India — master weavers crafting our first signature brocade patterns by hand.' },
  { year: '1998', title: 'Royal Recognition', icon: '🏆',
    desc: 'Our hand-embroidered bridal lehenga won the National Handloom Award, placing us at the top of luxury Indian fashion.' },
  { year: '2008', title: 'Boutique Expansion', icon: '🏪',
    desc: 'Opened our flagship boutique in Mumbai, bringing heritage craftsmanship to the modern urban fashion connoisseur.' },
  { year: '2016', title: 'Global Reach', icon: '🌍',
    desc: 'Dressed families across 40+ countries — from diaspora weddings in London to Diwali galas in New York.' },
  { year: '2024', title: 'Digital Atelier', icon: '✨',
    desc: 'Launching Zari Elara online — bringing our premium boutique experience to every screen, every home, every celebration.' },
];

export default function DesignerStory() {
  const ref = useRef(null);
  const lineRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const lineScaleY = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);

  // GSAP parallax on the quote section
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.story-quote-text',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
          scrollTrigger: {
            trigger: '.story-quote-text',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden"
      id="designer-story"
      style={{ background: 'linear-gradient(180deg, #0A0806 0%, #0f0a03 50%, #0A0806 100%)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.3), transparent)' }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-600/60 mb-3">Our Journey</p>
          <h2 className="section-title gold-text mb-4">The Designer Story</h2>
          <p className="text-sm font-body text-cream/40 max-w-lg mx-auto tracking-wide">
            Four decades of weaving dreams into fabric — a story of heritage, passion, and timeless elegance
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Scroll-driven vertical line */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block overflow-hidden"
            style={{ background: 'rgba(198,168,75,0.08)' }}
          >
            <motion.div
              className="w-full origin-top"
              style={{
                scaleY: lineScaleY,
                background: 'linear-gradient(180deg, #c6a84b 0%, #f5e07b 50%, #8b6914 100%)',
                height: '100%',
              }}
            />
          </div>

          {milestones.map((m, i) => (
            <TimelineCard key={m.year} milestone={m} index={i} />
          ))}
        </div>

        {/* Quote */}
        <motion.div
          className="text-center p-12 relative overflow-hidden mt-8 story-quote-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          style={{ background: 'rgba(198,168,75,0.02)', border: '1px solid rgba(198,168,75,0.1)' }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(198,168,75,0.04) 0%, transparent 70%)' }}
          />
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.4), transparent)' }} />

          <div className="font-serif text-6xl text-gold-600/15 leading-none mb-4 select-none">❝</div>

          <p className="font-serif text-xl md:text-2xl italic text-cream/70 max-w-2xl mx-auto leading-relaxed relative z-10">
            Every thread we weave carries the wisdom of generations.
            Every garment we craft tells a story of India's magnificent legacy.
          </p>

          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-12" style={{ background: 'rgba(198,168,75,0.3)' }} />
            <span className="text-xs font-body tracking-[0.3em] uppercase text-gold-600/50">Zari Elara</span>
            <div className="h-px w-12" style={{ background: 'rgba(198,168,75,0.3)' }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TimelineCard({ milestone: m, index: i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = i % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`relative flex items-start gap-6 mb-16 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Content card */}
      <motion.div
        className="flex-1 md:max-w-[calc(50%-48px)]"
        whileHover={{ x: isLeft ? -5 : 5 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="p-6 relative overflow-hidden group"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(198,168,75,0.1)' }}
        >
          {/* Top glow line */}
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.35), transparent)' }} />

          {/* Hover background glow */}
          <motion.div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: 'radial-gradient(ellipse at center, rgba(198,168,75,0.04) 0%, transparent 70%)' }}
          />

          <span className="text-3xl mb-3 block">{m.icon}</span>

          <motion.p
            className="font-display text-3xl font-bold mb-2"
            style={{
              background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}
            animate={inView ? { opacity: [0, 1], y: [10, 0] } : {}}
            transition={{ delay: 0.2 + i * 0.1 }}
          >
            {m.year}
          </motion.p>

          <h3 className="font-serif text-lg text-cream/90 mb-2">{m.title}</h3>
          <p className="text-sm font-body text-cream/44 leading-relaxed tracking-wide">{m.desc}</p>
        </div>
      </motion.div>

      {/* Center dot */}
      <div className="hidden md:flex flex-col items-center justify-start pt-6 flex-shrink-0" style={{ width: 96 }}>
        <motion.div
          className="w-4 h-4 rounded-full"
          style={{
            background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
            border: '3px solid #0A0806',
            outline: '1px solid rgba(198,168,75,0.4)',
          }}
          animate={inView ? {
            scale: [0, 1.4, 1],
            boxShadow: ['0 0 0 rgba(198,168,75,0)', '0 0 25px rgba(198,168,75,0.7)', '0 0 12px rgba(198,168,75,0.3)'],
          } : {}}
          transition={{ duration: 0.6, delay: i * 0.1 }}
        />
      </div>

      {/* Spacer */}
      <div className="hidden md:block flex-1" />
    </motion.div>
  );
}
