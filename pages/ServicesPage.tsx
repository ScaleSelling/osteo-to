import React from 'react';
import { motion } from 'framer-motion';
import ServicesSection from '../components/ServicesSection';
import ServicesHero from '../components/ServicesHero';
import { useSEO } from '../hooks/useSEO';

const ServicesPage: React.FC = () => {
  useSEO({
    title: 'Our Services',
    description: 'Explore our range of holistic therapies including osteopathy, massage therapy, craniosacral therapy, and visceral manipulation. Personalized treatment plans for pain relief and wellness in Toronto.',
    canonical: '/services'
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="" 
    >
      <ServicesHero />
      <ServicesSection />
    </motion.div>
  );
};

export default ServicesPage;