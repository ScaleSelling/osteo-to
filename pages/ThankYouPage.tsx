import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const ThankYouPage: React.FC = () => {
  useSEO({
    title: 'Appointment Confirmed',
    description: 'Your appointment at Toronto Osteopathy & Wellness has been confirmed. Find directions, clinic hours, and what to expect at your first visit.',
    canonical: '/thank-you'
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <section className="relative bg-primary text-white pt-40 md:pt-48 pb-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-20" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <CheckCircle className="mx-auto text-secondary" size={80} strokeWidth={1.5} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Appointment <span className="text-secondary">Confirmed!</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Thank you for booking with Toronto Osteopathy & Wellness. 
              We look forward to helping you on your path to recovery and wellness.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-cream rounded-2xl p-8 md:p-10 mb-12">
            <h2 className="font-serif text-2xl font-bold text-dark mb-6">What to Expect</h2>
            <div className="space-y-4">
              {[
                'You will receive a confirmation email shortly with your appointment details.',
                'Please arrive 10 minutes early to complete any intake forms.',
                'Wear comfortable, loose-fitting clothing to your appointment.',
                'Bring your insurance card if you plan to use direct billing.',
                'If you need to reschedule, please give us at least 24 hours notice.'
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-secondary flex-shrink-0 mt-0.5" size={20} />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm text-center">
              <MapPin className="mx-auto text-secondary mb-3" size={28} />
              <h3 className="font-serif font-bold text-dark mb-2">Our Location</h3>
              <p className="text-gray-600 text-sm">335 Sheppard Ave E</p>
              <p className="text-gray-600 text-sm">North York, ON M2N 3B3</p>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm text-center">
              <Phone className="mx-auto text-secondary mb-3" size={28} />
              <h3 className="font-serif font-bold text-dark mb-2">Questions?</h3>
              <a href="tel:+16475599716" className="text-primary font-semibold hover:text-secondary transition-colors">
                (647) 559-9716
              </a>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm text-center">
              <Clock className="mx-auto text-secondary mb-3" size={28} />
              <h3 className="font-serif font-bold text-dark mb-2">Clinic Hours</h3>
              <p className="text-gray-600 text-sm">Wed–Thu: 11 AM – 7 PM</p>
              <p className="text-gray-600 text-sm">Fri: 4 PM – 7 PM</p>
              <p className="text-gray-600 text-sm">Sun: 10 AM – 5 PM</p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg mb-12">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.6892899!2d-79.4106!3d43.7615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2d4f8c45a7e7%3A0x1234567890abcdef!2s335+Sheppard+Ave+E%2C+North+York%2C+ON+M2N+3B3!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Toronto Osteopathy & Wellness Location"
            />
          </div>

          <div className="text-center">
            <h3 className="font-serif text-xl font-bold text-dark mb-4">While You Wait, Explore Our Resources</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/blog"
                className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Read Our Blog <ArrowRight size={18} />
              </Link>
              <Link
                to="/services"
                className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
              >
                View Our Services <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default ThankYouPage;
