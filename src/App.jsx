import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartPanel from './components/CartPanel';
import LoginModal from './components/LoginModal';
import Notification from './components/Notification';
import LuxuryCursor from './components/LuxuryCursor';
import SmoothScroll from './components/SmoothScroll';
import HomePage from './pages/HomePage';
import CollectionsPage from './pages/CollectionsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

// Per-route page transition variants keyed to route
const routeVariants = {
  '/': {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  },
  '/collections': {
    initial: { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
    animate: { clipPath: 'inset(0 0% 0 0)', opacity: 1 },
    exit: { clipPath: 'inset(0 0 0 100%)', opacity: 0 },
  },
  default: {
    initial: { opacity: 0, scale: 0.98 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.01 },
  },
};

function getVariant(pathname) {
  if (pathname === '/') return routeVariants['/'];
  if (pathname.startsWith('/collections')) return routeVariants['/collections'];
  return routeVariants.default;
}

function AnimatedRoutes() {
  const location = useLocation();
  const v = getVariant(location.pathname);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={v.initial}
        animate={v.animate}
        exit={v.exit}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Silk curtain overlay on transition */}
        <motion.div
          className="fixed inset-0 z-[500] pointer-events-none"
          style={{ background: 'linear-gradient(135deg, #1a0f02, #0A0806)', transformOrigin: 'top' }}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
        />
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:category" element={<CollectionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function AppInner() {
  return (
    <>
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <CartPanel />
      <LoginModal />
      <Notification />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <AppProvider>
      <LuxuryCursor />
      <BrowserRouter>
        <SmoothScroll>
          <AnimatePresence mode="wait">
            {loading ? (
              <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
            ) : (
              <motion.div
                key="app"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7 }}
              >
                <AppInner />
              </motion.div>
            )}
          </AnimatePresence>
        </SmoothScroll>
      </BrowserRouter>
    </AppProvider>
  );
}
