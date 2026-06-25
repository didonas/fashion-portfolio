import { useRef } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../sections/HeroSection';
import WardrobeSection from '../sections/WardrobeSection';
import FeaturedProducts from '../sections/FeaturedProducts';
import FestivalSection from '../sections/FestivalSection';
import FabricExperience from '../sections/FabricExperience';
import FamilyCollection from '../sections/FamilyCollection';
import DesignerStory from '../sections/DesignerStory';
import VirtualMirror from '../sections/VirtualMirror';

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <HeroSection />
      <WardrobeSection />
      <FeaturedProducts />
      <FestivalSection />
      <FamilyCollection />
      <FabricExperience />
      <VirtualMirror />
      <DesignerStory />
    </motion.main>
  );
}
