import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Smooth scroll sync with Lenis
import { getLenis } from '../components/SmoothScroll';

export function initGSAP() {
  // Sync GSAP ScrollTrigger with Lenis
  const lenis = getLenis();
  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
  }
}

export { gsap, ScrollTrigger };
