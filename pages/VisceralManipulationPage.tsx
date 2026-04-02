import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const VisceralManipulationPage: React.FC = () => {
  useSEO({
    title: 'Visceral Manipulation Toronto',
    description: 'Visceral manipulation therapy in Toronto & North York. Specialized osteopathic technique for digestive issues, chronic back pain, pelvic dysfunction, and post-surgical adhesions. Book your assessment.',
    canonical: '/visceral-manipulation-toronto'
  });

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      "name": "Visceral Manipulation",
      "alternateName": "Visceral Osteopathy",
      "description": "Specialized visceral manipulation therapy addressing organ mobility and its effects on the musculoskeletal system at Toronto Osteopathy & Wellness.",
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
              Advanced Osteopathic Technique
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Visceral Manipulation <br className="hidden md:block" />
              <span className="text-secondary">in Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              A specialized hands-on therapy that addresses organ mobility and fascial restrictions to
              resolve chronic pain, digestive dysfunction, and structural imbalances.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            What Is Visceral Manipulation?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Visceral manipulation is a specialized form of osteopathic manual therapy that focuses on the
            internal organs — the viscera — and the connective tissue (fascia) that surrounds, supports, and
            connects them to the rest of the body. Developed by French osteopath Jean-Pierre Barral, this
            gentle technique recognizes that the organs are not static structures. They have their own
            inherent motion and mobility, and when this movement becomes restricted due to surgery, infection,
            inflammation, poor posture, or emotional stress, it can lead to pain and dysfunction — not only
            in the organs themselves but throughout the entire musculoskeletal system.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At Toronto Osteopathy & Wellness in North York, our registered osteopathic manual practitioner
            Alok Kumar incorporates visceral manipulation as a key component of comprehensive osteopathic
            care. This approach is especially valuable for patients whose chronic pain or musculoskeletal
            issues have not fully resolved with conventional manual therapy alone — because the source of
            their problem may actually lie in restricted organ mobility and fascial tension patterns that
            traditional treatments don't address.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            For example, a patient with persistent lower back pain that hasn't responded to standard
            treatment might have restrictions around their kidneys, large intestine, or reproductive organs
            that are creating tension through fascial connections to the lumbar spine. By gently releasing
            these visceral restrictions, the practitioner can often achieve dramatic improvements in pain
            and mobility that were previously elusive.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            How Does Visceral Manipulation Work?
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Every organ in the body is suspended by ligaments and wrapped in fascial layers that connect
            it to surrounding structures — including the spine, ribs, diaphragm, and pelvis. These
            connections mean that a restriction in one organ can create pulling forces that affect distant
            parts of the body. The liver, for instance, is attached to the diaphragm and the right side of
            the spine — tension here can contribute to right shoulder pain, mid-back stiffness, or breathing
            restrictions.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            During visceral manipulation, the practitioner uses gentle, precisely directed manual forces to
            evaluate organ motility (the organ's inherent motion) and mobility (its movement relative to
            surrounding structures). When restrictions are found, the practitioner applies specific release
            techniques to restore normal motion, improve blood flow, reduce adhesions, and re-establish
            healthy fascial tension throughout the region. The pressure used is very light — typically about
            100 grams, the weight of a small apple — making this an extremely gentle yet highly effective
            treatment approach.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Conditions Treated with Visceral Manipulation
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Chronic lower back pain',
              'Bloating and digestive dysfunction',
              'Acid reflux (GERD)',
              'Post-surgical adhesions and scar tissue',
              'Pelvic pain and dysfunction',
              'Hip pain of unknown origin',
              'Chronic constipation',
              'Breathing restrictions',
              'Endometriosis-related pain',
              'Unexplained shoulder or neck pain'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            The Visceral-Structural Connection
          </h3>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Liver & Right Shoulder', desc: 'Fascial restrictions around the liver can refer pain to the right shoulder and mid-back via the diaphragmatic and peritoneal connections.' },
              { title: 'Intestines & Lower Back', desc: 'Restricted mobility of the small or large intestine can create chronic tension in the lumbar spine and pelvis, mimicking or contributing to disc-related back pain.' },
              { title: 'Stomach & Left Shoulder', desc: 'Adhesions or tension around the stomach can pull on the left diaphragm, causing left shoulder discomfort and upper back tightness.' },
              { title: 'Bladder & Pelvic Floor', desc: 'Visceral restrictions involving the bladder or uterus can contribute to pelvic floor dysfunction, SI joint pain, and hip tightness.' }
            ].map((connection, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{connection.title}:</span>{' '}
                <span className="text-gray-600">{connection.desc}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Is Visceral Manipulation Right for You?
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Visceral manipulation is particularly beneficial if you've been dealing with chronic pain that
            hasn't fully resolved with other treatments, if you have a history of abdominal or pelvic
            surgery, if you experience digestive issues alongside musculoskeletal pain, or if your symptoms
            seem to have no clear structural explanation. It's also excellent as a preventive therapy,
            helping to maintain organ health and fascial mobility before problems develop.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            At our North York clinic at 335 Sheppard Ave E, we integrate visceral manipulation with other
            osteopathic techniques including craniosacral therapy, myofascial release, and joint
            mobilization to provide the most comprehensive care possible. We offer direct insurance billing
            and flexible scheduling with evening and weekend appointments to fit your lifestyle.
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
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
              { name: 'Craniosacral Therapy', link: '/craniosacral-therapy-toronto' },
              { name: 'Massage Therapy', link: '/massage-therapy-toronto' },
              { name: 'Sports Injuries', link: '/sports-injury-osteopathy-toronto' },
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

      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold text-secondary uppercase tracking-widest text-center mb-5">From Our Blog</p>
          <div className="space-y-3">
            <Link to="/blog/what-is-visceral-osteopathy-how-digestion-can-affect-back-pain-and-posture" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">What Is Visceral Osteopathy? How Digestion Can Affect Back Pain</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Discover What Visceral Manipulation Can Do for You</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Address the hidden causes of chronic pain. Book your visceral manipulation assessment today.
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

export default VisceralManipulationPage;
