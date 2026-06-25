import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LoginModal() {
  const { isLoginOpen, setIsLoginOpen, loginWithGoogle } = useApp();

  return (
    <AnimatePresence>
      {isLoginOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[200] bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLoginOpen(false)}
            style={{ backdropFilter: 'blur(8px)' }}
          />

          <motion.div
            className="fixed inset-0 z-[201] flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            <div
              className="relative w-full max-w-md p-10 text-center"
              style={{
                background: 'rgba(10,8,6,0.98)',
                border: '1px solid rgba(198,168,75,0.2)',
                boxShadow: '0 40px 80px rgba(0,0,0,0.8), 0 0 40px rgba(198,168,75,0.1)',
              }}
            >
              {/* Close */}
              <button
                className="absolute top-4 right-4 p-2 hover:text-gold-400 transition-colors text-cream/40"
                onClick={() => setIsLoginOpen(false)}
              >
                <X size={18} />
              </button>

              {/* Ornament */}
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-px w-12 bg-gold-600/40" />
                <span className="text-gold-500 text-lg">✦</span>
                <div className="h-px w-12 bg-gold-600/40" />
              </div>

              <h2
                className="font-display text-3xl font-bold tracking-widest mb-2"
                style={{
                  background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Welcome Back
              </h2>
              <p className="text-xs font-body tracking-widest text-cream/40 uppercase mb-8">
                Sign in to your atelier account
              </p>

              {/* Google Login Button */}
              <motion.button
                onClick={loginWithGoogle}
                className="w-full flex items-center justify-center gap-4 py-4 px-6 mb-6 rounded-sm transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
                whileHover={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(198,168,75,0.3)' }}
                whileTap={{ scale: 0.98 }}
              >
                <GoogleIcon />
                <span className="text-sm font-body tracking-wider text-cream/80">
                  Continue with Google
                </span>
              </motion.button>

              <div className="relative mb-6">
                <div className="h-px bg-gold-900/30" />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 text-[11px] text-cream/30 font-body tracking-widest bg-[#0A0806]">
                  OR
                </span>
              </div>

              {/* Email form placeholder */}
              <div className="space-y-3 mb-6">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full py-3 px-4 text-sm font-body tracking-wide bg-transparent text-cream/70 placeholder-cream/20 outline-none"
                  style={{ border: '1px solid rgba(198,168,75,0.2)', borderRadius: 2 }}
                  onFocus={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.5)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.2)'}
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full py-3 px-4 text-sm font-body tracking-wide bg-transparent text-cream/70 placeholder-cream/20 outline-none"
                  style={{ border: '1px solid rgba(198,168,75,0.2)', borderRadius: 2 }}
                  onFocus={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.5)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.2)'}
                />
              </div>

              <button
                className="w-full py-3.5 text-xs font-body tracking-widest uppercase font-medium"
                style={{
                  background: 'linear-gradient(135deg, #c6a84b 0%, #f5e07b 50%, #8b6914 100%)',
                  color: '#0A0806',
                }}
                onClick={loginWithGoogle}
              >
                Sign In
              </button>

              <p className="text-[11px] font-body text-cream/30 mt-6 tracking-wide">
                By signing in, you agree to our Privacy Policy & Terms of Service
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
      <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
    </svg>
  );
}
