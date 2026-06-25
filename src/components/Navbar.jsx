import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ShoppingBag, Heart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Collections', path: '/collections', submenu: [
    { label: 'Women', path: '/collections/women' },
    { label: 'Men', path: '/collections/men' },
    { label: 'Kids', path: '/collections/kids' },
    { label: 'Festival Wear', path: '/collections/festival' },
    { label: 'Wedding', path: '/collections/wedding' },
    { label: 'Boutique', path: '/collections/boutique' },
  ]},
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const { cartCount, wishlist, user, setIsCartOpen, setIsLoginOpen, logout } = useApp();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(10,8,6,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(32px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(32px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(198,168,75,0.1)' : 'none',
        boxShadow: scrolled ? '0 4px 40px rgba(0,0,0,0.3)' : 'none',
      }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start group">
            <span
              className="font-display text-2xl font-bold tracking-widest leading-none"
              style={{
                background: 'linear-gradient(135deg, #c6a84b 0%, #f5e07b 50%, #8b6914 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              ZARI ELARA
            </span>
            <span className="text-[9px] tracking-[0.35em] text-gold-600 uppercase mt-0.5 font-body">
              Luxury Boutique
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.path}
                className="relative"
                onMouseEnter={() => link.submenu && setActiveSubmenu(link.label)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link
                  to={link.path}
                  className="flex items-center gap-1 text-xs tracking-widest uppercase font-body transition-all duration-300"
                  style={{ color: location.pathname === link.path ? '#c6a84b' : 'rgba(245,240,232,0.72)' }}
                >
                  <motion.span
                    className="relative"
                    whileHover={{ color: '#c6a84b' }}
                  >
                    {link.label}
                    {/* Animated gold underline */}
                    <motion.span
                      className="absolute -bottom-1 left-0 right-0 h-px"
                      style={{ background: 'linear-gradient(90deg, #c6a84b, #f5e07b)' }}
                      initial={{ scaleX: 0, originX: 0 }}
                      animate={{ scaleX: location.pathname === link.path ? 1 : 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.span>
                  {link.submenu && (
                    <motion.span
                      animate={{ rotate: activeSubmenu === link.label ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={12} />
                    </motion.span>
                  )}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.submenu && activeSubmenu === link.label && (
                    <motion.div
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4 min-w-[200px]"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div
                        className="py-2 rounded-sm"
                        style={{
                          background: 'rgba(10,8,6,0.95)',
                          backdropFilter: 'blur(20px)',
                          border: '1px solid rgba(198,168,75,0.2)',
                          boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
                        }}
                      >
                        {link.submenu.map((sub) => (
                          <Link
                            key={sub.path}
                            to={sub.path}
                            className="block px-6 py-2.5 text-xs tracking-widest uppercase font-body transition-all duration-200 hover:text-gold-400"
                            style={{ color: 'rgba(245,240,232,0.7)' }}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-5">
            {/* Wishlist */}
            <button
              className="relative p-1 transition-colors duration-300 hover:text-gold-400"
              style={{ color: 'rgba(245,240,232,0.7)' }}
              onClick={() => {/* future wishlist panel */}}
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                  style={{ background: '#c6a84b', color: '#0A0806' }}
                >
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              className="relative p-1 transition-colors duration-300 hover:text-gold-400"
              style={{ color: 'rgba(245,240,232,0.7)' }}
              onClick={() => setIsCartOpen(true)}
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                  style={{ background: '#c6a84b', color: '#0A0806' }}
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* User */}
            <div className="relative">
              {user ? (
                <button
                  className="flex items-center gap-2"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                    style={{ border: '1px solid rgba(198,168,75,0.5)' }}
                  />
                </button>
              ) : (
                <button
                  className="p-1 transition-colors duration-300 hover:text-gold-400"
                  style={{ color: 'rgba(245,240,232,0.7)' }}
                  onClick={() => setIsLoginOpen(true)}
                  aria-label="Login"
                >
                  <User size={20} />
                </button>
              )}

              <AnimatePresence>
                {userMenuOpen && user && (
                  <motion.div
                    className="absolute right-0 top-full mt-3 w-52"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div
                      className="py-3 rounded-sm"
                      style={{
                        background: 'rgba(10,8,6,0.96)',
                        border: '1px solid rgba(198,168,75,0.2)',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
                      }}
                    >
                      <div className="px-5 pb-3 border-b border-gold-900/30">
                        <p className="text-xs font-body text-gold-400 tracking-wider">{user.name}</p>
                        <p className="text-[11px] text-cream/50 font-body mt-0.5">{user.email}</p>
                      </div>
                      <button
                        className="w-full text-left px-5 py-2.5 text-xs tracking-widest uppercase font-body hover:text-gold-400 transition-colors"
                        style={{ color: 'rgba(245,240,232,0.7)' }}
                        onClick={() => { logout(); setUserMenuOpen(false); }}
                      >
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-1"
              style={{ color: 'rgba(245,240,232,0.7)' }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(10,8,6,0.97)',
              borderTop: '1px solid rgba(198,168,75,0.1)',
              overflow: 'hidden',
            }}
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <div key={link.path}>
                  <Link
                    to={link.path}
                    className="block text-sm tracking-widest uppercase font-body py-2 border-b border-gold-900/20"
                    style={{ color: location.pathname === link.path ? '#c6a84b' : 'rgba(245,240,232,0.75)' }}
                  >
                    {link.label}
                  </Link>
                  {link.submenu && (
                    <div className="pl-4 mt-2 space-y-2">
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className="block text-xs tracking-widest uppercase font-body py-1"
                          style={{ color: 'rgba(245,240,232,0.5)' }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
