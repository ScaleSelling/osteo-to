import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const TMJPage: React.FC = () => {
  useSEO({
    title: 'TMJ Treatment Toronto',
    description: 'TMJ and jaw pain treatment in Toronto using osteopathic manual therapy. Relieve jaw clicking, lockjaw, teeth grinding pain, and facial tension at our North York clinic. Gentle, non-invasive approach.',
    canonical: '/tmj-treatment-toronto'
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
              Gentle, Non-Invasive Care
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              TMJ & Jaw Pain <br className="hidden md:block" />
              <span className="text-secondary">Treatment in Toronto</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Expert osteopathic treatment for temporomandibular joint disorders. 
              Relieve jaw pain, clicking, and tension without surgery.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-6">
            Understanding TMJ Disorders
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            The temporomandibular joint (TMJ) is one of the most complex joints in your body. Located 
            on each side of your head where the jawbone meets the skull, this joint allows you to open 
            and close your mouth, chew, speak, and yawn. When this joint becomes dysfunctional — a 
            condition known as temporomandibular disorder (TMD) — it can cause a wide range of 
            symptoms that extend far beyond jaw pain.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            TMJ disorders affect an estimated 10 to 15 percent of adults and are more common in women. 
            The causes are often multifactorial, involving a combination of jaw mechanics, muscle tension, 
            stress, posture, and sometimes trauma. Many people suffer from TMJ-related symptoms for months 
            or years without realizing that effective treatment is available.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            At Toronto Osteopathy & Wellness, we specialize in treating TMJ disorders using a gentle, 
            hands-on osteopathic approach. Our practitioner Alok Kumar understands the intricate 
            relationships between the jaw, skull, neck, and upper back — and how dysfunction in any of 
            these areas can contribute to TMJ symptoms. By addressing the whole picture, we achieve 
            results that go beyond what traditional jaw-focused treatments can offer.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            TMJ Symptoms We Treat
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              'Jaw pain or tenderness',
              'Clicking or popping when opening the mouth',
              'Jaw locking (open or closed)',
              'Difficulty chewing or pain while eating',
              'Ear pain or fullness',
              'Headaches and migraines',
              'Facial pain and tension',
              'Neck and shoulder pain',
              'Teeth grinding (bruxism) effects',
              'Tinnitus (ringing in the ears)'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="text-secondary flex-shrink-0" size={20} />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            The Whole-Body Connection to TMJ
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed">
            What many patients — and even some practitioners — don't realize is that TMJ disorders rarely 
            exist in isolation. The jaw is intimately connected to the cervical spine (neck), the cranial 
            bones, and the hyoid bone in the throat. Tension or misalignment in any of these structures 
            can directly affect how your jaw functions.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            For example, forward head posture — extremely common in people who work at computers — changes 
            the resting position of the jaw and increases tension in the muscles of mastication (chewing). 
            Similarly, stress-related clenching or grinding overloads the TMJ and its surrounding muscles, 
            creating a cycle of pain and dysfunction that can be difficult to break without proper treatment.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Our osteopathic approach addresses all of these factors simultaneously. By treating the neck, 
            skull, and jaw together — along with any contributing factors from the rest of the body — we 
            can achieve comprehensive, lasting relief from TMJ symptoms.
          </p>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Our TMJ Treatment Approach
          </h3>
          <ul className="space-y-3 mb-8">
            {[
              { title: 'Intraoral Techniques', desc: 'Gentle treatment of the muscles inside the mouth (pterygoids and masseter) that directly control jaw movement and are often the primary source of TMJ pain.' },
              { title: 'Cranial Osteopathy', desc: 'Subtle techniques applied to the bones of the skull to improve cranial mobility and reduce mechanical stress on the temporomandibular joint.' },
              { title: 'Cervical Treatment', desc: 'Addressing neck restrictions and muscle tension that contribute to altered jaw mechanics and TMJ-related headaches.' },
              { title: 'Myofascial Release', desc: 'Releasing tension in the facial muscles, jaw muscles, and the fascia connecting the head, neck, and shoulders.' },
              { title: 'Stress & Habit Management', desc: 'Guidance on relaxation techniques, jaw positioning, and daily habits to reduce clenching, grinding, and other behaviours that aggravate TMJ symptoms.' }
            ].map((technique, i) => (
              <li key={i} className="bg-cream rounded-lg p-4">
                <span className="font-semibold text-dark">{technique.title}:</span>{' '}
                <span className="text-gray-600">{technique.desc}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-serif text-2xl font-bold text-dark mb-4">
            Working With Your Dental Team
          </h3>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We believe in a collaborative approach to TMJ care. If you're currently seeing a dentist 
            for a night guard, orthodontic treatment, or other dental work related to your TMJ, 
            osteopathic treatment can complement that care beautifully. By addressing the muscular 
            and structural components of TMJ dysfunction, we help create the optimal conditions for 
            dental appliances to work effectively. We're happy to communicate with your dental team 
            to ensure a coordinated treatment plan.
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
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
              { name: 'Sports Injuries', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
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

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">End Your TMJ Pain Today</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Gentle, effective treatment for jaw pain and TMJ disorders. Book your consultation.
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

export default TMJPage;
