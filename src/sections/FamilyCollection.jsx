import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { familyCollections, formatPrice } from '../data/products';

const memberIcons = { Father: '👔', Mother: '👗', Son: '👘', Daughter: '🌸', Kids: '✨' };

export default function FamilyCollection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bg1Y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const bg2Y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0806 0%, #0d0906 50%, #0A0806 100%)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.3), transparent)' }} />

      {/* Background mandala ornament */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
        <svg width="500" height="500" viewBox="0 0 500 500" fill="none">
          <circle cx="250" cy="250" r="240" stroke="#c6a84b" strokeWidth="0.5"/>
          <circle cx="250" cy="250" r="180" stroke="#c6a84b" strokeWidth="0.5"/>
          <circle cx="250" cy="250" r="120" stroke="#c6a84b" strokeWidth="0.5"/>
          {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => (
            <line
              key={i}
              x1={250 + 120 * Math.cos(deg * Math.PI / 180)}
              y1={250 + 120 * Math.sin(deg * Math.PI / 180)}
              x2={250 + 240 * Math.cos(deg * Math.PI / 180)}
              y2={250 + 240 * Math.sin(deg * Math.PI / 180)}
              stroke="#c6a84b" strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-600/60 mb-3">Together We Celebrate</p>
          <h2 className="section-title gold-text mb-4">Family Collections</h2>
          <p className="text-sm font-body text-cream/40 max-w-md mx-auto tracking-wide">
            Coordinated outfits for the whole family — because every celebration is a family affair
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {familyCollections.map((collection, i) => (
            <motion.div
              key={collection.id}
              className="relative overflow-hidden cursor-pointer group"
              initial={{ opacity: 0, x: i === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              style={{ border: '1px solid rgba(198,168,75,0.1)' }}
              whileHover={{
                borderColor: 'rgba(198,168,75,0.4)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.7), 0 0 40px rgba(198,168,75,0.08)',
              }}
            >
              {/* Parallax image */}
              <div className="relative overflow-hidden" style={{ height: 290 }}>
                <motion.img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                  style={{ y: i === 0 ? bg1Y : bg2Y, scale: 1.15 }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(10,8,6,0.92) 100%)' }}
                />

                {/* Tag */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 text-[10px] font-body tracking-widest uppercase"
                  style={{ background: 'linear-gradient(135deg, #c6a84b, #f5e07b)', color: '#0A0806' }}
                >
                  {collection.tag}
                </div>

                {/* Gold corner frame */}
                {[
                  { bottom: 0, right: 0, borderBottom: '2px solid rgba(198,168,75,0.4)', borderRight: '2px solid rgba(198,168,75,0.4)' },
                ].map((style, j) => (
                  <div key={j} className="absolute w-10 h-10 pointer-events-none" style={style} />
                ))}
              </div>

              {/* Content */}
              <div className="p-6" style={{ background: 'rgba(10,8,6,0.98)' }}>
                <h3 className="font-display text-xl tracking-widest gold-text mb-2">{collection.name}</h3>
                <p className="text-sm font-body text-cream/45 mb-4 tracking-wide leading-relaxed">{collection.description}</p>

                {/* Member icons with stagger reveal */}
                <div className="flex items-center gap-5 mb-5">
                  {collection.members.map((member, mi) => (
                    <motion.div
                      key={member}
                      className="flex flex-col items-center gap-1"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: mi * 0.07 + 0.2 }}
                    >
                      <span className="text-2xl">{memberIcons[member] || '👤'}</span>
                      <span className="text-[10px] font-body tracking-widest text-cream/38 uppercase">{member}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-body tracking-widest uppercase text-cream/28 mb-1">Complete Set From</p>
                    <span
                      className="font-display text-2xl"
                      style={{
                        background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                      }}
                    >
                      {formatPrice(collection.price)}
                    </span>
                  </div>
                  <motion.div whileHover={{ x: 3 }}>
                    <Link
                      to="/collections"
                      className="px-6 py-2.5 text-[10px] font-body tracking-widest uppercase transition-all duration-300"
                      style={{ border: '1px solid rgba(198,168,75,0.3)', color: '#c6a84b' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(198,168,75,0.08)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(198,168,75,0.15)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                      View Set →
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Callout */}
        <motion.div
          className="text-center p-10 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ background: 'rgba(198,168,75,0.02)', border: '1px solid rgba(198,168,75,0.1)' }}
        >
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(198,168,75,0.04) 0%, transparent 70%)' }} />
          <div className="relative">
            <p className="font-serif text-2xl italic text-cream/70 mb-4">
              "Dress your family in the language of love"
            </p>
            <p className="text-xs font-body tracking-widest text-cream/28 uppercase mb-6">
              Custom family sets available on request
            </p>
            <motion.div whileHover={{ scale: 1.02 }}>
              <Link
                to="/contact"
                className="inline-block px-8 py-3 text-xs font-body tracking-widest uppercase"
                style={{ border: '1px solid rgba(198,168,75,0.3)', color: '#c6a84b' }}
              >
                Request Custom Family Set
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
