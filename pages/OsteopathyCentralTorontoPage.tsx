import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const OsteopathyCentralTorontoPage: React.FC = () => {
  useSEO({
    title: 'Osteopathy Central Toronto',
    description: 'Osteopathic treatment for Central Toronto residents. Our clinic at 335 Sheppard Ave E serves Yorkville, the Annex, Midtown, Forest Hill, and downtown. Back pain, neck pain, sports injuries & more.',
    canonical: '/osteopathy-central-toronto'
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
            "url": "https://osteowellto.com/osteopathy-central-toronto",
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
              { "@type": "Place", "name": "Central Toronto" },
              { "@type": "Place", "name": "Yorkville" },
              { "@type": "Place", "name": "The Annex" },
              { "@type": "Place", "name": "Midtown Toronto" },
              { "@type": "Place", "name": "Forest Hill" },
              { "@type": "Place", "name": "Rosedale" },
              { "@type": "Place", "name": "Downtown Toronto" },
              { "@type": "Place", "name": "Davisville Village" }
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
              Serving Central Toronto & Midtown
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Osteopathy for <br className="hidden md:block" />
              <span className="text-secondary">Central Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Expert osteopathic manual therapy just a short ride north on the Yonge line. 
              Serving Yorkville, the Annex, Forest Hill, Rosedale, Midtown, and downtown Toronto.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-dark mb-6">
                Central Toronto's Expert Osteopathic Clinic
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Central Toronto is the city's heartbeat — a dense, fast-paced mix of professionals, 
                students, families, and entrepreneurs who power one of North America's largest urban 
                centres. From the glass towers of the Financial District and the boutiques of Yorkville 
                to the tree-lined streets of the Annex and the stately homes of Rosedale and Forest Hill, 
                central Toronto residents share a common challenge: maintaining physical health in the face 
                of demanding schedules, long commutes, and high-stress lifestyles. Toronto Osteopathy & 
                Wellness provides the expert manual therapy that Central Toronto residents need, located 
                just a straight shot north on the Yonge subway line.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our clinic at 335 Sheppard Avenue East sits directly at the Sheppard-Yonge interchange, 
                making it one of the most transit-accessible osteopathic clinics in the city. From Bloor-
                Yonge Station — the hub of central Toronto — our clinic is just six stops north on Line 1, 
                approximately 12 minutes door to door. Patients coming from St. Clair, Eglinton, or 
                Davisville can reach us even faster. For those who drive, Yonge Street provides a direct 
                north-south route, and free street parking is available near the clinic.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Central Toronto professionals spend hours sitting at desks, standing in operating rooms, 
                presenting in boardrooms, and commuting on crowded transit. These daily patterns create 
                predictable dysfunction: forward head posture from screen work, thoracic stiffness from 
                prolonged sitting, lower back pain from inadequate core engagement, and shoulder tension 
                from stress. Our registered osteopathic manual practitioner Alok Kumar addresses these 
                issues through careful assessment and skilled hands-on treatment, identifying the 
                structural root cause of your symptoms and correcting it — not just treating the pain.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We also see many central Toronto patients for headaches and migraines, jaw tension from 
                teeth clenching, and stress-related musculoskeletal complaints. University of Toronto 
                students, Bay Street professionals, and Yorkville residents alike benefit from our 
                holistic approach to pain management. With evening appointments available Wednesdays 
                and Thursdays plus Sunday hours, you can receive quality osteopathic care without 
                disrupting your workday. We provide direct billing to most major insurance providers 
                including Sun Life, Manulife, Canada Life, and Green Shield.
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
              <h3 className="font-serif text-xl font-bold text-dark mb-6">Getting Here From Central Toronto</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Transit</p>
                    <p className="text-gray-600">Line 1 (Yonge) northbound to Sheppard-Yonge</p>
                    <p className="text-gray-600">~12 min from Bloor-Yonge Station</p>
                    <p className="text-gray-600">~8 min from Eglinton Station</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Car</p>
                    <p className="text-gray-600">North on Yonge St to Sheppard Ave</p>
                    <p className="text-gray-600">~15 min from Yorkville / Midtown</p>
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
            Services for Central Toronto Patients
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Expert manual therapy tailored to the needs of busy urban professionals and active city dwellers.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Osteopathic Manual Therapy',
                desc: 'Comprehensive assessment and hands-on treatment addressing the root cause of your pain. We correct structural imbalances, restore joint mobility, and release chronic tension patterns.'
              },
              {
                title: 'Desk Worker Rehabilitation',
                desc: 'Specialized treatment for posture-related pain from prolonged sitting. We address forward head posture, thoracic kyphosis, lower back stiffness, and repetitive strain from computer work.'
              },
              {
                title: 'Massage Therapy',
                desc: 'Therapeutic massage for stress relief, muscle tension, and injury recovery. Perfect for downtown professionals seeking regular maintenance care alongside osteopathic treatment.'
              },
              {
                title: 'Craniosacral Therapy',
                desc: 'Ultra-gentle technique for migraines, tension headaches, TMJ pain, and stress-related conditions. Deeply effective for nervous system regulation and anxiety reduction.'
              },
              {
                title: 'Stress & Tension Management',
                desc: 'Holistic approach to the physical effects of high-stress lifestyles. We address jaw clenching, shoulder tension, shallow breathing patterns, and chronic muscle guarding.'
              },
              {
                title: 'Direct Insurance Billing',
                desc: 'We handle billing directly with Sun Life, Manulife, Canada Life, Green Shield, and most major providers. No paperwork for you — just quality care.'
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
            Central Toronto patients come to us for a wide variety of musculoskeletal conditions.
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
            Central Toronto Neighbourhoods We Serve
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Yorkville', 'The Annex', 'Forest Hill', 'Rosedale',
              'Midtown', 'Davisville Village', 'Summerhill', 'Moore Park',
              'Deer Park', 'Casa Loma', 'Yonge & Eglinton', 'St. Clair West'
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
              title="Toronto Osteopathy & Wellness - Central Toronto Location"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Central Toronto's Convenient Osteopathic Clinic</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Just 12 minutes north from Bloor-Yonge on the subway. Book your appointment today.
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

export default OsteopathyCentralTorontoPage;
