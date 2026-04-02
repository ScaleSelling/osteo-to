import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section ref={heroRef} id="home" className="relative pt-40 pb-16 md:pt-48 lg:pb-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-4 block">
              Facilitating Balance
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight">
              Holistic Osteopathic Care in Toronto
            </h1>
            <p className="text-gray-600 text-lg sm:text-xl mb-8 leading-relaxed max-w-lg">
              Comprehensive osteopathic care for families across Toronto, from infants to seniors. 
              We treat the root cause, not just the symptoms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-center font-semibold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block">
                Book Your Appointment
              </a>
              <a
                href="#services"
                className="border-2 border-primary text-primary hover:bg-primary/5 px-8 py-4 rounded-full text-center font-semibold text-lg transition-all transform hover:-translate-y-1 inline-block"
              >
                Explore Services
              </a>
            </div>
            
            <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <a
                href="https://share.google/hGulMECUnJInsSyO0"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors underline underline-offset-2"
              >
                Trusted by 1000+ local families
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative h-[400px] lg:h-[600px] w-full rounded-[40px] overflow-hidden shadow-2xl">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/hero-treatment-mobile.webp 700w, /hero-treatment.webp 1400w"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <img
                  src="/hero-treatment.jpg"
                  alt="Osteopath Alok Kumar welcoming a patient at Toronto Osteopathy & Wellness clinic"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 20%' }}
                  width="935"
                  height="1400"
                  fetchPriority="high"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur p-4 rounded-2xl shadow-lg max-w-[200px]">
                <p className="font-serif text-primary text-lg font-bold">5-Star Rated</p>
                <p className="text-xs text-gray-600">"Changed my life after years of back pain."</p>
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -z-10 top-10 right-10 w-full h-full bg-secondary/10 rounded-[40px] transform translate-x-4 translate-y-4"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
