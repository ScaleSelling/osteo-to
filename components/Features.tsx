import React from 'react';
import { Baby, Users, ShieldCheck, Activity, Heart, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Baby size={32} />,
    title: "Infant & Pediatric Care",
    description: "Gentle osteopathic techniques to improve latching, movement patterns, digestive function, and sleep."
  },
  {
    icon: <Users size={32} />,
    title: "Family Focused",
    description: "We treat every member of the family, supporting growth, pregnancy, and active aging."
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Insurance Covered",
    description: "Our services are recognized and covered by most major extended health care plans."
  },
  {
    icon: <Activity size={32} />,
    title: "Pain Management",
    description: "Effective treatment for various types of muscle & joint pain, migraines, headaches & TMJ issues, digestive problems and other chronic conditions."
  },
  {
    icon: <Heart size={32} />,
    title: "Holistic Approach",
    description: "We don't just treat symptoms; we look for the root cause to ensure long-term wellness."
  },
  {
    icon: <Clock size={32} />,
    title: "Extended Hours",
    description: "Flexible evening and weekend appointments to fit your busy family schedule."
  }
];

const Features: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
            Why Choose Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">
            Specialized Care for Every Stage of Life
          </h2>
          <p className="text-gray-600">
            Our osteopathic practitioners use a refined sense of touch to identify and treat structural imbalances, helping your body heal itself naturally.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="p-8 rounded-2xl bg-light border border-gray-100 shadow-sm hover:shadow-xl hover:border-secondary/30 transition-all group cursor-default"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-primary mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-dark mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;