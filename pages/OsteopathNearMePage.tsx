import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const OsteopathNearMePage: React.FC = () => {
  useSEO({
    title: 'Osteopath Near Me in Toronto',
    description: 'Looking for an osteopath near you in Toronto? Toronto Osteopathy & Wellness at 335 Sheppard Ave E, North York offers expert osteopathic manual therapy, same-week appointments, and direct insurance billing.',
    canonical: '/osteopath-near-me-toronto'
  });

  const nearbyAreas = [
    'North York', 'Willowdale', 'Bayview Village', 'Don Mills',
    'Thornhill', 'Richmond Hill', 'Scarborough', 'Midtown Toronto',
    'Yonge & Sheppard', 'Finch', 'York Mills', 'Lawrence Park'
  ];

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
              Conveniently Located in North York
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Find a Trusted <br className="hidden md:block" />
              <span className="text-secondary">Osteopath Near You</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Toronto Osteopathy & Wellness is your neighbourhood clinic for expert manual therapy, 
              pain relief, and holistic healing — right here in North York.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-dark mb-6">
                Your Local Osteopathy Clinic in Toronto
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                When you search for an "osteopath near me" in Toronto, you want a practitioner who is 
                experienced, accessible, and genuinely invested in your recovery. At Toronto Osteopathy 
                & Wellness, our registered osteopathic manual practitioner Alok Kumar brings years of 
                clinical expertise to every session, combining traditional osteopathic principles with 
                modern evidence-based techniques.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Located at 335 Sheppard Avenue East in North York, our clinic is easily accessible by 
                TTC (Sheppard-Yonge and Bayview stations are nearby) and offers convenient parking for 
                those driving from across the Greater Toronto Area. Whether you live in Willowdale, 
                Don Mills, Thornhill, or anywhere in the GTA, we are just a short commute away.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Osteopathic manual therapy is a hands-on approach that treats the whole body — not just 
                the symptom. By assessing your posture, joint mobility, fascial tension, and overall 
                structural alignment, we identify the root cause of your pain and develop a personalized 
                treatment plan that promotes lasting recovery.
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
              <h3 className="font-serif text-xl font-bold text-dark mb-6">Clinic Information</h3>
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
                    <p className="text-gray-600">Near Sheppard-Yonge Station (Line 1 & 4)</p>
                    <p className="text-gray-600">Free street parking available</p>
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
            Why Patients Choose Us
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Here's what sets Toronto Osteopathy & Wellness apart from other clinics in the area.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Registered & Experienced',
                desc: 'Alok Kumar is a registered osteopathic manual practitioner with extensive training in craniosacral therapy, visceral manipulation, and musculoskeletal treatment.'
              },
              {
                title: 'Direct Insurance Billing',
                desc: 'We bill directly to most major insurance providers including Sun Life, Manulife, Canada Life, and Green Shield — so you can focus on healing, not paperwork.'
              },
              {
                title: 'Whole-Body Approach',
                desc: 'Rather than treating isolated symptoms, we assess your entire musculoskeletal system to find and address the root cause of your pain or discomfort.'
              },
              {
                title: 'Convenient Location',
                desc: 'Situated on Sheppard Avenue East with easy TTC access and parking, our North York clinic serves patients from across the Greater Toronto Area.'
              },
              {
                title: 'Flexible Scheduling',
                desc: 'With evening and weekend appointments available, we work around your schedule to make quality osteopathic care accessible and convenient.'
              },
              {
                title: 'Multiple Therapies',
                desc: 'From osteopathy and massage therapy to craniosacral therapy and visceral manipulation — we offer a full spectrum of manual therapies under one roof.'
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
            Our osteopathic treatments address a wide range of musculoskeletal and pain conditions.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Back Pain', link: '/back-pain-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sports Injuries', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Sciatica', link: '/sciatica-treatment-toronto' },
              { name: 'TMJ / Jaw Pain', link: '/tmj-treatment-toronto' },
              { name: 'Postural Problems', link: '/services' },
              { name: 'Pregnancy-Related Pain', link: '/services' },
              { name: 'Repetitive Strain Injuries', link: '/services' },
              { name: 'Joint Stiffness & Arthritis', link: '/services' },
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
            Serving These Toronto & GTA Communities
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {nearbyAreas.map((area, i) => (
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
          <h2 className="font-serif text-3xl font-bold mb-4">Ready to Feel Better?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Book your first appointment today and experience the difference expert osteopathic care can make.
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

export default OsteopathNearMePage;
