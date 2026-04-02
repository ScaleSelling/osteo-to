import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const NeckPainPage: React.FC = () => {
  useSEO({
    title: 'Neck Pain Treatment Toronto',
    description: 'Expert neck pain and headache treatment in Toronto. Our osteopathic manual therapy treats cervical tension, migraines, tension headaches, whiplash, and tech neck at our North York clinic.',
    canonical: '/neck-pain-treatment-toronto'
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
              Gentle, Effective Relief
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Neck Pain & Headache <br className="hidden md:block" />
              <span className="text-secondary">Treatment in Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Find lasting relief from neck pain, tension headaches, and migraines through 
              skilled osteopathic manual therapy — without medication.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            How Osteopathy Treats Neck Pain & Headaches
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Neck pain and headaches are among the most common complaints we see at Toronto Osteopathy & 
            Wellness. In today's digital world, hours spent at desks, looking at screens, and hunched over 
            phones create chronic tension patterns in the neck and upper back that can lead to persistent 
            pain, reduced range of motion, and debilitating headaches.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            The cervical spine is one of the most mobile — and most vulnerable — regions of your body. It 
            supports the weight of your head (approximately 10–12 pounds), houses critical blood vessels and 
            nerves, and connects to muscles that span from your skull down to your shoulders and upper back. 
            When any of these structures become compromised through injury, poor posture, stress, or 
            repetitive strain, the result is often pain that can radiate into the shoulders, arms, and head.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Osteopathic manual therapy addresses neck pain and headaches by restoring proper alignment and 
            mobility to the cervical vertebrae, releasing tension in the muscles and fascia of the neck and 
            shoulders, improving blood flow to the head and neck, and reducing nerve irritation. Our 
            practitioner Alok Kumar uses a combination of gentle techniques that are safe, effective, and 
            tailored to your specific condition.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Conditions We Treat
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Tension headaches',
              'Cervicogenic headaches',
              'Migraines',
              'Whiplash injuries',
              'Tech neck / text neck',
              'Cervical disc problems',
              'Neck stiffness and reduced mobility',
              'Pinched nerves in the neck',
              'Shoulder and arm pain from neck issues',
              'TMJ-related neck pain'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            The Connection Between Neck Pain and Headaches
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Many people don't realize that their headaches actually originate in the neck. Cervicogenic 
            headaches — headaches caused by problems in the cervical spine — are frequently misdiagnosed as 
            tension headaches or migraines. These headaches typically begin as a dull ache at the base of 
            the skull and can radiate to the forehead, temples, or behind the eyes.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Tight suboccipital muscles, restricted upper cervical joints, and irritated nerves in the neck 
            are common culprits. Osteopathic treatment specifically targets these areas using gentle 
            mobilization, soft tissue techniques, and craniosacral therapy to relieve the underlying 
            mechanical causes of your headaches.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Even true migraines can benefit from osteopathic care. By reducing overall muscular tension, 
            improving cranial circulation, and addressing fascial restrictions, many migraine sufferers 
            experience a significant reduction in the frequency and severity of their episodes.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Our Treatment Approach
          </h3>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Cervical Mobilization', desc: 'Gentle, precise movements to restore proper motion to restricted neck joints and reduce nerve irritation.' },
              { title: 'Suboccipital Release', desc: 'Targeted treatment of the small muscles at the base of the skull that are often responsible for headaches.' },
              { title: 'Craniosacral Therapy', desc: 'Ultra-gentle technique that works with the cranial rhythm to release deep tension patterns and reduce headache frequency.' },
              { title: 'Myofascial Release', desc: 'Releasing tension in the fascia of the neck, shoulders, and upper back to improve mobility and reduce pain referral patterns.' },
              { title: 'Ergonomic Guidance', desc: 'Practical advice on workstation setup, sleeping positions, and daily habits to prevent neck pain recurrence.' }
            ].map((technique, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{technique.title}:</span>{' '}
                <span className="text-gray-600">{technique.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-8 text-center">
            Related Conditions
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
              { name: 'TMJ / Jaw Pain', link: '/tmj-treatment-toronto' },
              { name: 'Sports Injuries', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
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
            <Link to="/blog/gentle-osteopathy-tips-fix-tech-neck-pain" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">Gentle Osteopathy Tips to Fix Tech Neck &amp; Neck Pain</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Stop Living With Neck Pain</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Expert osteopathic care for neck pain and headaches. Book your consultation today.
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

export default NeckPainPage;
