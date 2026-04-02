import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const OsteopathyEastTorontoPage: React.FC = () => {
  useSEO({
    title: 'Osteopathy East Toronto',
    description: 'Osteopathic treatment for East Toronto residents. Our Sheppard Ave E clinic is easily accessible from the Danforth, Leslieville, Beaches, and East York. Back pain, neck pain, sports injuries & more.',
    canonical: '/osteopathy-east-toronto'
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "name": "Toronto Osteopathy & Wellness",
            "url": "https://osteowellto.com/osteopathy-east-toronto",
            "telephone": "+16475599716",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "335 Sheppard Ave E",
              "addressLocality": "Toronto",
              "addressRegion": "ON",
              "postalCode": "M2N 3B3",
              "addressCountry": "CA"
            },
            "areaServed": [
              { "@type": "Place", "name": "East Toronto" },
              { "@type": "Place", "name": "The Danforth" },
              { "@type": "Place", "name": "Leslieville" },
              { "@type": "Place", "name": "The Beaches" },
              { "@type": "Place", "name": "East York" },
              { "@type": "Place", "name": "Riverdale" },
              { "@type": "Place", "name": "Thorncliffe Park" },
              { "@type": "Place", "name": "Leaside" }
            ],
            "openingHoursSpecification": [
              { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday"], "opens": "11:00", "closes": "19:00" },
              { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "16:00", "closes": "19:00" },
              { "@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "17:00" }
            ]
          })
        }}
      />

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
              Serving East Toronto & The Danforth
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Osteopathy for <br className="hidden md:block" />
              <span className="text-secondary">East Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Professional osteopathic manual therapy accessible from the Danforth, Leslieville, 
              the Beaches, East York, and surrounding communities. Expert hands-on care with flexible hours.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-dark mb-6">
                Quality Osteopathic Care for East Toronto Residents
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                East Toronto is one of the city's most vibrant and active communities, stretching from 
                the bustling shops and restaurants of the Danforth through the family-friendly streets 
                of East York, the creative hub of Leslieville, and the waterfront trails of the Beaches. 
                With such an active population, it's no surprise that residents frequently experience the 
                aches, pains, and mobility issues that come with busy urban living. Toronto Osteopathy & 
                Wellness provides expert osteopathic manual therapy that East Toronto residents can access 
                easily via transit or car from our clinic at 335 Sheppard Avenue East.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Registered osteopathic manual practitioners are uncommon in Toronto's east end, making our 
                clinic an important resource for residents who want drug-free, hands-on treatment for 
                musculoskeletal pain. Our practitioner Alok Kumar brings years of clinical experience and 
                treats each patient as a whole person — not just a collection of symptoms. By identifying 
                structural imbalances, fascial restrictions, and joint dysfunctions throughout the body, 
                osteopathic treatment addresses the root cause of your pain rather than simply masking it.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Whether you're a runner training along the Martin Goodman Trail, a parent carrying toddlers 
                up and down the stairs of a Victorian home on the Danforth, or a creative professional 
                hunched over a laptop in a Leslieville café, your body accumulates stress and strain. 
                Cycling commuters from Riverdale, weekend volleyball players at Woodbine Beach, and 
                gardeners tending community plots in East York all place unique demands on their 
                musculoskeletal system. Osteopathic manual therapy helps restore balance, reduce pain, 
                and prevent injuries before they become chronic.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We also serve many East Toronto seniors who want to maintain mobility and independence as 
                they age. Gentle osteopathic techniques can improve joint range of motion, reduce stiffness 
                from arthritis, and enhance overall quality of life — all without medication or invasive 
                procedures. Our clinic offers direct billing to most major insurance providers, evening 
                and weekend appointments, and a warm, welcoming environment that puts every patient at ease.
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
              <h3 className="font-serif text-xl font-bold text-dark mb-6">Getting Here From East Toronto</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Transit</p>
                    <p className="text-gray-600">Line 2 (Bloor-Danforth) to Yonge, transfer to Line 1 northbound</p>
                    <p className="text-gray-600">Exit at Sheppard-Yonge Station</p>
                    <p className="text-gray-600">~25 min from Broadview Station</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Car</p>
                    <p className="text-gray-600">DVP northbound, exit Sheppard Ave, head west</p>
                    <p className="text-gray-600">~15 min from the Danforth / Leslieville</p>
                    <p className="text-gray-600">Free parking available nearby</p>
                  </div>
                </div>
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
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-4 text-center">
            Services for East Toronto Patients
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Comprehensive manual therapy to address pain, improve mobility, and support your active lifestyle.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Osteopathic Manual Therapy',
                desc: 'Full-body assessment and hands-on treatment to identify and correct structural imbalances. We address joint restrictions, fascial tension, and muscular dysfunction for lasting relief.'
              },
              {
                title: 'Sports Injury Rehabilitation',
                desc: 'Targeted care for runners, cyclists, and weekend athletes from East Toronto\'s active community. We treat sprains, strains, overuse injuries, and help prevent recurrence.'
              },
              {
                title: 'Massage Therapy',
                desc: 'Therapeutic massage for deep muscle tension, stress relief, and injury recovery. Available as a standalone treatment or combined with osteopathic care for enhanced results.'
              },
              {
                title: 'Craniosacral Therapy',
                desc: 'Gentle cranial technique to relieve headaches, migraines, jaw tension, and stress-related conditions. Deeply relaxing and effective for nervous system regulation.'
              },
              {
                title: 'Prenatal & Postnatal Care',
                desc: 'Safe, gentle osteopathic treatment for expectant and new mothers experiencing back pain, pelvic discomfort, and postural changes during and after pregnancy.'
              },
              {
                title: 'Direct Insurance Billing',
                desc: 'We bill directly to Sun Life, Manulife, Canada Life, Green Shield, and most major providers. Focus on healing while we handle the paperwork.'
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
            Conditions We Treat
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            East Toronto patients visit us for a wide range of musculoskeletal conditions.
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
            East Toronto Neighbourhoods We Serve
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'The Danforth', 'Greektown', 'Leslieville', 'The Beaches',
              'East York', 'Riverdale', 'Thorncliffe Park', 'Leaside',
              'Pape Village', 'Woodbine Corridor', 'Upper Beaches', 'Broadview North'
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
          <h2 className="font-serif text-2xl font-bold text-dark mb-6 text-center">Our Location</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.6892899!2d-79.4106!3d43.7615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2d4f8c45a7e7%3A0x1234567890abcdef!2s335+Sheppard+Ave+E%2C+North+York%2C+ON+M2N+3B3!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Toronto Osteopathy & Wellness - East Toronto Location"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">East Toronto's Accessible Osteopathic Clinic</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Quick transit access from the Danforth, Leslieville, and the Beaches. Book your appointment today.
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

export default OsteopathyEastTorontoPage;
