import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const OsteopathyMidtownPage: React.FC = () => {
  useSEO({
    title: 'Osteopathy Midtown Toronto',
    description: 'Osteopathic treatment for Midtown Toronto residents. Our North York clinic on Sheppard Ave E is a short commute from Yonge & Eglinton, Davisville, and Lawrence Park. Evening and weekend hours available.',
    canonical: '/osteopathy-midtown-toronto'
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
              Serving Midtown Toronto
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Osteopathy for <br className="hidden md:block" />
              <span className="text-secondary">Midtown Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Expert osteopathic manual therapy just a quick subway ride from Midtown. 
              Flexible scheduling designed for busy professionals and families.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-dark mb-6">
                Osteopathic Care for Midtown Residents
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Midtown Toronto is one of the city's most vibrant and densely populated corridors. With 
                its mix of young professionals, growing families, and established residents, the Yonge and 
                Eglinton area and surrounding neighbourhoods represent a community that values health, 
                wellness, and an active lifestyle. At Toronto Osteopathy & Wellness, we're proud to serve 
                Midtown residents with expert osteopathic care that's just a short trip north on the Yonge line.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our clinic at 335 Sheppard Avenue East is directly accessible from Midtown via the TTC 
                Line 1 — board at Eglinton, Davisville, or St. Clair stations and exit at Sheppard-Yonge, 
                just steps from our door. The entire trip takes less than 15 minutes, making it easy to 
                schedule a treatment during your lunch break, after work, or on a weekend morning.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Midtown's fast-paced lifestyle comes with its share of physical challenges. Long hours at 
                office desks in the corporate towers along Yonge Street lead to chronic neck tension and 
                postural problems. The area's active runners and cyclists — regulars along the Belt Line 
                Trail and in Mount Pleasant Cemetery paths — frequently deal with overuse injuries. Parents 
                carrying toddlers and navigating strollers through busy sidewalks develop back and shoulder 
                strain. And the stress of urban living contributes to tension headaches, jaw clenching, 
                and sleep disturbances.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Osteopathic manual therapy addresses all of these concerns through a whole-body approach. 
                Rather than simply masking symptoms with medication, our practitioner Alok Kumar identifies 
                the structural and functional root causes of your pain. Through skilled hands-on techniques 
                — including joint mobilization, myofascial release, craniosacral therapy, and visceral 
                manipulation — we restore balance to your body and help it heal naturally. Many of our 
                Midtown patients report significant improvement within their first few visits.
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
              <h3 className="font-serif text-xl font-bold text-dark mb-6">Getting Here From Midtown</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <Navigation className="text-secondary mt-1 flex-shrink-0" size={22} />
                  <div>
                    <p className="font-semibold text-dark">By Subway</p>
                    <p className="text-gray-600">Line 1 (Yonge) northbound to Sheppard-Yonge</p>
                    <p className="text-gray-600">~12 min from Eglinton Station</p>
                    <p className="text-gray-600">~15 min from St. Clair Station</p>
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
            Why Midtown Patients Choose Us
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Convenient access, expert care, and a personalized approach that gets results.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Quick Subway Access',
                desc: 'Just a few stops north on the Yonge line from Midtown. Exit at Sheppard-Yonge and walk to our clinic in under two minutes.'
              },
              {
                title: 'After-Work Appointments',
                desc: 'With evening hours until 7 PM on Wednesdays and Thursdays, you can schedule treatment after your workday in Midtown without rushing.'
              },
              {
                title: 'Direct Insurance Billing',
                desc: 'We bill directly to Sun Life, Manulife, Canada Life, Green Shield, and most major providers. No out-of-pocket hassle.'
              },
              {
                title: 'Weekend Availability',
                desc: 'Sunday appointments from 10 AM to 5 PM mean you can prioritize your health without sacrificing precious weekday time.'
              },
              {
                title: 'Holistic Assessment',
                desc: 'We look beyond the symptom to find the root cause. Our whole-body approach addresses interconnected patterns of dysfunction.'
              },
              {
                title: 'Multiple Therapies',
                desc: 'Osteopathy, massage therapy, craniosacral therapy, and visceral manipulation — all available at one clinic, tailored to your needs.'
              }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                <CheckCircle className="text-secondary mb-3" size={28} />
                <h3 className="font-serif text-lg font-bold text-dark mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-4 text-center">
            Conditions We Treat
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            Our treatments address the most common concerns of Midtown residents.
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
            Midtown Neighbourhoods We Serve
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Yonge & Eglinton', 'Davisville Village', 'Mount Pleasant',
              'Leaside', 'Lawrence Park', 'Forest Hill', 'Chaplin Estates',
              'Yonge & St. Clair', 'Deer Park', 'Summerhill', 'Moore Park', 'Bennington Heights'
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
          <h2 className="font-serif text-3xl font-bold mb-4">Midtown's Nearest Osteopathic Clinic</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Just minutes from Yonge & Eglinton. Book your appointment and start feeling better.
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

export default OsteopathyMidtownPage;
