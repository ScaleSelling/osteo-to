import React, { useState, useEffect } from 'react';
import { Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const MobileStickyBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the sticky bar only after scrolling down 100px
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Check initial position
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-xl border-t border-gray-100 py-2 px-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden"
        >
          <div className="container mx-auto max-w-xl flex gap-3">
            <a 
              href="tel:+16475599716"
              className="flex-1 flex items-center justify-center gap-2 bg-secondary/10 text-primary border border-primary/20 font-semibold text-sm py-2 rounded-full hover:bg-secondary/20 transition-colors active:scale-95"
            >
              <Phone size={16} />
              Call Now
            </a>
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-semibold text-sm py-2 rounded-full shadow-md hover:bg-primary/90 transition-all active:scale-95">
              <Calendar size={16} />
              Book Online
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileStickyBar;