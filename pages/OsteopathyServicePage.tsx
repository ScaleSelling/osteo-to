import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const OsteopathyServicePage: React.FC = () => {
  useSEO({
    title: 'Osteopathic Manual Therapy',
    description: 'Expert osteopathic manual therapy in Toronto. Hands-on assessment and treatment for back pain, neck pain, headaches, sciatica, and joint dysfunction. Direct insurance billing at our North York clinic.',
    canonical: '/services/osteopathy'
  });

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      "name": "Osteopathic Manual Therapy",
      "alternateName": "Osteopathic Manual Practice",
      "description": "Hands-on assessment and treatment of the musculoskeletal system using osteopathic techniques including soft tissue therapy, joint mobilization, craniosacral therapy, and visceral manipulation.",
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
        "url": "https://osteowellto.com/services/osteopathy"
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
              Whole-Body Assessment & Treatment
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Osteopathic Manual <br className="hidden md:block" />
              <span className="text-secondary">Therapy in Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              A hands-on approach to diagnosing and treating the root cause of your pain —
              not just managing symptoms. Personalized care for lasting results.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            What Is Osteopathic Manual Therapy?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Osteopathic manual therapy is a specialized form of hands-on healthcare that focuses on
            diagnosing, treating, and preventing musculoskeletal disorders through manual assessment and
            treatment of the body's structure. Unlike conventional approaches that may rely primarily on
            medication or imaging, osteopathic manual practitioners use their hands as their primary
            diagnostic and therapeutic tool — palpating tissues, assessing joint mobility, and identifying
            areas of restriction, tension, or dysfunction throughout the entire body.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At Toronto Osteopathy & Wellness, our founder Alok Kumar brings extensive training in
            osteopathic principles and techniques to every patient encounter. Each session begins with a
            thorough assessment of your posture, movement patterns, and tissue quality. This whole-body
            evaluation allows us to identify not only the area where you feel pain, but also the underlying
            compensatory patterns and structural imbalances that may be contributing to your condition. A
            sore lower back, for example, may be connected to restricted hip mobility, tight diaphragm
            tension, or even an old ankle injury that altered your gait pattern years ago.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Osteopathic manual therapy is rooted in four foundational principles established by Dr. Andrew
            Taylor Still in 1874: the body is a unit; structure and function are interrelated; the body
            possesses self-healing mechanisms; and rational treatment is based on these principles. These
            guiding ideas mean that every treatment at our clinic considers your body as an interconnected
            whole — not a collection of isolated symptoms.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Techniques Used in Osteopathic Treatment
          </h3>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Soft Tissue Therapy', desc: 'Precise manual techniques applied to muscles, fascia, and ligaments to release tension, improve circulation, reduce adhesions, and restore normal tissue mobility. Different from general massage in its diagnostic specificity and integration with structural assessment.' },
              { title: 'Joint Mobilization & Articulation', desc: 'Gentle, rhythmic movements applied to joints to restore their natural range of motion. Particularly effective for stiff necks, frozen shoulders, restricted spinal segments, and hip or knee limitations.' },
              { title: 'Myofascial Release', desc: 'Sustained pressure and stretching applied to the fascial system — the connective tissue web that surrounds every muscle, organ, and bone. Fascia can become restricted after injury, surgery, or prolonged poor posture, creating pain and movement limitations far from the original site of injury.' },
              { title: 'Craniosacral Therapy', desc: 'An extremely gentle technique that works with the rhythmic movement of cerebrospinal fluid surrounding the brain and spinal cord. Effective for migraines, concussion recovery, TMJ disorders, and stress-related conditions.' },
              { title: 'Visceral Manipulation', desc: 'Gentle techniques addressing the connective tissue around internal organs. Organ mobility restrictions can contribute to back pain, digestive issues, and postural dysfunction. This technique helps restore normal organ movement and its relationship to the musculoskeletal system.' },
              { title: 'Muscle Energy Technique (MET)', desc: 'A collaborative technique where you gently contract specific muscles against the practitioner\'s resistance. This engages your body\'s own neuromuscular reflexes to lengthen tight muscles and reposition joints — making corrections that last longer than passive stretching alone.' }
            ].map((technique, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{technique.title}:</span>{' '}
                <span className="text-gray-600">{technique.desc}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Conditions We Treat with Osteopathic Manual Therapy
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Osteopathic manual therapy is effective for a wide range of acute and chronic conditions.
            Because of its whole-body approach, many patients find relief from issues that haven't
            responded to other treatments. Common conditions we treat include:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Chronic lower back pain',
              'Neck pain and cervicogenic headaches',
              'Sciatica and radiating leg pain',
              'TMJ disorders and jaw pain',
              'Frozen shoulder and rotator cuff injuries',
              'Sports injuries and overuse syndromes',
              'Post-surgical rehabilitation',
              'Pregnancy-related pain',
              'Postural dysfunction and scoliosis',
              'Repetitive strain injuries',
              'Concussion and post-concussion syndrome',
              'Digestive issues related to tension'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            What to Expect During Your First Visit
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Your initial appointment at Toronto Osteopathy & Wellness typically lasts 60 minutes. It
            begins with a detailed health history discussion covering your current concerns, past injuries
            and surgeries, lifestyle factors, and treatment goals. Alok will then perform a comprehensive
            physical assessment — observing your posture, testing joint ranges of motion, and using
            palpation to evaluate tissue quality throughout your body.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Based on these findings, you'll receive a clear explanation of what we've identified, how it
            connects to your symptoms, and a recommended treatment plan. Treatment typically begins during
            the first visit, so you'll leave with both understanding and relief. Follow-up sessions are
            usually 45 minutes and focus on progressing your treatment, reassessing your body's response,
            and adjusting techniques as needed.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Many patients notice improvement within the first one to three sessions, though chronic or
            complex conditions may require a longer course of care. We always work at your pace and within
            your comfort level — osteopathic treatment should never be painful. Our goal is to help your
            body's own healing mechanisms work more effectively, creating changes that are sustainable and
            long-lasting.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            How Osteopathy Differs from Other Manual Therapies
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            While osteopathic manual therapy shares some techniques with physiotherapy, chiropractic, and
            massage therapy, its distinguishing feature is the emphasis on whole-body assessment and
            treatment. Rather than focusing exclusively on the area of pain, osteopathic practitioners
            trace the biomechanical chain to find the root cause. A patient presenting with knee pain, for
            instance, may have the primary dysfunction in their pelvis or foot — and treating only the
            knee would provide temporary relief at best.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Osteopathic treatment also integrates multiple technique modalities within a single session.
            Your practitioner may combine soft tissue work, joint mobilization, craniosacral techniques,
            and visceral manipulation in one treatment — selecting the approach that best suits your
            body's needs that day. This flexibility allows for highly individualized care that evolves
            with you as your body responds and changes over time.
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
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
              { name: 'TMJ Treatment', link: '/tmj-treatment-toronto' },
              { name: 'Sports Injury Treatment', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Craniosacral Therapy', link: '/craniosacral-therapy-toronto' },
              { name: 'Massage Therapy', link: '/massage-therapy-toronto' },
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
          <h2 className="font-serif text-3xl font-bold mb-4">Ready to Address the Root Cause?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Book your osteopathic assessment today and take the first step toward lasting pain relief.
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

export default OsteopathyServicePage;
