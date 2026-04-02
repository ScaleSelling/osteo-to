import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const SciaticaPage: React.FC = () => {
  useSEO({
    title: 'Sciatica Treatment Toronto',
    description: 'Sciatica treatment in Toronto using osteopathic manual therapy. Relieve sciatic nerve pain, leg numbness, and lower back pain at our North York clinic. Non-surgical, drug-free approach.',
    canonical: '/sciatica-treatment-toronto'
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
              Non-Surgical Pain Relief
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Sciatica Treatment <br className="hidden md:block" />
              <span className="text-secondary">in Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Effective, hands-on treatment for sciatic nerve pain. Reduce inflammation, 
              release nerve compression, and restore your mobility.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            What is Sciatica?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Sciatica refers to pain that radiates along the path of the sciatic nerve — the longest and 
            thickest nerve in your body. This nerve branches from your lower back through your hips and 
            buttocks and runs down each leg. When the sciatic nerve becomes compressed or irritated, it 
            can cause pain, numbness, tingling, or weakness that travels from your lower back through your 
            buttock and down the back of your leg.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Sciatic pain can range from a mild, occasional ache to sharp, burning sensations that make it 
            difficult to stand, walk, or sit comfortably. For some people, the pain is so severe that it 
            significantly impacts their daily life. The good news is that most cases of sciatica respond 
            very well to conservative treatment, and osteopathic manual therapy is one of the most effective 
            non-surgical approaches available.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            At Toronto Osteopathy & Wellness, our practitioner Alok Kumar has extensive experience treating 
            sciatica and related conditions. Through careful assessment and skilled hands-on treatment, we 
            work to identify the exact cause of your sciatic nerve compression and develop a targeted 
            treatment plan to relieve your pain and prevent recurrence.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Common Causes of Sciatica
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Herniated or bulging lumbar disc',
              'Spinal stenosis (narrowing)',
              'Piriformis syndrome',
              'Degenerative disc disease',
              'Spondylolisthesis',
              'SI joint dysfunction',
              'Pregnancy-related compression',
              'Muscle spasm in the lower back or buttock'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-amber-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-semibold text-dark mb-2">Recognizing Sciatica Symptoms</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Sciatica typically affects only one side of the body. Common symptoms include shooting 
                  pain from the lower back down the leg, numbness or tingling in the leg or foot, weakness 
                  in the affected leg, pain that worsens with sitting, and a burning or searing sensation 
                  along the nerve path. If you experience sudden loss of bowel or bladder control, or 
                  progressive weakness in both legs, seek emergency medical attention immediately.
                </p>
              </div>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            How Osteopathy Treats Sciatica
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Osteopathic treatment for sciatica focuses on addressing the mechanical causes of nerve 
            compression. Unlike medication, which only masks the pain, our hands-on approach works to 
            correct the underlying structural issues that are irritating your sciatic nerve.
          </p>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Spinal Mobilization', desc: 'Gentle techniques to restore proper alignment and mobility to the lumbar vertebrae, reducing pressure on the nerve roots where the sciatic nerve originates.' },
              { title: 'Piriformis Release', desc: 'The piriformis muscle in the buttock can compress the sciatic nerve when it becomes tight or spasmed. Targeted soft tissue work releases this muscle to decompress the nerve.' },
              { title: 'Pelvic Balancing', desc: 'Correcting imbalances in the pelvis and sacroiliac joints that may be contributing to uneven pressure on the lumbar spine and sciatic nerve.' },
              { title: 'Fascial Release', desc: 'Releasing restrictions in the fascia along the entire path of the sciatic nerve, from the lower back through the buttock and down the leg.' },
              { title: 'Visceral Techniques', desc: 'Addressing abdominal and pelvic organ restrictions that may be creating tension patterns affecting the lumbar spine and contributing to nerve irritation.' }
            ].map((technique, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{technique.title}:</span>{' '}
                <span className="text-gray-600">{technique.desc}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            What to Expect During Treatment
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            During your initial visit, we'll perform a comprehensive assessment including orthopedic and 
            neurological testing to confirm the diagnosis and identify the specific cause of your sciatica. 
            Treatment is gentle and progressive — we start conservatively and adjust our approach based on 
            your response. Most patients notice improvement within the first few sessions, with significant 
            relief typically achieved within 4 to 6 treatments.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We'll also provide you with specific stretches and exercises to perform at home that complement 
            your in-clinic treatment and accelerate your recovery. Lifestyle modifications such as proper 
            sitting posture, sleeping positions, and lifting techniques will also be discussed to help 
            prevent future episodes of sciatica.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-8 text-center">
            Related Conditions
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sports Injuries', link: '/sports-injury-osteopathy-toronto' },
              { name: 'TMJ / Jaw Pain', link: '/tmj-treatment-toronto' },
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
            <Link to="/blog/osteopathy-vs-chiropractor-for-sciatica-what-helps" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">Osteopathy vs Chiropractor for Sciatica: What Helps?</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Find Relief From Sciatica</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Don't let sciatic nerve pain control your life. Book a consultation today.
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

export default SciaticaPage;
