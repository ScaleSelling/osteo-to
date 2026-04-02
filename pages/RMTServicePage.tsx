import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const RMTServicePage: React.FC = () => {
  useSEO({
    title: 'Massage Therapy (RMT)',
    description: 'Registered Massage Therapy in Toronto with direct insurance billing. Our RMT provides therapeutic massage for pain relief, injury recovery, and stress management at our North York clinic.',
    canonical: '/services/rmt'
  });

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      "name": "Registered Massage Therapy",
      "alternateName": "RMT Massage",
      "description": "Licensed Registered Massage Therapy (RMT) providing therapeutic massage for pain management, injury rehabilitation, and wellness maintenance with direct insurance billing.",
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
        "url": "https://osteowellto.com/services/rmt"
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
              Licensed & Insured Therapeutic Care
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Registered Massage <br className="hidden md:block" />
              <span className="text-secondary">Therapy (RMT)</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Professional therapeutic massage from a Registered Massage Therapist in Toronto.
              Covered by most extended health plans with direct insurance billing available.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            What Is Registered Massage Therapy?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Registered Massage Therapy (RMT) is a regulated health profession in Ontario. A Registered
            Massage Therapist has completed a rigorous educational program — typically 2,200 to 3,000
            hours of training — and has passed provincial certification examinations administered by the
            College of Massage Therapists of Ontario (CMTO). This registration ensures your therapist
            meets strict standards of knowledge, clinical competence, and ongoing professional development.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At Toronto Osteopathy & Wellness, our RMT provides evidence-based therapeutic massage that
            goes well beyond relaxation. Every session begins with a focused assessment of your condition,
            followed by a tailored treatment plan that targets the specific tissues and movement patterns
            contributing to your pain or dysfunction. Whether you're recovering from a car accident,
            managing a repetitive strain injury, dealing with chronic tension, or preparing for athletic
            competition, your treatment is designed around your unique needs and goals.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Because RMT is a regulated health profession in Ontario, treatments provided by a Registered
            Massage Therapist are covered by most employer-sponsored extended health benefit plans. This
            means you can access high-quality therapeutic care without paying out of pocket — and at our
            clinic, we handle the insurance billing directly so you don't have to deal with claims
            paperwork.
          </p>

          <div className="bg-cream rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <ShieldCheck className="text-secondary flex-shrink-0 mt-1" size={28} />
              <div>
                <h3 className="font-serif text-xl font-bold text-dark mb-2">
                  Direct Insurance Billing
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  We bill your insurance company directly for RMT treatments — no upfront payment required
                  (subject to your plan's coverage). We work with all major insurers including Sun Life,
                  Manulife, Canada Life, Great-West Life, Green Shield, Desjardins, Industrial Alliance,
                  and more. Simply bring your insurance information to your first appointment.
                </p>
              </div>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            RMT Treatment Techniques
          </h3>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Swedish Massage', desc: 'Long, flowing strokes that promote relaxation, improve circulation, and reduce overall muscle tension. An excellent foundation technique that calms the nervous system and prepares deeper tissues for more focused work.' },
              { title: 'Deep Tissue Massage', desc: 'Firm, sustained pressure targeting the deeper layers of muscle and connective tissue. Breaks down adhesions and scar tissue that cause chronic pain, restricted movement, and inflammation. Particularly effective for persistent neck, shoulder, and lower back tension.' },
              { title: 'Trigger Point Therapy', desc: 'Focused pressure applied to hyperirritable spots within taut bands of muscle tissue. These trigger points can refer pain to distant areas of the body — a trigger point in the upper trapezius, for instance, can cause headaches that feel like they originate behind the eye.' },
              { title: 'Sports Massage', desc: 'Specialized techniques for athletes and active individuals at every level. Includes pre-event preparation to optimize performance, post-event recovery to reduce soreness and prevent injury, and maintenance treatments to address chronic overuse patterns.' },
              { title: 'Prenatal & Postnatal Massage', desc: 'Safe, adapted techniques for expectant and new mothers. Addresses pregnancy-related discomforts including lower back pain, sciatica, hip tightness, swollen ankles, and upper back tension from nursing. Performed with specialized positioning for comfort and safety.' },
              { title: 'Neuromuscular Therapy', desc: 'Advanced technique that addresses the interaction between nerves and muscles. Effective for conditions involving nerve compression or entrapment, muscle spasm patterns, and chronic pain syndromes that haven\'t responded to conventional massage approaches.' }
            ].map((technique, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{technique.title}:</span>{' '}
                <span className="text-gray-600">{technique.desc}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Conditions Treated by Our RMT
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Registered Massage Therapy is effective for a wide range of musculoskeletal and
            stress-related conditions. Our RMT regularly treats patients with:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Chronic neck and shoulder tension',
              'Lower back pain and stiffness',
              'Tension headaches and migraines',
              'Sciatica and piriformis syndrome',
              'Frozen shoulder and rotator cuff issues',
              'Tennis elbow and golfer\'s elbow',
              'Carpal tunnel syndrome',
              'IT band syndrome and runner\'s knee',
              'Whiplash and motor vehicle accident injuries',
              'Plantar fasciitis and foot pain',
              'Fibromyalgia and chronic pain',
              'Stress, anxiety, and insomnia'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            How RMT Works Alongside Osteopathy
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            One of the unique advantages of choosing Toronto Osteopathy & Wellness for your massage
            therapy is our integrated clinical environment. Our RMT works alongside osteopathic manual
            practitioner Alok Kumar, which means your treatment can be coordinated across disciplines
            for better outcomes. If your RMT identifies structural or joint-related issues during your
            massage, they can refer you internally for osteopathic assessment — and vice versa.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Many of our patients benefit from combining both approaches. For example, a patient with
            chronic lower back pain might receive osteopathic treatment to address pelvic alignment and
            spinal mobility, then follow up with RMT sessions to maintain soft tissue health and prevent
            tension from rebuilding. This collaborative model means your care team is always on the same
            page, working toward your goals with complementary expertise.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Whether you book RMT on its own or as part of a combined treatment plan, you'll receive the
            same standard of clinical excellence, personalized attention, and genuine care that defines
            our practice.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Your First RMT Appointment
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Your initial RMT session includes a health history intake and focused assessment before
            treatment begins. This ensures your therapist understands your medical background, current
            medications, and any conditions that may affect treatment. You'll discuss your goals for the
            session — whether that's addressing a specific injury, managing chronic pain, or general
            stress relief — and your therapist will create a treatment plan tailored to your needs.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Sessions are available in 30, 45, 60, and 90-minute formats. For your first visit, we
            recommend a 60-minute appointment to allow adequate time for assessment and a thorough
            initial treatment. You'll receive home care recommendations including stretches and
            self-care strategies to extend the benefits of your session between appointments.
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
              { name: 'Osteopathic Manual Therapy', link: '/services/osteopathy' },
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sports Injury Treatment', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
              { name: 'Craniosacral Therapy', link: '/craniosacral-therapy-toronto' },
              { name: 'Massage Therapy Toronto', link: '/massage-therapy-toronto' },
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
            <Link to="/blog/does-insurance-cover-osteopathy-in-ontario-coverage-receipts-and-common-plans" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">Does Insurance Cover Osteopathy in Ontario? Coverage &amp; Plans Explained</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Book Your RMT Session Today</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Experience the difference a Registered Massage Therapist makes. Direct billing to most insurance providers.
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

export default RMTServicePage;
