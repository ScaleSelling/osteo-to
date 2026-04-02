import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="bg-white/90 p-6 rounded-xl inline-block">
               <img 
                 src="https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/69722f864a6464f273539844.png" 
                 alt="Toronto Osteopathy & Wellness" 
                 className="h-20 w-auto object-contain"
               />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Restoring health and balance to families in Toronto through professional, compassionate osteopathic care.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-secondary">Our Services</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/services" className="hover:text-white transition-colors">All Services</Link></li>
              <li><Link to="/services/osteopathy" className="hover:text-white transition-colors">Osteopathic Manual Therapy</Link></li>
              <li><Link to="/registered-massage-therapy" className="hover:text-white transition-colors">Registered Massage Therapy</Link></li>
              <li><Link to="/services/pediatric-infant-care" className="hover:text-white transition-colors">Pediatric &amp; Infant Care</Link></li>
              <li><Link to="/pediatric-infant-osteopathy" className="hover:text-white transition-colors">Pediatric Osteopathy</Link></li>
              <li><Link to="/services/general-osteopathy" className="hover:text-white transition-colors">Back Pain Treatment</Link></li>
              <li><Link to="/craniosacral-therapy-toronto" className="hover:text-white transition-colors">Craniosacral Therapy</Link></li>
              <li><Link to="/visceral-manipulation-toronto" className="hover:text-white transition-colors">Visceral Manipulation</Link></li>
              <li><Link to="/what-is-osteopathy" className="hover:text-white transition-colors">What Is Osteopathy?</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-secondary">Areas We Serve</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/osteopath-near-me-toronto" className="hover:text-white transition-colors">Osteopath Near Me</Link></li>
              <li><Link to="/osteopathy-north-york" className="hover:text-white transition-colors">North York</Link></li>
              <li><Link to="/osteopathy-midtown-toronto" className="hover:text-white transition-colors">Midtown Toronto</Link></li>
              <li><Link to="/osteopathy-scarborough" className="hover:text-white transition-colors">Scarborough</Link></li>
              <li><Link to="/osteopathy-east-toronto" className="hover:text-white transition-colors">East Toronto</Link></li>
              <li><Link to="/osteopathy-west-toronto" className="hover:text-white transition-colors">West Toronto</Link></li>
              <li><Link to="/osteopathy-central-toronto" className="hover:text-white transition-colors">Central Toronto</Link></li>
            </ul>

            <h3 className="font-serif font-bold text-lg mt-6 mb-3 text-secondary">Conditions</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/back-pain-treatment-toronto" className="hover:text-white transition-colors">Back Pain</Link></li>
              <li><Link to="/back-pain-sciatica" className="hover:text-white transition-colors">Back Pain &amp; Sciatica</Link></li>
              <li><Link to="/neck-pain-treatment-toronto" className="hover:text-white transition-colors">Neck Pain</Link></li>
              <li><Link to="/sciatica-treatment-toronto" className="hover:text-white transition-colors">Sciatica</Link></li>
              <li><Link to="/herniated-disc-treatment-toronto" className="hover:text-white transition-colors">Herniated Disc</Link></li>
              <li><Link to="/osteopath-posture-correction" className="hover:text-white transition-colors">Posture Correction</Link></li>
              <li><Link to="/sports-injury-osteopathy-toronto" className="hover:text-white transition-colors">Sports Injuries</Link></li>
              <li><Link to="/tmj-treatment-toronto" className="hover:text-white transition-colors">TMJ / Jaw Pain</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-secondary">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-300 mb-6">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>335 Sheppard Ave E<br />North York, ON M2N 3B3</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} />
                <span>+1 (647) 559-9716</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} />
                <span>info@osteowellto.com</span>
              </li>
            </ul>

            <h3 className="font-serif font-bold text-lg mb-3 text-secondary">Clinic Hours</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex justify-between"><span>Wed - Thu</span> <span>11:00 AM - 7:00 PM</span></li>
              <li className="flex justify-between"><span>Friday</span> <span>4:00 PM - 7:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>10:00 AM - 5:00 PM</span></li>
              <li className="flex justify-between"><span className="text-gray-400">Mon, Tue, Sat</span> <span className="text-gray-400">Closed</span></li>
            </ul>

            <div className="mt-5">
              <p className="text-xs text-secondary font-semibold uppercase tracking-wide mb-2">Our Practitioner</p>
              <Link to="/alok-kumar-osteopath-toronto" className="text-sm text-gray-300 hover:text-white transition-colors">
                Alok Kumar, DOMP →
              </Link>
            </div>

            <div className="mt-5">
              <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="inline-block bg-secondary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-secondary/90 transition-colors">
                Book Appointment
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-gray-400 text-center md:text-left space-y-1">
            <p>
              &copy; {new Date().getFullYear()} Toronto Osteopathy & Wellness. All rights reserved.
            </p>
            <p>
              Powered by <a href="https://scaleselling.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-gray-500 underline-offset-2 hover:decoration-white">Scale Selling CRM</a>
            </p>
          </div>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/osteowell.to/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="https://www.facebook.com/toronto.osteopathy.wellness/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="https://www.linkedin.com/company/toronto-osteopathy-wellness/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="https://www.youtube.com/@OsteoWellTo" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
