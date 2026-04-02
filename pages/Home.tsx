import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Features from '../components/Features';
import SymptomSolver from '../components/SymptomSolver';
import LifeStages from '../components/LifeStages';
import PatientJourney from '../components/PatientJourney';
import TestimonialsFAQ from '../components/TestimonialsFAQ';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const Home: React.FC = () => {
  useSEO({
    title: 'Osteopathy & Pain Relief',
    description: 'Toronto Osteopathy & Wellness offers expert osteopathic treatment, massage therapy, and craniosacral therapy. Relieve chronic pain, improve mobility, and restore wellness.',
    canonical: '/'
  });

  return (
    <>
      <Hero />
      <Features />
      <SymptomSolver />
      <LifeStages />
      <PatientJourney />
      <TestimonialsFAQ />
      
      {/* Book CTA Section */}
      <motion.section 
        id="book" 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-secondary/10"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl font-bold text-primary mb-6">Ready to feel better?</h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Our online booking system is simple and secure. Find a time that works for you and start your journey to wellness.
            </p>
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block">
              Book Appointment Now
            </a>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default Home;