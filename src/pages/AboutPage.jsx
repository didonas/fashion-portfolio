import { motion } from 'framer-motion';
import DesignerStory from '../sections/DesignerStory';
import FabricExperience from '../sections/FabricExperience';

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
      style={{ background: '#0A0806' }}
    >
      {/* Hero */}
      <div className="relative pt-20 overflow-hidden" style={{ height: 420 }}>
        <img
          src="https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=1920&h=500&q=80"
          alt="About Zari Elara"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(10,8,6,0.4) 0%, rgba(10,8,6,0.9) 100%)' }}
        />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <p className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-600/70 mb-3">Our Legacy</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-widest gold-text mb-4">
              About Zari Elara
            </h1>
            <p className="font-serif text-xl italic text-cream/60 max-w-xl mx-auto">
              Four decades of weaving India's finest traditions into wearable art
            </p>
          </motion.div>
        </div>
      </div>

      {/* Mission statement */}
      <section className="py-24" style={{ background: 'linear-gradient(180deg, #0A0806, #0f0a03)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.4))' }} />
              <span className="text-gold-500/60">✦</span>
              <div className="h-px w-20" style={{ background: 'linear-gradient(270deg, transparent, rgba(198,168,75,0.4))' }} />
            </div>
            <p className="font-serif text-2xl md:text-3xl text-cream/80 leading-relaxed mb-8 italic">
              "We believe that fashion is not just cloth and thread — it is a living bridge between generations, a language spoken by the hands of master artisans, and a celebration of India's magnificent soul."
            </p>
            <p className="text-sm font-body text-cream/40 tracking-widest">— Founder, Zari Elara</p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 relative" style={{ background: '#0A0806' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🧵', title: 'Handcrafted', desc: 'Every piece is handmade by skilled artisans using techniques passed down through generations.' },
              { icon: '🌿', title: 'Sustainable', desc: 'We partner with ethical weavers and use natural dyes to honor both craft and nature.' },
              { icon: '💎', title: 'Heirloom Quality', desc: 'Our garments are built to be passed down — investments in beauty that last lifetimes.' },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                className="text-center p-8"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(198,168,75,0.08)' }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                whileHover={{ borderColor: 'rgba(198,168,75,0.3)', y: -4 }}
              >
                <span className="text-4xl mb-4 block">{value.icon}</span>
                <h3 className="font-display text-lg tracking-widest gold-text mb-3">{value.title}</h3>
                <p className="text-sm font-body text-cream/40 leading-relaxed tracking-wide">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <DesignerStory />
      <FabricExperience />
    </motion.div>
  );
}
