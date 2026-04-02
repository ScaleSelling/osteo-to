import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const MassageTherapyPage: React.FC = () => {
  useSEO({
    title: 'Massage Therapy Toronto',
    description: 'Professional massage therapy in Toronto & North York. Our registered therapist provides deep tissue, sports, prenatal, and therapeutic massage for pain relief, injury recovery, and relaxation. Book today.',
    canonical: '/massage-therapy-toronto'
  });

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      "name": "Massage Therapy",
      "alternateName": "Therapeutic Massage",
      "description": "Professional massage therapy for pain relief, injury recovery, stress reduction, and improved mobility at Toronto Osteopathy & Wellness.",
      "medicalSpecialty": "Musculoskeletal",
      "relevantSpecialty": {
        "@type": "MedicalSpecialty",
        "name": "Massage Therapy"
      },
      "provider": {
        "@type": "MedicalBusiness",
        "name": "Toronto Osteopathy & Wellness",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "335 Sheppard Ave E",
          "addressLocality": "North York",
          "addressRegion": "ON",
          "postalCode": "M2N 3B3",
          "addressCountry": "CA"
        },
        "telephone": "+1-647-559-9716",
        "url": "https://osteowellto.com"
      }
    });
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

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
              Hands-On Pain Relief & Recovery
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Massage Therapy <br className="hidden md:block" />
              <span className="text-secondary">in Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Therapeutic massage tailored to your needs — whether you're managing chronic pain,
              recovering from an injury, or seeking deep relaxation and stress relief.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            What Is Massage Therapy & How Does It Work?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Massage therapy is one of the most effective hands-on treatments for relieving pain, reducing
            muscle tension, and promoting overall physical well-being. At Toronto Osteopathy & Wellness in
            North York, our therapeutic massage sessions go far beyond simple relaxation. Each treatment is
            specifically designed to target your areas of concern — whether that's a stiff neck from hours at
            your desk, chronic lower back tightness, post-workout soreness, or tension headaches that won't
            let up.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our approach integrates massage therapy within the broader context of osteopathic care. This means
            your massage therapist works alongside our osteopathic manual practitioner Alok Kumar to ensure
            your treatment plan is comprehensive and addresses the root causes of your discomfort — not just
            the symptoms. By combining soft tissue work with structural assessment, we can identify
            compensatory patterns in your body and help restore balanced, pain-free movement.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Massage therapy works by improving blood circulation to injured or tense tissues, flushing out
            metabolic waste products such as lactic acid, stimulating the lymphatic system, and activating the
            body's parasympathetic nervous system to promote deep relaxation and healing. Regular massage
            sessions have been shown to lower cortisol levels, improve sleep quality, boost immune function,
            and enhance athletic performance — making it a valuable component of any proactive health routine.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Types of Massage We Offer
          </h3>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Deep Tissue Massage', desc: 'Focused pressure on deeper layers of muscle and fascia to release chronic tension, adhesions, and scar tissue. Ideal for persistent back pain, neck stiffness, and shoulder tightness.' },
              { title: 'Sports Massage', desc: 'Targeted techniques designed for athletes and active individuals. Helps prevent injuries, speeds recovery after training, and improves flexibility and range of motion.' },
              { title: 'Therapeutic Relaxation Massage', desc: 'A slower, flowing style of massage that calms the nervous system, reduces stress hormones, and promotes total body relaxation. Perfect for anxiety, insomnia, and general tension.' },
              { title: 'Prenatal Massage', desc: 'Safe, gentle massage adapted for expectant mothers. Relieves pregnancy-related back pain, hip discomfort, swelling, and fatigue while supporting overall well-being.' },
              { title: 'Myofascial Release', desc: 'Sustained pressure applied to fascial restrictions throughout the body to improve mobility, reduce pain, and restore postural alignment.' }
            ].map((technique, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{technique.title}:</span>{' '}
                <span className="text-gray-600">{technique.desc}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Conditions Treated with Massage Therapy
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Chronic back and neck pain',
              'Tension headaches and migraines',
              'Frozen shoulder and rotator cuff issues',
              'Sciatica and piriformis syndrome',
              'Post-surgical rehabilitation',
              'Repetitive strain injuries (RSI)',
              'Fibromyalgia and chronic fatigue',
              'Postural imbalances',
              'Pregnancy-related discomfort',
              'Stress, anxiety, and insomnia'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Why Choose Our Toronto Massage Therapy Clinic?
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At Toronto Osteopathy & Wellness, we pride ourselves on providing a clinical, results-driven
            approach to massage therapy. Every session begins with a brief assessment to understand your
            current concerns, track your progress, and adjust treatment techniques accordingly. We don't
            believe in one-size-fits-all treatments — your body is unique, and your massage should reflect that.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our clinic is conveniently located at 335 Sheppard Ave E in North York, just steps from the
            Sheppard-Yonge subway station. We offer evening and weekend appointments to accommodate your busy
            schedule, and we provide direct billing to most major insurance companies — including Sun Life,
            Manulife, Great-West Life, Green Shield, and more — so you can focus on feeling better without
            worrying about paperwork.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Whether you're looking for relief from a specific injury or simply want to invest in your long-term
            health and wellness, massage therapy at our clinic is a smart, evidence-based choice. Many of our
            patients combine massage with osteopathic manual therapy or craniosacral therapy for even more
            comprehensive results.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-8 text-center">
            Related Conditions & Services
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sports Injuries', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
              { name: 'Craniosacral Therapy', link: '/craniosacral-therapy-toronto' },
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
          <h2 className="font-serif text-3xl font-bold mb-4">Ready to Feel Better?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Book your massage therapy session today and start your journey toward pain-free living.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
              Book Your Massage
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

export default MassageTherapyPage;
