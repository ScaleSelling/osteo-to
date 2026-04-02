import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, ScrollText, Users, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const AboutPage: React.FC = () => {
  useSEO({
    title: 'About Us',
    description: 'Meet Alok Kumar, founder of Toronto Osteopathy & Wellness. Learn about our philosophy, credentials, and commitment to holistic healing through osteopathic manual therapy.',
    canonical: '/about'
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white"
    >
      {/* --- Founder Spotlight --- */}
      <section className="pt-40 pb-16 md:pt-48 md:pb-24 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Portrait */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
             <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/69722fd7014576583773182e.webp" 
                  alt="Alok Kumar - Osteopathic Manual Practitioner" 
                  className="w-full h-full object-cover"
                />
             </div>
             {/* Decorative Element behind image */}
             <div className="absolute top-10 -left-10 w-full h-full border-2 border-secondary/30 rounded-[40px] -z-0 hidden md:block" />
          </motion.div>

          {/* Right: Bio */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-4 block">
              Meet Your Therapist
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-6">
              Alok Kumar, <span className="text-2xl text-gray-400 font-normal block sm:inline mt-2 sm:mt-0">D.O.M.P.</span>
            </h1>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light">
              <p>
                Hi, I’m Alok Kumar, an Osteopathic Manual Practitioner in Toronto. For over 10 years, I’ve been helping people relieve chronic pain, recover from injuries, and restore balance to their health.
              </p>
              <p>
                I completed a five-year program at the Canadian College of Osteopathy, where my thesis focused on the benefits of osteopathic treatment for lumbar disc herniations.
              </p>
              <p>
                In my practice, I use a variety of gentle, hands-on techniques—including myofascial release, cranial and visceral osteopathy, joint mobilization, and lymphatic drainage. These approaches allow me to treat not just the symptoms, but the root causes of pain and dysfunction.
              </p>
              <p>
                I work with patients of all ages and often support those with <strong className="text-primary">Chronic Pain, Postural Issues, Pediatric Concerns, TMJ pain, and Concussions.</strong>
              </p>
              <div className="pt-4 flex items-center gap-6">
                 <img src="https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/69849fefc9efe42b7c31d13e.png" alt="Signature" className="h-12 opacity-60" />
                 <Link to="/alok-kumar-osteopath-toronto" className="text-sm text-secondary font-semibold hover:text-primary underline underline-offset-2 transition-colors">
                   Full practitioner profile →
                 </Link>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* --- Credentials Bar --- */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            
            <div className="text-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary group-hover:bg-white group-hover:text-primary transition-colors">
                <Award size={24} />
              </div>
              <h3 className="font-serif text-3xl font-bold mb-1">10+</h3>
              <p className="text-sm text-gray-300 uppercase tracking-wide">Years Experience</p>
            </div>

            <div className="text-center group hover:-translate-y-1 transition-transform duration-300">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary group-hover:bg-white group-hover:text-primary transition-colors">
                <GraduationCap size={24} />
              </div>
              <h3 className="font-serif text-3xl font-bold mb-1">D.O.M.P.</h3>
              <p className="text-sm text-gray-300 uppercase tracking-wide">Canadian College of Osteopathy</p>
            </div>

            <div className="text-center group hover:-translate-y-1 transition-transform duration-300">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary group-hover:bg-white group-hover:text-primary transition-colors">
                <ScrollText size={24} />
              </div>
              <h3 className="font-serif text-3xl font-bold mb-1">Thesis</h3>
              <p className="text-sm text-gray-300 uppercase tracking-wide">Lumbar Disc Research</p>
            </div>

            <div className="text-center group hover:-translate-y-1 transition-transform duration-300">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary group-hover:bg-white group-hover:text-primary transition-colors">
                <Users size={24} />
              </div>
              <h3 className="font-serif text-3xl font-bold mb-1">Holistic</h3>
              <p className="text-sm text-gray-300 uppercase tracking-wide">Root Cause Approach</p>
            </div>

          </div>
        </div>
      </section>

      {/* --- Philosophy Section --- */}
      <section className="bg-light py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <div className="mb-6 inline-block p-3 bg-white rounded-full text-secondary shadow-sm">
            <Heart size={24} fill="currentColor" className="opacity-20" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-8">
            Our Philosophy
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 font-serif leading-relaxed italic mb-8">
            "My goal is simple: to support your body as it heals naturally so you can move better, feel better, and live fully."
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full" />
        </div>
      </section>

      {/* --- Clinic Vibe Gallery --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary mb-4">A Healing Space</h2>
            <p className="text-gray-600">Designed to be your sanctuary from the city stress.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 auto-rows-[250px]">
            {/* Large Hero Image */}
            <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden shadow-md group relative">
               <img 
                 src="https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6972316115885e7c8d81546b.png" 
                 alt="Clinic Reception Area" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
               />
               <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-white font-serif text-lg">Easy to Find & Lots of Parking</span>
               </div>
            </div>

            {/* Top Right */}
            <div className="rounded-3xl overflow-hidden shadow-md group relative">
               <img 
                 src="https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/6983110f1dfc027c223d94b6.jpg" 
                 alt="Treatment Room" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
               />
               <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-white font-serif text-sm">Private Treatment Suites</span>
               </div>
            </div>

            {/* Bottom Right */}
            <div className="rounded-3xl overflow-hidden shadow-md group relative bg-light flex items-center justify-center">
                <img 
                 src="https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/697232faeb392bc08e885e65.png" 
                 alt="Clinic Plants" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
               />
               <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-white font-serif text-sm">Calming Details</span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default AboutPage;