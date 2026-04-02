import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Activity, Baby, Stethoscope, ChevronDown, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'cranial',
    title: 'Cranial Osteopathy',
    description: 'A gentle, non-invasive approach that focuses on the rhythm of the craniosacral system. Perfect for alleviating deep-seated stress, chronic migraines, and anxiety without aggressive force.',
    icon: <Brain size={32} />,
    tags: ['Migraines', 'Concussion', 'Stress Relief']
  },
  {
    id: 'structural',
    title: 'Structural Osteopathy',
    description: 'Focuses on the musculoskeletal system (muscles, joints, spine). We use precise manual techniques to mobilize joints, reduce muscle spasm, and improve your overall posture.',
    icon: <Activity size={32} />,
    tags: ['Back Pain', 'Sports Injury', 'Sciatica']
  },
  {
    id: 'visceral',
    title: 'Visceral Osteopathy',
    description: 'Addresses the mobility of internal organs. Tension in organs (like the stomach or liver) can often manifest as referred back pain. We treat the source, not just the symptom.',
    icon: <Stethoscope size={32} />,
    tags: ['Digestion', 'Acid Reflux', 'Period Pain']
  },
  {
    id: 'pediatric',
    title: 'Pediatric Osteopathy',
    description: 'Specialized care for newborns, infants, and children. We treat birth trauma, latching issues, and developmental strains using the softest, safest touch available.',
    icon: <Baby size={32} />,
    tags: ['Colic & Reflux', 'Latching', 'Flat Head']
  }
];

const prices = [
  { name: "Initial Assessment", duration: "60 mins", price: "$140", features: ["Full Health History", "Physical Examination", "Initial Treatment", "Treatment Plan"] },
  { name: "Standard Follow-Up", duration: "45 mins", price: "$120", features: ["Manual Therapy", "Exercise Prescription", "Progress Check"], popular: true },
  { name: "Extended Follow-Up", duration: "60 mins", price: "$140", features: ["Complex Cases", "Multiple Areas", "Deep Relaxation"] },
  { name: "Child/Infant Follow-Up", duration: "30 mins", price: "$95", features: ["Gentle Adjustments", "Growth Monitoring", "Parent Education"] }
];

const serviceFaqs = [
  {
    question: "Do you offer direct billing?",
    answer: "Yes! Osteopathy is covered by most major Extended Health Care (EHC) plans in Ontario (including Sun Life, Manulife, Canada Life, and Green Shield). We provide a detailed receipt for you to submit for reimbursement."
  },
  {
    question: "How long is a session?",
    answer: "An Initial Assessment is 60 minutes to allow for a comprehensive review of your health history and a full treatment. Follow-up appointments are typically 45 minutes, though we offer 30-minute options for children and 60-minute options for complex cases."
  },
  {
    question: "What should I wear?",
    answer: "Please wear comfortable, loose-fitting clothing like activewear, yoga pants, or shorts. You will remain fully clothed during the assessment and treatment, but we need to be able to move your limbs freely."
  },
  {
    question: "Do I need a doctor's referral?",
    answer: "You do not need a referral to see an Osteopathic Manual Practitioner. However, checking your individual insurance policy is recommended as some specific plans may require one for reimbursement."
  }
];

const ServicesSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="services" className="bg-white">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        
        {/* --- Header --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
            Our Expertise
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-6">
            A Complete Menu of Solutions
          </h2>
          <p className="text-gray-600 text-lg">
            We don't believe in a one-size-fits-all approach. We utilize a diverse range of osteopathic modalities to treat your specific needs.
          </p>
        </div>

        {/* --- Grid Layout --- */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-24">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-secondary/20 transition-all group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-light rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <div className="flex flex-col items-end gap-2">
                   {service.tags.map((tag, tIdx) => (
                     <span key={tIdx} className="text-[10px] uppercase tracking-wide font-semibold bg-gray-50 text-gray-500 px-2 py-1 rounded-md">
                       {tag}
                     </span>
                   ))}
                </div>
              </div>
              
              <h3 className="font-serif text-2xl font-bold text-dark mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              
              <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-secondary font-semibold hover:text-primary transition-colors group/link">
                Book This Service <ArrowRight size={16} className="ml-2 transform group-hover/link:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* --- Pricing Table --- */}
        <div className="max-w-5xl mx-auto mb-24">
            <h3 className="font-serif text-2xl font-bold text-primary mb-10 text-center">Transparent Pricing</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {prices.map((item, idx) => (
                <div key={idx} className={`relative p-6 rounded-xl border ${item.popular ? 'border-secondary bg-secondary/5 shadow-md' : 'border-gray-200 bg-white'}`}>
                  {item.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full">Most Common</span>}
                  <h4 className="font-bold text-dark mb-1">{item.name}</h4>
                  <p className="text-sm text-gray-500 mb-4">{item.duration}</p>
                  <p className="text-3xl font-serif font-bold text-primary mb-6">{item.price}</p>
                  <ul className="space-y-2 mb-6">
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-gray-600">
                        <Check size={12} className="text-secondary" /> {feat}
                      </li>
                    ))}
                  </ul>
                  <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className={`block w-full text-center py-2 rounded-lg text-sm font-semibold transition-colors ${item.popular ? 'bg-secondary text-white hover:bg-secondary/90' : 'bg-gray-100 text-dark hover:bg-gray-200'}`}>
                    Book
                  </a>
                </div>
              ))}
            </div>
        </div>

        {/* --- Services FAQ (Redesigned) --- */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-50 rounded-[40px] p-8 md:p-12">
            <h3 className="font-serif text-2xl font-bold text-primary mb-8 text-center">Service Questions</h3>
            
            <div className="space-y-3">
              {serviceFaqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none hover:bg-gray-50/50 transition-colors"
                  >
                    <span className="font-semibold text-dark text-base">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-secondary shrink-0 ml-4"
                    >
                      <ChevronDown size={20} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-50 mt-1">
                          <div className="pt-4">
                            {faq.answer}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;