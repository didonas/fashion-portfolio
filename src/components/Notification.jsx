import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { CheckCircle, Info } from 'lucide-react';

export default function Notification() {
  const { notification } = useApp();
  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          className="fixed bottom-8 left-1/2 z-[300] -translate-x-1/2"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <div
            className="flex items-center gap-3 px-6 py-3 rounded-sm"
            style={{
              background: 'rgba(10,8,6,0.97)',
              border: '1px solid rgba(198,168,75,0.3)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.6), 0 0 20px rgba(198,168,75,0.1)',
            }}
          >
            {notification.type === 'info'
              ? <Info size={14} className="text-blue-400" />
              : <CheckCircle size={14} style={{ color: '#c6a84b' }} />
            }
            <span className="text-sm font-body tracking-wide text-cream/90">{notification.message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
