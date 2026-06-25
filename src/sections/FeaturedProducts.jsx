import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const FILTERS = ['All', 'Women', 'Men', 'Kids', 'Festival', 'Wedding'];

export default function FeaturedProducts() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? products.slice(0, 8)
    : products.filter(p => p.category === activeFilter.toLowerCase()).slice(0, 8);

  return (
    <section
      className="py-24 relative"
      style={{
        background: 'radial-gradient(ellipse at top, #120d06 0%, #0A0806 50%, #0A0806 100%)',
      }}
    >
      {/* Decorative border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-600/60 mb-3">
            ✦ Curated for You ✦
          </p>
          <h2 className="section-title gold-text mb-4">Featured Pieces</h2>
          <p className="text-sm font-body text-cream/40 max-w-md mx-auto tracking-wide">
            Hand-selected masterpieces from India's finest artisan traditions
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {FILTERS.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className="px-5 py-2 text-[10px] font-body tracking-[0.2em] uppercase transition-all duration-300"
              style={{
                background: activeFilter === filter ? 'linear-gradient(135deg, #c6a84b, #f5e07b)' : 'transparent',
                border: activeFilter === filter ? '1px solid transparent' : '1px solid rgba(198,168,75,0.2)',
                color: activeFilter === filter ? '#0A0806' : 'rgba(245,240,232,0.5)',
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Products grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {filtered.length > 0 ? (
              filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <p className="font-serif text-cream/30 text-lg">No items in this collection yet</p>
                <p className="text-xs font-body text-cream/20 mt-2 tracking-wider">Check back soon for new arrivals</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
