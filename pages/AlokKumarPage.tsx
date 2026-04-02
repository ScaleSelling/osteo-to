import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, Award, Heart, BookOpen, ChevronRight, Phone, Calendar } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

const AlokKumarPage: React.FC = () => {
  useSEO({
    title: 'Alok Kumar, DOMP — Manual Osteopath Toronto | Toronto Osteopathy & Wellness',
    description: 'Meet Alok Kumar, DOMP, RMT — a registered Manual Osteopath in Toronto with 10+ years of experience. Graduate of McMaster University (Honours Kinesiology) and the Canadian College of Osteopathy.',
    canonical: '/alok-kumar-osteopath-toronto',
  });

  const credentials = [
    {
      icon: <GraduationCap size={22} />,
      title: 'Honours Kinesiology',
      detail: 'McMaster University — Functional Anatomy, Biomechanics & Human Physiology',
    },
    {
      icon: <GraduationCap size={22} />,
      title: 'Diploma of Osteopathic Manual Practice (D.O.M.P.)',
      detail: 'Canadian College of Osteopathy — Thesis on Osteopathic Treatment for Lumbar Disc Herniations',
    },
    {
      icon: <Award size={22} />,
      title: 'Registered Massage Therapist (RMT)',
      detail: 'Registered with the College of Massage Therapists of Ontario',
    },
    {
      icon: <BookOpen size={22} />,
      title: 'Sports Medicine Clinical Experience',
      detail: 'McMaster University Sports Medicine Clinic — Musculoskeletal Conditions & Injury Rehabilitation',
    },
  ];

  const conditions = [
    { label: 'Back & Neck Pain', href: '/back-pain-treatment-toronto' },
    { label: 'Sciatica', href: '/sciatica-treatment-toronto' },
    { label: 'Herniated Discs', href: '/herniated-disc-treatment-toronto' },
    { label: 'Sports Injuries', href: '/sports-injury-osteopathy-toronto' },
    { label: 'Pediatric & Infant Care', href: '/services/pediatric-infant-care' },
    { label: 'TMJ & Jaw Pain', href: '/tmj-treatment-toronto' },
    { label: 'Posture & Alignment', href: '/osteopath-posture-correction' },
    { label: 'Registered Massage Therapy', href: '/services/rmt' },
  ];

  const techniques = [
    'Myofascial Release',
    'Cranial Osteopathy',
    'Visceral Manipulation',
    'Joint Mobilization',
    'Lymphatic Drainage',
    'Soft Tissue Therapy',
    'Trigger Point Release',
    'Postural Re-education',
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-white">

      {/* ── Hero ── */}
      <section className="pt-36 pb-0 md:pt-44 bg-light overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-end">

            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="pb-16"
            >
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-6">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <ChevronRight size={12} />
                <Link to="/about" className="hover:text-primary transition-colors">About</Link>
                <ChevronRight size={12} />
                <span className="text-primary">Alok Kumar</span>
              </nav>

              <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-3 block">
                Manual Osteopath · RMT · Toronto
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-2 leading-tight">
                Alok Kumar
              </h1>
              <p className="text-2xl text-secondary font-semibold mb-6">D.O.M.P., R.M.T.</p>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Alok is a registered Manual Osteopath and Registered Massage Therapist serving Toronto and North York. 
                With over 10 years of clinical experience and a foundation in Kinesiology from McMaster University, 
                he combines science-based assessment with gentle hands-on care to help patients move freely and live without pain.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary/90 transition-colors text-sm"
                >
                  <Calendar size={16} />
                  Book with Alok
                </Link>
                <a
                  href="tel:+16475599716"
                  className="inline-flex items-center gap-2 border border-primary text-primary font-semibold px-6 py-3 rounded-full hover:bg-primary/5 transition-colors text-sm"
                >
                  <Phone size={16} />
                  (647) 559-9716
                </a>
              </div>
            </motion.div>

            {/* Right: Photo */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative flex justify-center md:justify-end"
            >
              <div className="relative w-[340px] md:w-[420px]">
                <div className="absolute -top-8 -left-8 w-full h-full border-2 border-secondary/25 rounded-[40px] hidden md:block" />
                <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl relative z-10">
                  <img
                    src="https://storage.googleapis.com/msgsndr/lFQWsXnC3c92NbQJUtrE/media/69722fd7014576583773182e.webp"
                    alt="Alok Kumar, DOMP, RMT — Manual Osteopath Toronto"
                    className="w-full h-full object-cover"
                    width="420"
                    height="560"
                  />
                </div>
                {/* Credential badge */}
                <div className="absolute bottom-6 -left-6 z-20 bg-white rounded-2xl shadow-lg px-5 py-3 hidden md:block">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Credentials</p>
                  <p className="font-serif font-bold text-primary text-sm">D.O.M.P. · R.M.T.</p>
                  <p className="text-xs text-gray-500">10+ Years Experience</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Credentials Bar ── */}
      <section className="bg-primary text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { stat: '10+', label: 'Years of Practice' },
              { stat: 'D.O.M.P.', label: 'Canadian College of Osteopathy' },
              { stat: 'R.M.T.', label: 'Registered Massage Therapist' },
              { stat: 'McMaster', label: 'Honours Kinesiology' },
            ].map(({ stat, label }) => (
              <div key={stat} className="group hover:-translate-y-1 transition-transform duration-300">
                <p className="font-serif text-2xl md:text-3xl font-bold mb-1">{stat}</p>
                <p className="text-xs md:text-sm text-gray-300 uppercase tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Full Biography ── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-3 block">Background & Story</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-10">The Path to Osteopathy</h2>

            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Alok graduated from McMaster University with a degree in <strong className="text-primary">Honours Kinesiology</strong>. 
                Throughout his studies he worked at McMaster University's sports medicine clinic, where he gained 
                valuable hands-on experience treating a wide variety of musculoskeletal conditions and injuries. 
                His coursework focused on functional anatomy, biomechanics, and human physiology — the foundation 
                that sparked a deep fascination with the human body and its capacity for self-healing.
              </p>

              <p>
                Alok's interest in osteopathy grew from a profoundly moving story. A family friend's son was born 
                with clubbed feet and, at age four, was still unable to walk. The family was told by their physician 
                that surgery was the only option. While the boy was placed on the waiting list, his mother decided 
                to seek out an osteopathic practitioner. The results were remarkable — within six months the boy 
                showed marked improvement, and within two years he was <strong className="text-primary">walking normally, without surgery</strong>. 
                That story changed the course of Alok's career.
              </p>

              <p>
                Inspired by the effectiveness of osteopathic therapy — both for that family and in his own life — 
                Alok committed to becoming a Manual Osteopath. He completed an advanced program at the 
                <strong className="text-primary"> Canadian College of Osteopathy</strong>, writing his thesis on 
                the clinical benefits of osteopathic treatment for lumbar disc herniations.
              </p>

              <blockquote className="border-l-4 border-secondary pl-6 py-2 my-8 bg-light rounded-r-2xl">
                <p className="font-serif text-xl text-primary italic leading-relaxed">
                  "In addition to hands-on treatment, I strongly believe in educating patients on how they can 
                  help themselves resolve their aches and pains. I always explain my treatment protocol and why — 
                  because understanding your body is part of healing it."
                </p>
                <footer className="mt-3 text-sm text-gray-500 not-italic">— Alok Kumar, DOMP, RMT</footer>
              </blockquote>

              <p>
                Today, Alok continues to expand his knowledge through advanced studies and applies a whole-body 
                approach to every patient. He works with people of all ages — from newborns with structural 
                concerns to athletes recovering from injury to adults managing chronic pain — always focused 
                on finding and treating the <em>root cause</em>, not just the symptom.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Education & Credentials ── */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-3 block">Education & Credentials</span>
            <h2 className="font-serif text-3xl font-bold text-primary">Qualifications</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {credentials.map(({ icon, title, detail }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-6 shadow-sm flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  {icon}
                </div>
                <div>
                  <h3 className="font-semibold text-dark mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Techniques ── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-3 block">Hands-On Care</span>
            <h2 className="font-serif text-3xl font-bold text-primary">Treatment Techniques</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Alok uses a variety of gentle, evidence-informed manual therapy techniques tailored to each patient's needs.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {techniques.map((t) => (
              <span
                key={t}
                className="bg-light text-primary border border-primary/20 font-medium text-sm px-5 py-2.5 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Conditions Treated ── */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-3 block">Areas of Focus</span>
            <h2 className="font-serif text-3xl font-bold text-primary">Conditions Alok Treats</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {conditions.map(({ label, href }) => (
              <Link
                key={label}
                to={href}
                className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-primary font-semibold text-sm flex items-center justify-center gap-2 group"
              >
                <span>{label}</span>
                <ChevronRight size={14} className="text-secondary group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <Heart size={28} className="mx-auto mb-6 text-secondary" fill="currentColor" style={{ opacity: 0.7 }} />
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6">Alok's Philosophy</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            Alok believes the body has an innate capacity to heal when the right conditions are created. 
            His role is to remove barriers to that healing — whether structural, mechanical, or functional — 
            and to empower patients with the knowledge to maintain and accelerate their own recovery.
          </p>
          <p className="font-serif text-xl italic text-secondary">
            "My goal is simple: to support your body as it heals naturally so you can move better, feel better, and live fully."
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-3 block">Ready to Start?</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-4">Book with Alok Today</h2>
            <p className="text-gray-500 mb-8 text-lg">
              Serving patients in North York, Toronto, Willowdale, and surrounding areas. 
              Direct billing available for most extended health care plans.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full hover:bg-primary/90 transition-colors"
              >
                <Calendar size={18} />
                Book an Appointment
              </Link>
              <a
                href="tel:+16475599716"
                className="inline-flex items-center gap-2 border border-primary text-primary font-semibold px-8 py-4 rounded-full hover:bg-primary/5 transition-colors"
              >
                <Phone size={18} />
                (647) 559-9716
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-6">
              335 Sheppard Ave E, North York, ON M2N 3B3 &nbsp;·&nbsp; <Link to="/contact" className="text-secondary hover:underline">Get Directions</Link>
            </p>
          </motion.div>
        </div>
      </section>

    </motion.div>
  );
};

export default AlokKumarPage;
