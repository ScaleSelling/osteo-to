import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const BOOK_URL = 'https://osteorehabto.janeapp.com/';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const PediatricCarePage: React.FC = () => {
  useSEO({
    title: 'Infant & Pediatric Osteopathy Toronto | Toronto Osteopathy & Wellness',
    description: 'Gentle osteopathic care for infants, babies, and children in Toronto. We treat colic, torticollis, plagiocephaly, ear infections, and growing pains. Direct insurance billing at our North York clinic.',
    canonical: '/services/pediatric-infant-care',
  });

  return (
    <div className="bg-white">

      {/* HERO — CTA above fold */}
      <section className="pt-28 pb-24 bg-gradient-to-br from-[#f0f6f5] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block bg-secondary/15 text-secondary text-sm font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
            Infant &amp; Pediatric Care
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary leading-tight mb-4">
            Gentle Osteopathic Care<br className="hidden sm:block" /> for Infants &amp; Children
          </h1>
          <p className="text-gray-600 text-xl mb-6 max-w-2xl">
            Safe, hands-on treatment for babies, toddlers, and children — from birth trauma and colic to growing pains and ear infections.
          </p>
          <ul className="space-y-2 mb-8">
            {[
              'Extremely gentle — suitable from day one of life',
              'Covered by most extended health insurance plans',
              'Same-week appointments available',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-gray-700 font-medium">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary hover:bg-primary/90 text-white text-lg font-semibold px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-all text-center"
            >
              Book Your Appointment
            </a>
            <a
              href="tel:+16475599716"
              className="inline-block border-2 border-primary text-primary hover:bg-primary/5 text-lg font-semibold px-10 py-4 rounded-full transition-all text-center"
            >
              Call (647) 559-9716
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">Direct billing to Sun Life, Manulife, Great-West Life &amp; more</p>
        </div>
      </section>

      {/* CONDITIONS */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-3">Conditions We Treat in Infants &amp; Children</h2>
          <p className="text-gray-600 mb-8 text-lg">Pediatric osteopathy helps resolve a wide range of conditions that arise during pregnancy, birth, and early development.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'Colic & Digestive Distress', desc: 'Persistent crying, gas, and feeding difficulties often respond quickly to gentle osteopathic techniques.' },
              { title: 'Torticollis (Neck Stiffness)', desc: 'Head tilting or preferring one side resolved through gentle soft tissue release and craniosacral work.' },
              { title: 'Plagiocephaly (Flat Head)', desc: 'Early gentle treatment encourages skull symmetry and reduces the need for helmeting.' },
              { title: 'Birth Trauma', desc: 'Compression or strain from forceps, vacuum delivery, or prolonged labour can be gently resolved.' },
              { title: 'Ear Infections & Congestion', desc: 'Cranial and lymphatic techniques improve drainage and reduce recurrent infections.' },
              { title: 'Growing Pains & Postural Issues', desc: 'Aches and pains from growth spurts, sports, and poor posture addressed early.' },
              { title: 'Breastfeeding Difficulties', desc: 'Jaw tension and cranial asymmetry affecting latch can be effectively treated in newborns.' },
              { title: 'Sleep Disturbances', desc: 'Nervous system dysregulation and cranial tension contributing to poor sleep addressed safely.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-3 p-4 bg-[#f8fbfb] rounded-xl">
                <CheckIcon />
                <div>
                  <h3 className="font-semibold text-primary">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY OSTEOPATHY FOR KIDS */}
      <section className="py-14 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">Why Choose Osteopathy for Your Child?</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Non-Invasive', desc: 'No medication, no manipulation — only the lightest touch techniques appropriate for a developing body.' },
              { title: 'Holistic Approach', desc: 'We consider your child\'s full health history, birth story, and developmental milestones — not just the presenting symptom.' },
              { title: 'Evidence-Informed', desc: 'Pediatric osteopathy is practised by registered practitioners with specialized training in infant and child anatomy.' },
            ].map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-serif text-lg font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT TO EXPECT */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">What to Expect at Your Child's First Visit</h2>
          <div className="space-y-6">
            {[
              { step: '01', title: 'Health History & Birth Story', desc: 'We begin with a thorough conversation about your child\'s birth, feeding, sleep, and any concerns you have. Your insights as a parent are invaluable.' },
              { step: '02', title: 'Gentle Assessment', desc: 'Your practitioner will gently palpate your child\'s skull, spine, and body to identify areas of tension or asymmetry. This is completely painless.' },
              { step: '03', title: 'Hands-On Treatment', desc: 'Using extremely light touch — often less than 5 grams of pressure — we release tension patterns. Babies often relax or fall asleep during treatment.' },
              { step: '04', title: 'Home Advice & Follow-Up', desc: 'You\'ll receive clear guidance on positioning, feeding, and what to expect in the days following treatment.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold text-sm">{item.step}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-primary text-lg">{item.title}</h3>
                  <p className="text-gray-600 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-12 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
          <blockquote className="text-gray-700 text-xl italic leading-relaxed mb-4">
            "Our newborn had severe colic and wouldn't sleep. After two sessions with Alok, she was a completely different baby. I wish we'd gone sooner."
          </blockquote>
          <cite className="text-secondary font-semibold not-italic">— Maya S. — infant colic &amp; sleep</cite>
        </div>
      </section>

      {/* CLINIC INFO + FINAL CTA */}
      <section className="py-14 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-3">Ready to Help Your Child Feel Better?</h2>
          <p className="text-white/80 text-lg mb-6">Located at 335 Sheppard Ave E, North York — steps from the Sheppard-Yonge subway.</p>
          <p className="text-white/70 text-sm mb-8">Wed &amp; Thu 11am–7pm · Fri 4–7pm · Sun 10am–5pm · Direct insurance billing</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-primary text-lg font-semibold px-10 py-4 rounded-full hover:bg-white/90 transition-all shadow-lg"
            >
              Book Your Appointment
            </a>
            <a
              href="tel:+16475599716"
              className="inline-block border-2 border-white/60 text-white text-lg font-semibold px-10 py-4 rounded-full hover:bg-white/10 transition-all"
            >
              Call (647) 559-9716
            </a>
          </div>
          <p className="mt-6 text-white/60 text-sm">
            <Link to="/faq" className="underline hover:text-white">Common questions</Link> &nbsp;·&nbsp;
            <Link to="/services" className="underline hover:text-white">All services</Link>
          </p>
        </div>
      </section>

    </div>
  );
};

export default PediatricCarePage;
