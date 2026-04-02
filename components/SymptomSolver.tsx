import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SymptomData {
  id: string;
  label: string;
  title: string;
  description: string;
  benefits: string[];
  cta: string;
  image: string;
}

const symptoms: SymptomData[] = [
  {
    id: 'back-pain',
    label: 'Back Pain',
    title: 'Relief for Chronic Back & Sciatica',
    description: 'We don’t just treat the pain; we address the structural imbalances causing it. Through gentle manipulation of the spine and pelvis, we restore mobility, reduce inflammation, and relieve pressure on nerves.',
    benefits: ['Realignment of spine & pelvis', 'Relief from sciatica', 'Improved mobility'],
    cta: 'Book Assessment for Back Pain',
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972347f10cc27232a07b566.jpg'
  },
  {
    id: 'muscle-joint',
    label: 'Muscle & Joint Pain',
    title: 'Relief for Chronic Muscle & Joint Pain',
    description: 'Whether it’s a sports injury, repetitive strain, or general stiffness, we help reduce inflammation and restore range of motion. Through gentle manipulation of the bodies joints, ligaments and fascia, we focus on the body’s mechanical chain to ensure long-term relief of pressure on nerves, full body realignment and functional movement.',
    benefits: ['Joint mobilization', 'Muscle tension relief', 'Injury recovery'],
    cta: 'Book Pain Relief',
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972d2cfd4fb90c2f1373acc.jpg'
  },
  {
    id: 'tmj-migraines',
    label: 'TMJ / Migraines',
    title: 'Alleviating Headaches, Migraines & TMJ',
    description: 'Cranial osteopathy releases deep-seated restrictions in the neck, head, and jaw. This improves blood flow and drainage, significantly reducing the frequency of headaches and relieving jaw (TMJ) tension.',
    benefits: ['TMJ pain relief', 'Reduced headache frequency', 'Cranial tension release'],
    cta: 'Book Migraine/TMJ Relief',
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6973581d10cc27bc6c4c2ee4.png'
  },
  {
    id: 'digestive',
    label: 'Digestive Issues',
    title: 'Visceral Osteopathy for Gut Health',
    description: 'Digestive discomfort often stems from structural restrictions in the abdomen or nervous system. We use gentle visceral manipulation to improve motility and reduce symptoms like bloating, reflux, and constipation.',
    benefits: ['Acid reflux relief', 'Improved digestion', 'Reduced bloating & cramping'],
    cta: 'Book Visceral Treatment',
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972d4364a64644ece7d5903.jpg'
  },
  {
    id: 'prenatal',
    label: 'Pre/Post Natal Care',
    title: 'Supporting Your Body Through Change',
    description: 'Gentle, safe techniques to manage pelvic girdle pain and backaches during pregnancy. Post-partum, we help your body realign, recover strength, and address issues like diastasis recti.',
    benefits: ['Pelvic pain relief', 'Safe for all trimesters', 'Post-partum realignment'],
    cta: 'Book Pre/Post Natal Care',
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972db62eb392b40c9b5017d.jpg'
  },
  {
    id: 'pediatrics',
    label: 'Pediatrics',
    title: 'Gentle Care for Infants & Children',
    description: 'Birth can be stressful on a baby’s structure. We use extremely subtle cranial techniques to soothe nervous system tension, helping alleviate colic, reflux, latching issues, and sleep difficulties.',
    benefits: ['Soothe colic & reflux', 'Improve sleep patterns', 'Latching support'],
    cta: 'Book Pediatric Care',
    image: 'https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/697368d2a87bebf5ec4f9e33.png'
  }
];

const SymptomSolver: React.FC = () => {
  const [activeSymptom, setActiveSymptom] = useState<SymptomData>(symptoms[0]);

  return (
    <section className="py-20 bg-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
            We Can Help
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-6">
            What Brings You In Today?
          </h2>
          <p className="text-gray-600">
            Select your primary concern to see how our holistic approach provides lasting relief.
          </p>
        </div>

        {/* Navigation Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {symptoms.map((symptom) => (
            <button
              key={symptom.id}
              onClick={() => setActiveSymptom(symptom)}
              className={`px-6 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 transform ${
                activeSymptom.id === symptom.id
                  ? 'bg-primary text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-secondary hover:text-secondary hover:shadow-sm'
              }`}
            >
              {symptom.label}
            </button>
          ))}
        </div>

        {/* Dynamic Content Card */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeSymptom.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
            >
              <div className="grid md:grid-cols-5 min-h-[400px]">
                {/* Visual Side (Image) */}
                <div className="hidden md:block md:col-span-2 relative h-full">
                   <img 
                     src={activeSymptom.image} 
                     alt={activeSymptom.title}
                     className="w-full h-full object-cover absolute inset-0"
                   />
                   {/* Overlay to ensure text legibility if needed, or just slight tint to match brand */}
                   <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
                </div>

                {/* Content Side */}
                <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-4">
                    {activeSymptom.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                    {activeSymptom.description}
                  </p>
                  
                  <div className="space-y-3 mb-10">
                    {activeSymptom.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-dark font-medium">
                        <CheckCircle2 size={20} className="text-secondary shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-md hover:shadow-xl transform hover:-translate-y-1">
                      {activeSymptom.cta}
                      <ArrowRight size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default SymptomSolver;