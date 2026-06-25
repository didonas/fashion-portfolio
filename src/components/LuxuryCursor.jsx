import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function LuxuryCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [cursorState, setCursorState] = useState('default'); // default | hover | click
  const [isVisible, setIsVisible] = useState(false);
  const rafRef = useRef(null);

  // Smooth spring followers
  const springConfig = { damping: 28, stiffness: 280, mass: 0.5 };
  const dotX = useSpring(cursorX, { damping: 40, stiffness: 500, mass: 0.3 });
  const dotY = useSpring(cursorY, { damping: 40, stiffness: 500, mass: 0.3 });
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only show on desktop
    if (window.innerWidth < 1024) return;

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onEnter = () => setIsVisible(true);
    const onLeave = () => setIsVisible(false);

    const onMouseDown = () => setCursorState('click');
    const onMouseUp = () => setCursorState('default');

    // Detect hoverable elements
    const onHoverStart = (e) => {
      const target = e.target;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-cursor="hover"]') ||
        target.closest('.product-card') ||
        target.closest('img')
      ) {
        setCursorState('hover');
      }
    };
    const onHoverEnd = (e) => {
      const target = e.relatedTarget;
      if (!target ||
        (!target.closest('a') &&
         !target.closest('button') &&
         !target.closest('[data-cursor="hover"]') &&
         !target.closest('.product-card') &&
         !target.closest('img'))) {
        setCursorState('default');
      }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseover', onHoverStart);
    document.addEventListener('mouseout', onHoverEnd);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', onHoverStart);
      document.removeEventListener('mouseout', onHoverEnd);
    };
  }, [cursorX, cursorY, isVisible]);

  if (typeof window !== 'undefined' && window.innerWidth < 1024) return null;

  const isHover = cursorState === 'hover';
  const isClick = cursorState === 'click';

  return (
    <>
      {/* Hide default cursor */}
      <style>{`
        @media (min-width: 1024px) {
          * { cursor: none !important; }
        }
      `}</style>

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999]"
        style={{
          x: ringX,
          y: ringY,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          className="rounded-full border flex items-center justify-center"
          animate={{
            width: isHover ? 56 : isClick ? 20 : 40,
            height: isHover ? 56 : isClick ? 20 : 40,
            x: isHover ? -28 : isClick ? -10 : -20,
            y: isHover ? -28 : isClick ? -10 : -20,
            borderColor: isHover ? 'rgba(198,168,75,0.9)' : 'rgba(198,168,75,0.45)',
            backgroundColor: isHover ? 'rgba(198,168,75,0.08)' : 'transparent',
          }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          style={{ borderWidth: '1px' }}
        >
          {isHover && (
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="text-[8px] font-body tracking-widest uppercase"
              style={{ color: '#c6a84b' }}
            >
              View
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999]"
        style={{
          x: dotX,
          y: dotY,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          className="rounded-full"
          animate={{
            width: isClick ? 6 : 6,
            height: isClick ? 6 : 6,
            x: -3,
            y: -3,
            backgroundColor: isHover ? '#f5e07b' : '#c6a84b',
            boxShadow: isHover
              ? '0 0 12px rgba(245,224,123,0.8), 0 0 24px rgba(198,168,75,0.4)'
              : '0 0 6px rgba(198,168,75,0.6)',
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </>
  );
}
