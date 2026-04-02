import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

interface StageData {
  id: string;
  label: string;
  heading: string;
  description: string;
  benefits: string[];
  image: string;
}

const stages: StageData[] = [
  {
    id: 'infants',
    label: 'Infants & Babies',
    heading: 'Gentle Beginnings for Your Little Ones',
    description: 'Birth is a physically demanding event for a baby. Our extremely gentle cranial osteopathy helps release tension patterns, supporting your baby’s comfort, feeding, and development.',
    benefits: ['Colic & Reflux Relief', 'Better Sleep Patterns', 'Breastfeeding Latch Support', 'Torticollis & Head Shape'],
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972e07915885e9a66afceec.jpg'
  },
  {
    id: 'children',
    label: 'Children & Teens',
    heading: 'Supporting Growth & Development',
    description: 'As children grow, their bodies adapt to sports, heavy backpacks, and screen time. We help ensure their structural development is balanced, preventing long-term posture issues.',
    benefits: ['Growth Spurt Pain Relief', 'Posture Correction (Tech Neck)', 'Sports Injury Recovery', 'Anxiety & Focus Support'],
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972e15e15885e6052b011fb.jpg'
  },
  {
    id: 'adults',
    label: 'Adults',
    heading: 'Restoring Balance to Busy Lives',
    description: 'From office ergonomics to weekend warrior injuries, adult life takes a toll. We treat the root causes of chronic pain and stress to keep you active, productive, and pain-free.',
    benefits: ['Chronic Back & Neck Pain', 'Pregnancy & Post-Partum', 'Stress & Tension Headaches', 'Occupational Strain'],
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972e34710cc27776236830f.jpg'
  },
  {
    id: 'seniors',
    label: 'Seniors',
    heading: 'Mobility & Vitality in Later Years',
    description: 'Aging doesn’t have to mean living with pain. Our gentle treatments aim to maintain joint mobility, improve circulation, and manage conditions like arthritis for a higher quality of life.',
    benefits: ['Arthritis Pain Management', 'Improved Joint Mobility', 'Balance & Fall Prevention', 'Circulation Support'],
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972e29115885e7534b087cc.jpg'
  }
];

const LifeStages: React.FC = () => {
  const [activeStage, setActiveStage] = useState<StageData>(stages[0]);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
            Family Focused Care
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
            Care for Every Life Stage
          </h2>
          <p className="text-gray-600 text-lg">
            We specialize in treating the unique structural needs of every generation, ensuring your whole family thrives.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {stages.map((stage) => (
            <button
              key={stage.id}
              onClick={() => setActiveStage(stage)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 border-2 ${
                activeStage.id === stage.id
                  ? 'bg-primary border-primary text-white shadow-lg scale-105'
                  : 'bg-transparent border-gray-100 text-gray-500 hover:border-secondary hover:text-secondary'
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-light rounded-[40px] p-8 md:p-12 overflow-hidden shadow-sm border border-gray-100">
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Left: Image */}
              <div className="relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-md order-1">
                <img 
                  src={activeStage.image} 
                  alt={activeStage.heading} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply pointer-events-none"></div>
              </div>

              {/* Right: Text */}
              <div className="order-2">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-4">
                  {activeStage.heading}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  {activeStage.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {activeStage.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={14} className="text-secondary stroke-[3]" />
                      </div>
                      <span className="font-medium text-dark">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default LifeStages;