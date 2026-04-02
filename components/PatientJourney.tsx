import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ClipboardList, Search, HandHeart, Map } from 'lucide-react';

const steps = [
  {
    icon: <ClipboardList size={24} />,
    title: "In-Depth Consultation",
    description: "We start by listening. We discuss your medical history, lifestyle, and specific pain points to understand the full picture before touching a single muscle."
  },
  {
    icon: <Search size={24} />,
    title: "Structural Assessment",
    description: "A comprehensive physical exam to check your posture and mobility. Don't worry—assessments are performed fully clothed and remain within your comfort zone."
  },
  {
    icon: <HandHeart size={24} />,
    title: "Gentle Manual Treatment",
    description: "Using subtle, non-invasive techniques, we release tension and correct imbalances. No aggressive cracking—just gentle, effective realignment."
  },
  {
    icon: <Map size={24} />,
    title: "Personalized Recovery Plan",
    description: "You leave with a clear roadmap. We provide simple exercises and lifestyle advice to maintain your progress and prevent future issues."
  }
];

const PatientJourney: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress relative to this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Smooth out the progress bar animation
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
            What to Expect
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-6">
            Your Journey to Wellness
          </h2>
          <p className="text-gray-600 text-lg">
            We know visiting a new practitioner can be intimidating. Here is exactly what your first visit looks like—simple, transparent, and focused on you.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* The Vertical Line (Background) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gray-100 -ml-0.5 md:ml-0 rounded-full" />
          
          {/* The Vertical Line (Foreground/Animated) */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 w-1 bg-primary -ml-0.5 md:ml-0 rounded-full origin-top"
            style={{ height: "100%", scaleY }}
          />

          <div className="space-y-12 md:space-y-24 relative">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`relative flex flex-col md:flex-row items-center md:justify-between ${isEven ? '' : 'md:flex-row-reverse'}`}>
                  
                  {/* Step Number/Node */}
                  <div className="absolute left-8 md:left-1/2 -ml-6 flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-primary z-10 shadow-md">
                    <span className="font-bold text-primary">{index + 1}</span>
                  </div>

                  {/* Content Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className={`ml-20 md:ml-0 w-full md:w-[42%] p-8 bg-white border border-gray-100 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow duration-300 ${isEven ? 'md:text-right' : 'md:text-left'}`}
                  >
                    <div className={`flex items-center gap-3 mb-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                        {step.icon}
                      </div>
                      <h3 className="font-serif text-xl font-bold text-primary">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                  
                  {/* Spacer for the other side on desktop */}
                  <div className="hidden md:block w-[42%]" />
                  
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default PatientJourney;