import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';

export default function CartPanel() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useApp();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100] bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            style={{ backdropFilter: 'blur(4px)' }}
          />

          {/* Panel */}
          <motion.div
            className="fixed right-0 top-0 bottom-0 z-[101] w-full max-w-md flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            style={{
              background: 'rgba(10,8,6,0.98)',
              borderLeft: '1px solid rgba(198,168,75,0.15)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-gold-900/20">
              <div>
                <h2 className="font-display text-xl tracking-widest gold-text">Your Cart</h2>
                <p className="text-xs font-body tracking-widest text-cream/40 mt-1 uppercase">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'}
                </p>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:text-gold-400 transition-colors"
                style={{ color: 'rgba(245,240,232,0.5)' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Portfolio notice */}
            <div
              className="mx-6 mt-4 px-4 py-3 rounded-sm text-center"
              style={{
                background: 'rgba(198,168,75,0.05)',
                border: '1px solid rgba(198,168,75,0.15)',
              }}
            >
              <p className="text-[11px] font-body tracking-wider text-gold-400 uppercase">
                ✦ Portfolio Preview — Ordering Coming Soon ✦
              </p>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <ShoppingBag size={48} className="mb-4 opacity-20" style={{ color: '#c6a84b' }} />
                  <p className="font-serif text-lg text-cream/40">Your cart is empty</p>
                  <p className="text-xs font-body tracking-wider text-cream/25 mt-2 uppercase">
                    Explore our collections
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-4 py-4 border-b border-gold-900/10"
                  >
                    <div className="w-20 h-24 rounded-sm overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm text-cream/90 leading-snug">{item.name}</p>
                      <p className="text-[11px] font-body tracking-widest text-cream/40 uppercase mt-1">{item.fabric}</p>
                      <p className="font-display text-sm mt-2 gold-text">{formatPrice(item.price)}</p>

                      <div className="flex items-center justify-between mt-3">
                        <div
                          className="flex items-center"
                          style={{ border: '1px solid rgba(198,168,75,0.2)', borderRadius: 2 }}
                        >
                          <button
                            className="px-2 py-1 hover:text-gold-400 transition-colors text-cream/50"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-sm font-body text-cream/80">{item.quantity}</span>
                          <button
                            className="px-2 py-1 hover:text-gold-400 transition-colors text-cream/50"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          className="p-1.5 hover:text-red-400 transition-colors text-cream/30"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-6 border-t border-gold-900/20">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-body tracking-widest uppercase text-cream/50">Subtotal</span>
                  <span className="font-display text-lg gold-text">{formatPrice(cartTotal)}</span>
                </div>
                <p className="text-[11px] font-body text-cream/30 mb-4">
                  Taxes and delivery calculated at checkout
                </p>
                <button
                  className="w-full py-4 text-xs font-body tracking-widest uppercase font-medium"
                  style={{
                    background: 'linear-gradient(135deg, #c6a84b 0%, #f5e07b 50%, #8b6914 100%)',
                    color: '#0A0806',
                  }}
                >
                  Proceed to Checkout
                </button>
                <p className="text-center text-[10px] font-body tracking-widest text-gold-600/60 mt-3 uppercase">
                  Coming Soon — Portfolio Preview
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
