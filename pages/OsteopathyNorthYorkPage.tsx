import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const OsteopathyNorthYorkPage: React.FC = () => {
  useSEO({
    title: 'Osteopathy in North York',
    description: 'Expert osteopathic treatment in North York at 335 Sheppard Ave E. Our registered osteopath treats back pain, neck pain, sports injuries, and more. Direct insurance billing, evening & weekend hours.',
    canonical: '/osteopathy-north-york'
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
              Your Neighbourhood Osteopath
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Osteopathy in <br className="hidden md:block" />
              <span className="text-secondary">North York</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Hands-on osteopathic care right in the heart of North York. Walk-in friendly location 
              on Sheppard Avenue with TTC access and free parking.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-dark mb-6">
                North York's Trusted Osteopathic Clinic
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                If you live or work in North York and are looking for professional osteopathic care, 
                Toronto Osteopathy & Wellness is your local clinic. Located at 335 Sheppard Avenue East 
                — just minutes from the Sheppard-Yonge subway interchange — our clinic provides expert 
                manual therapy in a convenient, accessible location that serves the entire North York community.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                North York residents lead busy, active lives. Whether you're commuting downtown on the 
                Yonge line, working from home in Willowdale, raising a family near Bayview Village, or 
                staying active in the parks around Don Mills, physical strain and pain can accumulate. 
                Poor posture from desk work, repetitive strain from daily routines, sports injuries from 
                weekend activities, and the general wear and tear of an active lifestyle can all benefit 
                from osteopathic treatment.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our registered osteopathic manual practitioner Alok Kumar provides individualized 
                assessments and treatment plans for each patient. Unlike cookie-cutter approaches, 
                osteopathic manual therapy looks at your body as an interconnected whole — identifying 
                how restrictions in one area may be causing pain or dysfunction in another. This means 
                faster recovery, more complete relief, and better long-term outcomes.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We understand the importance of convenience when choosing a healthcare provider. That's 
                why we offer evening appointments on Wednesdays and Thursdays, plus Sunday availability — 
                making it easy to fit quality osteopathic care into your schedule without missing work or 
                family time. We also provide direct billing to most major insurance providers, so you can 
                focus on getting better instead of dealing with paperwork.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors text-center">
                  Book an Appointment
                </a>
                <a
                  href="tel:+16475599716"
                  className="border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors text-center"
                >
                  Call (647) 559-9716
                </a>
              </div>
            </div>

            <div className="bg-cream rounded-2xl p-8">
              <h3 className="font-serif text-xl font-bold text-dark mb-6">Clinic Details</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">Address</p>
                    <p className="text-gray-600">335 Sheppard Ave E, North York, ON M2N 3B3</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">Phone</p>
                    <a href="tel:+16475599716" className="text-primary hover:text-secondary transition-colors">(647) 559-9716</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">Hours</p>
                    <p className="text-gray-600">Wed–Thu: 11 AM – 7 PM</p>
                    <p className="text-gray-600">Fri: 4 PM – 7 PM</p>
                    <p className="text-gray-600">Sun: 10 AM – 5 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">Getting Here</p>
                    <p className="text-gray-600">Steps from Sheppard-Yonge Station</p>
                    <p className="text-gray-600">Lines 1 (Yonge) & 4 (Sheppard)</p>
                    <p className="text-gray-600">Free street parking on Sheppard Ave</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-4 text-center">
            Services Available in North York
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We offer a complete range of manual therapies to address pain, mobility, and wellness.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Osteopathic Manual Therapy',
                desc: 'Comprehensive assessment and hands-on treatment of the musculoskeletal system. We identify structural imbalances and restore proper function through skilled manipulation.'
              },
              {
                title: 'Massage Therapy',
                desc: 'Therapeutic massage targeting specific areas of tension, pain, and restricted movement. Ideal for stress relief, injury recovery, and chronic pain management.'
              },
              {
                title: 'Craniosacral Therapy',
                desc: 'Ultra-gentle technique working with the cranial rhythm to address headaches, jaw pain, stress-related tension, and nervous system imbalances.'
              },
              {
                title: 'Visceral Manipulation',
                desc: 'Specialized treatment addressing organ mobility and its effects on the musculoskeletal system. Particularly effective for digestive issues and chronic back pain.'
              },
              {
                title: 'Sports Injury Rehab',
                desc: 'Targeted treatment for athletic injuries including sprains, strains, and overuse conditions. We help you recover faster and return to peak performance.'
              },
              {
                title: 'Postural Assessment',
                desc: 'Detailed evaluation of your posture and body mechanics, with personalized treatment and exercises to correct imbalances and prevent pain.'
              }
            ].map((service, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                <CheckCircle className="text-secondary mb-3" size={28} />
                <h3 className="font-serif text-lg font-bold text-dark mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors"
            >
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-4 text-center">
            Common Conditions We Treat
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            North York residents visit us for a wide range of pain and mobility concerns.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Back Pain', link: '/back-pain-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sports Injuries', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Sciatica', link: '/sciatica-treatment-toronto' },
              { name: 'TMJ / Jaw Pain', link: '/tmj-treatment-toronto' },
              { name: 'Find an Osteopath Near You', link: '/osteopath-near-me-toronto' },
            ].map((condition, i) => (
              <Link
                key={i}
                to={condition.link}
                className="flex items-center justify-between bg-cream rounded-lg p-4 hover:bg-primary hover:text-white transition-colors group"
              >
                <span className="font-medium">{condition.name}</span>
                <ArrowRight size={18} className="text-secondary group-hover:text-white transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-8 text-center">
            North York Neighbourhoods We Serve
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Willowdale', 'Bayview Village', 'Newtonbrook', 'Lansing',
              'Yonge & Sheppard', 'Yonge & Finch', 'York Mills', 'Don Mills',
              'Bathurst Manor', 'Westminster-Branson', 'Henry Farm', 'Parkway Forest'
            ].map((area, i) => (
              <span
                key={i}
                className="bg-white text-primary px-5 py-2.5 rounded-full text-sm font-medium shadow-sm"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="font-serif text-2xl font-bold text-dark mb-6 text-center">Our Location in North York</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.6892899!2d-79.4106!3d43.7615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2d4f8c45a7e7%3A0x1234567890abcdef!2s335+Sheppard+Ave+E%2C+North+York%2C+ON+M2N+3B3!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Toronto Osteopathy & Wellness - North York Location"
            />
          </div>
        </div>
      </section>

      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold text-secondary uppercase tracking-widest text-center mb-5">From Our Blog</p>
          <div className="space-y-3">
            <Link to="/blog/chiropractor-physio-or-osteopath-north-york-back-pain" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">Chiropractor, Physio, or Osteopath for North York Back Pain?</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
            <Link to="/blog/what-to-expect-at-your-first-osteopathy-appointment-in-willowdale-yonge-sheppard" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">What to Expect at Your First Osteopathy Appointment in Willowdale</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">North York's Choice for Osteopathic Care</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Convenient location, expert care, and direct insurance billing. Book your appointment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
              Book Online Now
            </a>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default OsteopathyNorthYorkPage;
