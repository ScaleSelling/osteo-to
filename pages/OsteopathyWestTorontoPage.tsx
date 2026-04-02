import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const OsteopathyWestTorontoPage: React.FC = () => {
  useSEO({
    title: 'Osteopathy West Toronto',
    description: 'Osteopathic treatment for West Toronto residents. Accessible from the Junction, High Park, Bloor West Village, Roncesvalles & Parkdale. Back pain, neck pain, sports injuries & more at 335 Sheppard Ave E.',
    canonical: '/osteopathy-west-toronto'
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
            "url": "https://osteowellto.com/osteopathy-west-toronto",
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
              { "@type": "Place", "name": "West Toronto" },
              { "@type": "Place", "name": "The Junction" },
              { "@type": "Place", "name": "High Park" },
              { "@type": "Place", "name": "Bloor West Village" },
              { "@type": "Place", "name": "Roncesvalles" },
              { "@type": "Place", "name": "Parkdale" },
              { "@type": "Place", "name": "Liberty Village" },
              { "@type": "Place", "name": "Etobicoke South" }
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
              Serving West Toronto & the Junction
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Osteopathy for <br className="hidden md:block" />
              <span className="text-secondary">West Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Expert osteopathic manual therapy for residents of the Junction, High Park, 
              Bloor West Village, Roncesvalles, and Parkdale. Hands-on care with flexible scheduling.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-dark mb-6">
                Trusted Osteopathic Care for West Toronto
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                West Toronto has evolved into one of the city's most desirable areas, with thriving 
                neighbourhoods like the Junction, High Park, Bloor West Village, and Roncesvalles attracting 
                young families, professionals, and active retirees. These communities share a love for 
                outdoor living — from jogging through High Park and cycling the West Toronto Railpath to 
                weekend soccer at local fields and yoga in Roncesvalles studios. All this activity can 
                lead to musculoskeletal pain that benefits from professional osteopathic care.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Toronto Osteopathy & Wellness at 335 Sheppard Avenue East is straightforward to reach from 
                West Toronto. The Line 2 (Bloor-Danforth) subway runs east from stations like Dundas West, 
                Keele, High Park, and Runnymede directly to Yonge, where a quick transfer to Line 1 
                northbound brings you to Sheppard-Yonge Station — steps from our clinic. For drivers, 
                the route north through midtown or via the Allen Expressway connects to Sheppard Avenue 
                in approximately 20 to 25 minutes, depending on traffic. Free street parking is available 
                near our clinic.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our registered osteopathic manual practitioner Alok Kumar understands the unique physical 
                demands of West Toronto's active residents. Parents chasing kids through High Park, 
                tradespeople working construction in the Junction's booming development zone, and office 
                workers commuting from Liberty Village all present different patterns of strain and 
                dysfunction. Osteopathic manual therapy treats the whole body as an interconnected system, 
                finding and correcting the underlying causes of pain rather than simply treating symptoms.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                West Toronto's older housing stock means many residents deal with the physical consequences 
                of home renovations, steep staircases, and shovelling snow on narrow sidewalks. These 
                repetitive activities can create chronic tension patterns in the back, shoulders, and hips. 
                Our approach combines hands-on treatment with personalized exercise recommendations and 
                ergonomic advice, helping you move better and prevent pain from returning. We offer 
                evening appointments on Wednesdays and Thursdays plus Sunday availability, and we bill 
                directly to most major insurance providers.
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
              <h3 className="font-serif text-xl font-bold text-dark mb-6">Getting Here From West Toronto</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Transit</p>
                    <p className="text-gray-600">Line 2 east to Yonge, transfer to Line 1 northbound</p>
                    <p className="text-gray-600">Exit at Sheppard-Yonge Station</p>
                    <p className="text-gray-600">~30 min from Dundas West / Keele stations</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Car</p>
                    <p className="text-gray-600">North via Allen Expressway to Sheppard Ave</p>
                    <p className="text-gray-600">Or Bathurst / Dufferin north to Sheppard</p>
                    <p className="text-gray-600">~20–25 min, free parking nearby</p>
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
            Services for West Toronto Patients
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Complete manual therapy care to keep you active and pain-free.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Osteopathic Manual Therapy',
                desc: 'Whole-body assessment and treatment that identifies structural imbalances causing your pain. We restore joint mobility, release fascial restrictions, and improve body mechanics.'
              },
              {
                title: 'Sports & Active Living Injuries',
                desc: 'Treatment for running injuries, cycling strains, and recreational sports pain. We help High Park joggers, Railpath cyclists, and weekend athletes recover and stay active.'
              },
              {
                title: 'Massage Therapy',
                desc: 'Deep tissue and therapeutic massage for muscle tension, stress relief, and injury recovery. Offered as a standalone service or combined with osteopathic treatment.'
              },
              {
                title: 'Craniosacral Therapy',
                desc: 'Gentle technique addressing headaches, migraines, jaw tension, and anxiety through subtle work with the cranial rhythm. Deeply calming and effective.'
              },
              {
                title: 'Visceral Manipulation',
                desc: 'Specialized treatment addressing organ mobility and its impact on musculoskeletal health. Effective for digestive issues, chronic back pain, and post-surgical recovery.'
              },
              {
                title: 'Direct Insurance Billing',
                desc: 'We bill directly to Sun Life, Manulife, Canada Life, Green Shield, and most major insurers. No out-of-pocket costs for eligible patients.'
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
            West Toronto patients visit us for a wide range of pain and mobility concerns.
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
            West Toronto Neighbourhoods We Serve
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'The Junction', 'Junction Triangle', 'High Park', 'Bloor West Village',
              'Roncesvalles', 'Parkdale', 'Liberty Village', 'Swansea',
              'Baby Point', 'Lambton', 'Stockyards', 'Weston'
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
              title="Toronto Osteopathy & Wellness - West Toronto Location"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">West Toronto's Choice for Osteopathic Care</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Easy transit access from the Junction, High Park, and Bloor West Village. Book your appointment today.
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

export default OsteopathyWestTorontoPage;
