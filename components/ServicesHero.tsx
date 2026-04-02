import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const ServicesHero: React.FC = () => {
  return (
    <section className="relative bg-primary text-white pt-40 md:pt-48 pb-0 overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-16 md:pb-24 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           className="max-w-4xl mx-auto"
        >
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-4 block">
              Holistic Care For Everyone
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Clinical Excellence, <br className="hidden md:block" />
              <span className="text-secondary">Personalized Approach</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Explore our range of specialized osteopathic treatments designed to restore balance, alleviate pain, and support your family's health journey.
            </p>
        </motion.div>
      </div>

      {/* Integrated Direct Billing Banner */}
      <div className="bg-dark/20 backdrop-blur-sm border-t border-white/10 relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Badge & Text */}
                <div className="flex items-center gap-4">
                  <div className="bg-secondary p-2.5 rounded-full text-white shadow-lg shadow-secondary/20">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-white text-lg leading-none mb-1">Direct Billing Available</h3>
                    <p className="text-sm text-gray-300">We handle the paperwork for most major providers.</p>
                  </div>
                </div>

                {/* Insurer Logos */}
                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
                   {['Sun Life', 'Manulife', 'Canada Life', 'Green Shield'].map((name, i) => (
                     <span 
                        key={i} 
                        className="font-serif font-bold text-xl text-white/50 hover:text-white transition-colors duration-300 cursor-default select-none"
                     >
                       {name}
                     </span>
                   ))}
                </div>
              </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;