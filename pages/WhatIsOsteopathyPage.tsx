import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const WhatIsOsteopathyPage: React.FC = () => {
  useSEO({
    title: 'What Is Osteopathy?',
    description: 'Learn what osteopathy is, how it works, and who it helps. Discover the benefits of osteopathic manual therapy, what to expect during your first visit, and how it differs from chiropractic and physiotherapy.',
    canonical: '/what-is-osteopathy'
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-4 block">
              Understanding Osteopathy
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              What Is <br className="hidden md:block" />
              <span className="text-secondary">Osteopathy?</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              A complete guide to osteopathic manual therapy — how it works, what it treats, 
              and why thousands of Canadians trust it for pain relief and whole-body wellness.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            Osteopathy Explained: A Whole-Body Approach to Health
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Osteopathy is a form of manual healthcare that focuses on diagnosing, treating, and preventing 
            musculoskeletal disorders through hands-on techniques. Founded in the late 19th century by 
            Dr. Andrew Taylor Still, osteopathy is built on the principle that the body functions as an 
            integrated whole — and that structure and function are deeply interrelated. When the body's 
            framework of bones, muscles, ligaments, and connective tissue is properly aligned and mobile, 
            the body has an inherent ability to heal itself.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            In Canada, osteopathic manual practitioners are trained professionals who use their hands to 
            assess, diagnose, and treat a wide range of conditions. Unlike approaches that focus solely on 
            the site of pain, osteopathy examines the entire body to find the root cause of your symptoms. 
            For example, chronic headaches may stem from tension in the neck, which may in turn be related 
            to a restriction in the thoracic spine or pelvis. By addressing these underlying imbalances, 
            osteopathic treatment provides lasting relief rather than temporary symptom management.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            At Toronto Osteopathy & Wellness, our registered osteopathic manual practitioner Alok Kumar 
            combines years of clinical experience with a deep understanding of anatomy and physiology to 
            provide personalized care. Every treatment plan is tailored to your unique body, lifestyle, 
            and health goals — whether you're recovering from an injury, managing chronic pain, or simply 
            looking to optimize your physical well-being.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Core Principles of Osteopathy
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'The body is a unit — all systems are interconnected',
              'Structure and function are reciprocally related',
              'The body has self-healing and self-regulating mechanisms',
              'Rational treatment is based on understanding these principles'
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-cream rounded-lg p-4">
                <CheckCircle className="text-secondary flex-shrink-0 mt-0.5" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            Techniques Used in Osteopathic Treatment
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Osteopathic manual practitioners employ a wide variety of gentle, hands-on techniques. The 
            specific methods used during your session depend on your condition, your body's response, and 
            your comfort level. Here are the primary techniques we use at our Toronto clinic:
          </p>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Soft Tissue Manipulation', desc: 'Rhythmic stretching, pressure, and traction applied to muscles, tendons, and fascia to release tension, improve circulation, and reduce pain.' },
              { title: 'Myofascial Release', desc: 'Sustained pressure applied to the connective tissue (fascia) to eliminate restrictions, restore motion, and relieve pain throughout the body.' },
              { title: 'Joint Mobilization', desc: 'Gentle, controlled movements applied to joints to improve range of motion, reduce stiffness, and restore normal joint mechanics.' },
              { title: 'Craniosacral Therapy', desc: 'An ultra-gentle technique that works with the subtle rhythms of the craniosacral system to relieve tension in the central nervous system and promote deep relaxation and healing.' },
              { title: 'Visceral Manipulation', desc: 'Gentle manipulation of internal organs to improve their mobility and function, which can positively impact the musculoskeletal system through fascial connections.' },
              { title: 'Muscle Energy Techniques', desc: 'The practitioner guides you through specific muscle contractions against gentle resistance to improve joint mobility and correct positional faults.' }
            ].map((technique, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{technique.title}:</span>{' '}
                <span className="text-gray-600">{technique.desc}</span>
              </li>
            ))}
          </ul>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            What Does Osteopathy Treat?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Osteopathy is effective for a broad range of conditions affecting the musculoskeletal, nervous, 
            circulatory, and digestive systems. People of all ages — from newborns to seniors — can benefit 
            from osteopathic care. Common conditions treated include:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Back pain (lower and upper)',
              'Neck pain and stiffness',
              'Headaches and migraines',
              'Sciatica and nerve pain',
              'TMJ and jaw pain',
              'Sports injuries and strains',
              'Repetitive strain injuries',
              'Postural imbalances',
              'Pregnancy-related discomfort',
              'Digestive issues',
              'Stress and tension',
              'Joint pain and arthritis'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            What to Expect During Your First Visit
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Your first osteopathic appointment typically lasts 60 minutes. It begins with a detailed health 
            history intake where your practitioner will ask about your symptoms, medical history, lifestyle, 
            occupation, and any previous injuries or surgeries. This conversation helps build a complete 
            picture of your health.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Next, your osteopath will perform a thorough physical assessment. This may include observing your 
            posture, evaluating your range of motion, and using their hands to palpate (feel) your tissues for 
            areas of restriction, tension, or imbalance. This hands-on evaluation is what makes osteopathy 
            unique — your practitioner can detect subtle changes in tissue texture, temperature, and mobility 
            that imaging or other tests might miss.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Based on their findings, your osteopath will explain their assessment, discuss a treatment plan, 
            and begin treatment during that same visit. Most patients find osteopathic treatment deeply 
            relaxing. You may feel some mild soreness in the day or two following treatment, similar to what 
            you might feel after exercise — this is a normal response as your body adjusts.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Follow-up visits are typically shorter (30–45 minutes) and focus on continuing treatment and 
            tracking your progress. The number of sessions needed varies depending on your condition, but 
            many patients notice improvement within two to four visits.
          </p>

          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            Who Can Benefit from Osteopathy?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Osteopathy is suitable for people of all ages and activity levels. Whether you're a desk worker 
            dealing with chronic neck stiffness, an athlete recovering from a sports injury, a new parent 
            experiencing postpartum pain, or a senior looking to maintain mobility and independence — 
            osteopathic treatment can help. It is gentle enough for infants and elderly patients, yet 
            effective enough for high-performance athletes.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Many patients seek osteopathic care not only for pain relief but also for prevention and wellness 
            maintenance. Regular treatments can help identify and correct minor imbalances before they become 
            significant problems, keeping your body functioning at its best.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-8 text-center">
            Explore Our Treatment Pages
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sports Injury Rehab', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
              { name: 'TMJ / Jaw Pain', link: '/tmj-treatment-toronto' },
              { name: 'All Services', link: '/services' },
            ].map((item, i) => (
              <Link
                key={i}
                to={item.link}
                className="flex items-center justify-between bg-white rounded-lg p-5 hover:bg-primary hover:text-white transition-colors group shadow-sm"
              >
                <span className="font-medium">{item.name}</span>
                <ArrowRight size={18} className="text-secondary group-hover:text-white transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-2xl font-bold text-dark mb-6 text-center">Visit Our Clinic</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg mb-8">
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
          <div className="text-center text-gray-600">
            <p className="font-semibold text-dark">335 Sheppard Ave E, North York, ON M2N 3B3</p>
            <p>Wed–Thu: 11 AM – 7 PM | Fri: 4 PM – 7 PM | Sun: 10 AM – 5 PM</p>
            <a href="tel:+16475599716" className="inline-flex items-center gap-2 text-primary font-semibold mt-2 hover:text-secondary transition-colors">
              <Phone size={18} /> (647) 559-9716
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Ready to Experience Osteopathy?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Book your first assessment and discover how osteopathic manual therapy can help you feel better, move better, and live better.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
              Book Your Assessment
            </a>
            <Link
              to="/faq"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              Read Our FAQ
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default WhatIsOsteopathyPage;
