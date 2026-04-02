import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const CraniosacralTherapyPage: React.FC = () => {
  useSEO({
    title: 'Craniosacral Therapy Toronto',
    description: 'Gentle craniosacral therapy in Toronto & North York. Effective for migraines, TMJ pain, concussions, stress, and nervous system disorders. Registered osteopath with evening & weekend hours.',
    canonical: '/craniosacral-therapy-toronto'
  });

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      "name": "Craniosacral Therapy",
      "alternateName": "CST",
      "description": "Gentle craniosacral therapy for migraines, TMJ pain, concussions, stress, and nervous system regulation at Toronto Osteopathy & Wellness.",
      "medicalSpecialty": "Musculoskeletal",
      "relevantSpecialty": {
        "@type": "MedicalSpecialty",
        "name": "Osteopathic Manual Therapy"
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
              Gentle Nervous System Therapy
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Craniosacral Therapy <br className="hidden md:block" />
              <span className="text-secondary">in Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              A gentle, powerful hands-on therapy that works with your central nervous system to relieve
              pain, reduce stress, and restore balance throughout your body.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            What Is Craniosacral Therapy?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Craniosacral therapy (CST) is a subtle, hands-on technique that focuses on the craniosacral
            system — the membranes and cerebrospinal fluid that surround and protect the brain and spinal
            cord. Using extremely light touch, typically no more than the weight of a nickel, a trained
            practitioner evaluates and releases restrictions in this system to improve the functioning of the
            central nervous system and promote the body's natural healing processes.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At Toronto Osteopathy & Wellness in North York, craniosacral therapy is a core part of our
            osteopathic treatment approach. Our registered osteopathic manual practitioner Alok Kumar has
            extensive training in craniosacral techniques and uses them to address a wide range of conditions
            — from chronic migraines and TMJ disorders to post-concussion syndrome, anxiety, and
            stress-related tension that doesn't respond to conventional treatment.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Unlike more forceful manual therapies, craniosacral therapy is exceptionally gentle. This makes
            it suitable for patients of all ages and conditions, including infants, elderly patients, and
            individuals recovering from acute injuries or surgery. Many patients describe the experience as
            deeply relaxing, and it's common to feel a profound sense of calm and well-being both during and
            after treatment. Despite its gentleness, CST produces measurable results — reducing pain levels,
            improving sleep quality, decreasing anxiety, and enhancing overall neurological function.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            How Does Craniosacral Therapy Work?
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            The craniosacral system has its own rhythmic motion, similar to a breathing pattern, caused by
            the production and reabsorption of cerebrospinal fluid. When this rhythm is disrupted by injury,
            stress, or structural imbalances, it can lead to pain, dysfunction, and diminished health. During
            a craniosacral therapy session, your practitioner palpates this subtle rhythm at various points on
            your body — including your skull, sacrum, spine, and feet — to identify areas of restriction or
            imbalance.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Through gentle sustained pressure and positional release techniques, the practitioner encourages
            the body to self-correct these restrictions. This process releases tension held deep within the
            tissues, improves cerebrospinal fluid flow, reduces compression on cranial nerves, and helps
            regulate the autonomic nervous system — shifting the body from a stressed "fight or flight" state
            into a healing "rest and digest" mode.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Conditions Treated with Craniosacral Therapy
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Chronic migraines and headaches',
              'TMJ / jaw pain and dysfunction',
              'Post-concussion syndrome',
              'Neck and back pain',
              'Stress, anxiety, and insomnia',
              'Tinnitus (ringing in ears)',
              'Chronic fatigue syndrome',
              'Fibromyalgia',
              'Infant colic and feeding difficulties',
              'Sinus congestion and pressure'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            What to Expect During Your Session
          </h3>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Initial Assessment', desc: 'We begin by discussing your health history, current symptoms, and treatment goals to tailor the session to your specific needs.' },
              { title: 'Gentle Hands-On Treatment', desc: 'You remain fully clothed while the practitioner places their hands lightly on various areas of your body, listening to the craniosacral rhythm and releasing restrictions.' },
              { title: 'Deep Relaxation', desc: 'Most patients experience a profound sense of calm during treatment. Some feel gentle pulsations, warmth, or softening of tension in the body.' },
              { title: 'Post-Treatment Guidance', desc: 'After your session, we provide recommendations for self-care, hydration, and any complementary exercises to maximize your results.' }
            ].map((step, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{step.title}:</span>{' '}
                <span className="text-gray-600">{step.desc}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Why Choose Our Clinic for Craniosacral Therapy?
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our North York clinic at 335 Sheppard Ave E offers craniosacral therapy as part of an integrated
            osteopathic approach. Rather than treating CST as an isolated technique, we combine it with other
            manual therapies — including visceral manipulation, myofascial release, and joint mobilization —
            to provide comprehensive, whole-body care that addresses the full picture of your health.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We accept direct billing from most major insurance providers and offer flexible scheduling with
            evening and weekend appointments available. Whether you're dealing with chronic pain that hasn't
            responded to other treatments or simply looking for a deeply restorative therapy to support your
            overall wellness, craniosacral therapy at Toronto Osteopathy & Wellness may be the missing piece
            in your healthcare plan.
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
              { name: 'TMJ / Jaw Pain Treatment', link: '/tmj-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Massage Therapy', link: '/massage-therapy-toronto' },
              { name: 'Visceral Manipulation', link: '/visceral-manipulation-toronto' },
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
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
          <h2 className="font-serif text-3xl font-bold mb-4">Experience the Healing Power of Craniosacral Therapy</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Gentle, effective, and deeply restorative. Book your craniosacral therapy session today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
              Book Your Session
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

export default CraniosacralTherapyPage;
