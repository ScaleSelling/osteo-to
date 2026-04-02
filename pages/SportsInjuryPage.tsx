import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const SportsInjuryPage: React.FC = () => {
  useSEO({
    title: 'Sports Injury Treatment',
    description: 'Sports injury treatment in Toronto using osteopathic manual therapy. Recover from sprains, strains, tendinitis, runner\'s knee, and overuse injuries at our North York clinic. Get back to your sport faster.',
    canonical: '/sports-injury-osteopathy-toronto'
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
              Get Back in the Game
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Sports Injury Treatment <br className="hidden md:block" />
              <span className="text-secondary">with Osteopathy</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Expert osteopathic care for athletes and active individuals. Recover faster, 
              prevent re-injury, and optimize your performance.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            Osteopathic Treatment for Sports Injuries
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Whether you're a competitive athlete, weekend warrior, or someone who simply enjoys staying 
            active, sports injuries can be both frustrating and painful. At Toronto Osteopathy & Wellness, 
            we understand the unique demands that physical activity places on your body and specialize in 
            helping you recover effectively while reducing your risk of future injuries.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Osteopathic manual therapy is particularly well-suited for sports injury treatment because it 
            takes a whole-body approach. A knee injury, for example, may actually stem from imbalances in 
            the hip, ankle, or even the lower back. By assessing your entire kinetic chain — the way your 
            joints, muscles, and connective tissues work together during movement — we can identify and 
            treat the true source of your injury, not just the area where you feel pain.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Our practitioner Alok Kumar has experience working with athletes across a range of sports 
            and fitness activities. From running and cycling to hockey, basketball, tennis, and strength 
            training, we tailor our treatment approach to your specific sport, injury type, and recovery goals.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Common Sports Injuries We Treat
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Muscle strains and tears',
              'Ligament sprains',
              'Tendinitis and tendinopathy',
              'Runner\'s knee (patellofemoral syndrome)',
              'IT band syndrome',
              'Shin splints',
              'Rotator cuff injuries',
              'Tennis and golfer\'s elbow',
              'Ankle sprains',
              'Plantar fasciitis',
              'Groin strains',
              'Hamstring injuries'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Our Three-Phase Approach
          </h3>
          <div className="space-y-6 mb-8">
            {[
              {
                phase: 'Phase 1: Acute Recovery',
                desc: 'In the initial phase, our focus is on reducing pain, swelling, and inflammation. We use gentle osteopathic techniques to improve circulation to the injured area, reduce muscular guarding, and create the optimal environment for tissue healing. We also assess for compensatory patterns that may have developed as your body adapted to the injury.'
              },
              {
                phase: 'Phase 2: Rehabilitation & Restoration',
                desc: 'As your injury begins to heal, we work to restore full range of motion, rebuild strength, and address any biomechanical imbalances that contributed to the injury. This phase combines hands-on treatment with guided exercises and movement re-education to ensure your body heals correctly and symmetrically.'
              },
              {
                phase: 'Phase 3: Performance & Prevention',
                desc: 'Once you\'ve recovered, we focus on optimizing your body mechanics for your specific sport. This includes addressing any remaining restrictions, improving joint mobility and tissue flexibility, and providing sport-specific guidance to help you perform at your best while minimizing your risk of re-injury.'
              }
            ].map((phase, i) => (
              <div key={i} className="bg-cream rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Activity className="text-secondary" size={24} />
                  <h4 className="font-serif text-lg font-bold text-dark">{phase.phase}</h4>
                </div>
                <p className="text-gray-600 leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Why Athletes Choose Osteopathy
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Unlike treatments that focus solely on the site of pain, osteopathic manual therapy considers 
            the biomechanical relationships throughout your entire body. This means we don't just treat 
            your injury — we identify and correct the underlying imbalances that caused it. This comprehensive 
            approach leads to more complete recovery, better athletic performance, and a significantly reduced 
            risk of re-injury.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Many professional and amateur athletes include osteopathic treatment as part of their regular 
            training regimen, using it proactively for injury prevention, recovery optimization, and 
            performance enhancement. Regular osteopathic maintenance can help keep your body in peak 
            condition and catch potential problems before they become injuries.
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
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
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
            <Link to="/blog/how-many-osteopathy-sessions-do-you-need-for-frozen-shoulder-a-realistic-timeline-2" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">How Many Osteopathy Sessions Do You Need for Frozen Shoulder?</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Get Back to Doing What You Love</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Expert sports injury treatment to help you recover faster and perform better.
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

export default SportsInjuryPage;
