import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const BOOK_URL = 'https://osteorehabto.janeapp.com/';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const RMTLandingPage: React.FC = () => {
  useSEO({
    title: 'Registered Massage Therapy (RMT) Toronto | Toronto Osteopathy & Wellness',
    description: 'Licensed Registered Massage Therapy in Toronto. Relief from muscle tension, injury recovery, and chronic pain. Direct insurance billing, flexible hours at our North York clinic.',
    canonical: '/registered-massage-therapy',
  });

  return (
    <div className="bg-white">

      {/* HERO — CTA above fold */}
      <section className="pt-28 pb-24 bg-gradient-to-br from-[#f0f6f5] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block bg-secondary/15 text-secondary text-sm font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
            Registered Massage Therapy
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary leading-tight mb-4">
            Registered Massage Therapy<br className="hidden sm:block" /> in Toronto
          </h1>
          <p className="text-gray-600 text-xl mb-6 max-w-2xl">
            Professional RMT massage for pain relief, injury recovery, and stress reduction — covered by most insurance plans. Evening and weekend hours available.
          </p>
          <ul className="space-y-2 mb-8">
            {[
              'Licensed Registered Massage Therapist (RMT)',
              'Covered by most extended health insurance plans',
              'Evening & weekend appointments — North York',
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
              Book Your Massage
            </a>
            <a
              href="tel:+16475599716"
              className="inline-block border-2 border-primary text-primary hover:bg-primary/5 text-lg font-semibold px-10 py-4 rounded-full transition-all text-center"
            >
              Call (647) 559-9716
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">Direct billing to Sun Life, Manulife, Great-West Life &amp; more · Receipts provided for all sessions</p>
        </div>
      </section>

      {/* WHAT WE TREAT */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-3">What Our RMT Treats</h2>
          <p className="text-gray-600 mb-8 text-lg">Registered massage therapy is effective for a wide range of conditions beyond simple relaxation.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'Neck & Shoulder Pain', desc: 'Tension, stiffness, and trigger points in the neck and shoulders — common from desk work and stress.' },
              { title: 'Back Pain & Muscle Spasms', desc: 'Deep tissue and myofascial release techniques for chronic and acute back pain and muscle spasms.' },
              { title: 'Sports & Overuse Injuries', desc: 'Treatment and recovery support for sprains, strains, tendinitis, and repetitive strain injuries.' },
              { title: 'Headaches & Migraines', desc: 'Tension-type headaches and migraines are frequently driven by neck and shoulder muscle tension.' },
              { title: 'Stress & Anxiety', desc: 'Therapeutic massage activates the parasympathetic nervous system, reducing cortisol and promoting recovery.' },
              { title: 'Postural Imbalances', desc: 'Chronic muscle tightness from poor posture, prolonged sitting, or repetitive movements rebalanced effectively.' },
              { title: 'Post-Surgical Recovery', desc: 'Gentle massage supports healing, reduces scar tissue, and restores range of motion after surgery.' },
              { title: 'Pregnancy Massage', desc: 'Safe, supportive massage for pregnancy-related discomfort including back pain, swelling, and fatigue.' },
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

      {/* INSURANCE */}
      <section className="py-12 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-primary mb-3">RMT Is Covered by Insurance</h2>
            <p className="text-gray-600 mb-6">
              Registered Massage Therapy is covered by most extended health benefits plans in Ontario. We direct bill many major insurers, so there's no need to pay upfront and claim later.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Sun Life Financial',
                'Manulife',
                'Great-West Life / Canada Life',
                'Blue Cross',
                'Desjardins',
                'Industrial Alliance',
                'Chamber of Commerce',
                'Most other group benefit plans',
              ].map((insurer) => (
                <div key={insurer} className="flex items-center gap-2 text-gray-700">
                  <CheckIcon />
                  <span>{insurer}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-gray-500">Official RMT receipts provided for all sessions. Contact us if you're unsure about your coverage.</p>
          </div>
        </div>
      </section>

      {/* TYPES OF MASSAGE */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">Massage Techniques We Use</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Swedish Massage', desc: 'Relaxation-focused full-body massage improving circulation, reducing stress, and easing muscle tension.' },
              { title: 'Deep Tissue Massage', desc: 'Targets deeper layers of muscle and fascia to release chronic tension, knots, and adhesions.' },
              { title: 'Myofascial Release', desc: 'Addresses restrictions in the fascial network, effective for chronic pain and postural issues.' },
              { title: 'Trigger Point Therapy', desc: 'Precise pressure on specific muscle trigger points that refer pain to other areas of the body.' },
              { title: 'Sports Massage', desc: 'Pre/post-event treatment and injury recovery focused on the needs of active individuals.' },
              { title: 'Prenatal Massage', desc: 'Safe, supportive massage for all stages of pregnancy to reduce discomfort and promote wellbeing.' },
            ].map((item) => (
              <div key={item.title} className="bg-[#f8fbfb] p-5 rounded-2xl">
                <h3 className="font-serif text-base font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-12 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
          <blockquote className="text-gray-700 text-xl italic leading-relaxed mb-4">
            "The RMT at Toronto Osteopathy & Wellness is incredible. My chronic neck and shoulder tension is finally manageable. Insurance covered most of it too!"
          </blockquote>
          <cite className="text-secondary font-semibold not-italic">— Rachel T. — neck &amp; shoulder tension</cite>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-14 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-3">Book Your RMT Session Today</h2>
          <p className="text-white/80 text-lg mb-6">335 Sheppard Ave E, North York — steps from Sheppard-Yonge subway.</p>
          <p className="text-white/70 text-sm mb-8">Wed &amp; Thu 11am–7pm · Fri 4–7pm · Sun 10am–5pm · Direct insurance billing</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-primary text-lg font-semibold px-10 py-4 rounded-full hover:bg-white/90 transition-all shadow-lg"
            >
              Book Your Massage
            </a>
            <a
              href="tel:+16475599716"
              className="inline-block border-2 border-white/60 text-white text-lg font-semibold px-10 py-4 rounded-full hover:bg-white/10 transition-all"
            >
              Call (647) 559-9716
            </a>
          </div>
          <p className="mt-6 text-white/60 text-sm">
            <Link to="/services/rmt" className="underline hover:text-white">More about RMT</Link> &nbsp;·&nbsp;
            <Link to="/faq" className="underline hover:text-white">Frequently asked questions</Link>
          </p>
        </div>
      </section>

    </div>
  );
};

export default RMTLandingPage;
