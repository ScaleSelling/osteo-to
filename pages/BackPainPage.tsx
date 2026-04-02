import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const BackPainPage: React.FC = () => {
  useSEO({
    title: 'Back Pain Treatment Toronto',
    description: 'Effective back pain treatment in Toronto using osteopathic manual therapy. Our North York clinic treats lower back pain, herniated discs, muscle spasms, and chronic back problems without surgery or medication.',
    canonical: '/back-pain-treatment-toronto'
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
              Expert Manual Therapy
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Back Pain Treatment <br className="hidden md:block" />
              <span className="text-secondary">in Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Get lasting relief from back pain with hands-on osteopathic treatment that addresses 
              the root cause — not just the symptoms.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            Understanding Back Pain & How Osteopathy Helps
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Back pain is one of the most common reasons Canadians seek healthcare, affecting approximately 
            80% of adults at some point in their lives. Whether it's a dull, persistent ache in your lower 
            back or sharp, debilitating pain that radiates down your leg, back pain can severely impact your 
            quality of life — making it difficult to work, sleep, exercise, or even perform simple daily tasks.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At Toronto Osteopathy & Wellness, we take a different approach to back pain treatment. Rather than 
            relying solely on pain medication or recommending immediate surgery, our osteopathic manual 
            practitioner Alok Kumar uses skilled hands-on techniques to assess your spine, pelvis, and 
            surrounding soft tissues. By understanding how your body moves and where restrictions exist, 
            we can develop a targeted treatment plan that restores proper alignment, reduces inflammation, 
            and promotes natural healing.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Osteopathic manual therapy works by improving blood flow to damaged tissues, releasing tension 
            in muscles and fascia, restoring joint mobility, and rebalancing the body's structural framework. 
            Many patients experience significant relief within just a few sessions, and our goal is always 
            to provide you with lasting results — not temporary fixes.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Types of Back Pain We Treat
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Lower back pain (lumbar)',
              'Upper back pain (thoracic)',
              'Herniated or bulging discs',
              'Muscle spasms and strains',
              'Degenerative disc disease',
              'Facet joint syndrome',
              'SI joint dysfunction',
              'Postural back pain',
              'Pregnancy-related back pain',
              'Work-related back injuries'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Our Approach to Back Pain Treatment
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Your first visit begins with a thorough assessment. We'll discuss your medical history, the 
            nature and duration of your pain, lifestyle factors, and any previous treatments you've tried. 
            Then, through careful hands-on examination, we evaluate your spinal mobility, muscle tone, 
            posture, and overall body mechanics.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Treatment may include a combination of osteopathic techniques tailored to your specific condition:
          </p>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Myofascial Release', desc: 'Gently releasing tension in the fascia and muscles surrounding your spine to reduce pain and improve mobility.' },
              { title: 'Joint Mobilization', desc: 'Restoring proper movement to restricted spinal joints using precise, controlled techniques.' },
              { title: 'Craniosacral Therapy', desc: 'A gentle technique that works with the body\'s central nervous system to reduce tension and promote healing.' },
              { title: 'Visceral Manipulation', desc: 'Addressing organ mobility that may be contributing to back pain through fascial connections.' },
              { title: 'Postural Education', desc: 'Teaching you proper body mechanics and exercises to prevent recurrence of back pain.' }
            ].map((technique, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{technique.title}:</span>{' '}
                <span className="text-gray-600">{technique.desc}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            When to See an Osteopath for Back Pain
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            You should consider osteopathic treatment if your back pain has persisted for more than a few days, 
            if it's interfering with your daily activities, if you've tried rest and over-the-counter medication 
            without improvement, or if your pain is recurring. Early intervention often leads to faster recovery 
            and can prevent acute back pain from becoming a chronic condition.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Our clinic also works collaboratively with your family doctor, physiotherapist, or other healthcare 
            providers to ensure a comprehensive approach to your care. We believe in evidence-based practice 
            and will always refer you for imaging or specialist consultation if warranted.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-8 text-center">
            Related Conditions
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: 'Sciatica & Leg Pain', link: '/sciatica-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sports Injuries', link: '/sports-injury-osteopathy-toronto' },
              { name: 'TMJ / Jaw Pain', link: '/tmj-treatment-toronto' },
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

      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold text-secondary uppercase tracking-widest text-center mb-5">From Our Blog</p>
          <div className="space-y-3">
            <Link to="/blog/why-your-lower-back-hurts-when-you-sit-all-day-tips-fixes" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">Why Your Lower Back Hurts When You Sit All Day (Tips &amp; Fixes)</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Don't Let Back Pain Hold You Back</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Take the first step toward a pain-free life. Book your assessment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
              Book Your Assessment
            </a>
            <Link
              to="/services"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default BackPainPage;
