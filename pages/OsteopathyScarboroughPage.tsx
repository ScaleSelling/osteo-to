import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const OsteopathyScarboroughPage: React.FC = () => {
  useSEO({
    title: 'Osteopathy Scarborough',
    description: 'Osteopathic treatment near Scarborough at our Sheppard Ave E clinic. Easily accessible via Sheppard Line 4 from Don Mills. We treat back pain, neck pain, sports injuries, and more. Direct billing available.',
    canonical: '/osteopathy-scarborough'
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
              Serving Scarborough & East Toronto
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Osteopathy Near <br className="hidden md:block" />
              <span className="text-secondary">Scarborough</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Professional osteopathic manual therapy easily accessible from Scarborough 
              via the Sheppard subway line. Expert care, flexible hours, direct billing.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-dark mb-6">
                Expert Osteopathic Care for Scarborough Residents
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Finding quality osteopathic care in Scarborough and east Toronto can be challenging. 
                While the area has many excellent healthcare providers, registered osteopathic manual 
                practitioners are relatively rare in the eastern GTA. Toronto Osteopathy & Wellness 
                bridges that gap — our clinic at 335 Sheppard Avenue East is one of the closest and most 
                accessible osteopathic clinics for Scarborough residents, located right on the Sheppard 
                subway line at the Sheppard-Yonge interchange.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                For patients coming from western Scarborough — areas like Agincourt, Tam O'Shanter, 
                and the Sheppard Avenue corridor — our clinic is particularly convenient. The Sheppard 
                Line 4 connects directly to our location, and the drive along Sheppard Avenue is 
                straightforward with ample parking available near our clinic. Residents of the Golden 
                Mile, Birch Cliff, and Scarborough Village can reach us easily via the Don Valley Parkway 
                or by bus connections to the Sheppard-Yonge station.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Scarborough is home to one of the most diverse populations in Canada, and our clinic 
                welcomes patients from all backgrounds. Our practitioner Alok Kumar takes a patient-centred 
                approach, listening carefully to your concerns and explaining every aspect of your treatment 
                plan. Whether you're dealing with chronic pain, recovering from an injury, managing a 
                work-related condition, or seeking preventive care, we tailor our osteopathic treatments 
                to your specific needs and health goals.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Many Scarborough residents work physically demanding jobs in manufacturing, warehousing, 
                healthcare, and trades — occupations that take a significant toll on the body over time. 
                Repetitive lifting, prolonged standing, and physical labour can lead to chronic back pain, 
                joint stiffness, and musculoskeletal imbalances. Osteopathic manual therapy is an effective, 
                drug-free approach to managing these occupational health challenges, helping you stay 
                productive and pain-free. We also see many patients who work desk jobs in the growing 
                Scarborough Town Centre commercial district, dealing with the postural effects of 
                extended screen time.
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
              <h3 className="font-serif text-xl font-bold text-dark mb-6">Getting Here From Scarborough</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Transit</p>
                    <p className="text-gray-600">Line 4 (Sheppard) to Sheppard-Yonge</p>
                    <p className="text-gray-600">~10 min from Don Mills Station</p>
                    <p className="text-gray-600">Bus routes along Sheppard Ave</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Car</p>
                    <p className="text-gray-600">Straight west on Sheppard Ave E</p>
                    <p className="text-gray-600">DVP exit at Sheppard Ave</p>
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
            What We Offer Scarborough Patients
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Comprehensive manual therapy services to address your specific health concerns.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Osteopathic Manual Therapy',
                desc: 'Full-body assessment and hands-on treatment targeting the root cause of your pain. We restore joint mobility, release muscle tension, and improve overall body mechanics.'
              },
              {
                title: 'Work Injury Treatment',
                desc: 'Specialized care for repetitive strain injuries, lifting injuries, and chronic conditions from physically demanding occupations common in Scarborough\'s industrial sectors.'
              },
              {
                title: 'Massage Therapy',
                desc: 'Therapeutic massage to relieve muscle tension, improve circulation, and complement your osteopathic treatment. Available as a standalone service or combined approach.'
              },
              {
                title: 'Craniosacral Therapy',
                desc: 'A gentle, deeply relaxing treatment that addresses headaches, stress-related tension, TMJ pain, and nervous system imbalances through subtle cranial techniques.'
              },
              {
                title: 'Chronic Pain Management',
                desc: 'Long-term strategies for managing persistent pain conditions using manual therapy, postural correction, and guided home exercises — reducing reliance on medication.'
              },
              {
                title: 'Direct Insurance Billing',
                desc: 'We handle billing directly with Sun Life, Manulife, Canada Life, Green Shield, and most major providers so you can focus on your treatment, not paperwork.'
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
            Scarborough patients come to us for a wide variety of pain and mobility issues.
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
            Scarborough Communities We Serve
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Agincourt', 'Tam O\'Shanter', 'Don Mills', 'Flemingdon Park',
              'Golden Mile', 'Birch Cliff', 'Scarborough Village', 'Wexford',
              'Bendale', 'Dorset Park', 'Scarborough Town Centre', 'Woburn'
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
              title="Toronto Osteopathy & Wellness Location"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Scarborough's Closest Osteopathic Clinic</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Easily accessible from Scarborough via the Sheppard Line. Book your appointment today.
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

export default OsteopathyScarboroughPage;
