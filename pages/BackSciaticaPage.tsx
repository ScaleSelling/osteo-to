import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const BOOK_URL = 'https://osteorehabto.janeapp.com/';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const BackSciaticaPage: React.FC = () => {
  useSEO({
    title: 'Back Pain & Sciatica Relief Toronto | Toronto Osteopathy & Wellness',
    description: 'Get lasting relief from back pain and sciatica in Toronto. Our osteopathic manual practitioners treat the root cause — no surgery, no medication. Direct insurance billing at our North York clinic.',
    canonical: '/services/general-osteopathy',
  });

  return (
    <div className="bg-white">

      {/* HERO — CTA above fold */}
      <section className="pt-28 pb-24 bg-gradient-to-br from-[#f0f6f5] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block bg-secondary/15 text-secondary text-sm font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
            Back Pain &amp; Sciatica Relief
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary leading-tight mb-4">
            Stop Living With Back Pain.<br className="hidden sm:block" /> Start Moving Again.
          </h1>
          <p className="text-gray-600 text-xl mb-6 max-w-2xl">
            Osteopathic manual therapy treats the root cause of back pain and sciatica — not just the symptoms — with no surgery, no medication, and no lengthy wait times.
          </p>
          <ul className="space-y-2 mb-8">
            {[
              'Most patients feel improvement within 1–3 sessions',
              'Covered by most extended health insurance plans',
              'Same-week appointments — North York, Toronto',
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
          <h2 className="font-serif text-3xl font-bold text-primary mb-3">What We Treat</h2>
          <p className="text-gray-600 mb-8 text-lg">Whether your back pain is acute or chronic, we find the structural cause and resolve it.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'Lower Back Pain', desc: 'Muscle tension, joint stiffness, and lumbar dysfunction causing daily back pain — resolved through targeted manual therapy.' },
              { title: 'Sciatica & Nerve Pain', desc: 'Shooting pain, numbness, or tingling down the leg caused by sciatic nerve compression effectively treated with osteopathy.' },
              { title: 'Herniated & Bulging Discs', desc: 'Gentle decompression techniques relieve pressure on discs and the surrounding nerves without surgery.' },
              { title: 'Chronic Low Back Pain', desc: 'Long-standing pain that hasn\'t responded to other treatments. We identify underlying structural patterns and resolve them.' },
              { title: 'Sacroiliac (SI) Joint Pain', desc: 'SI joint dysfunction causing deep buttock and hip pain — one of the most commonly misdiagnosed causes of back pain.' },
              { title: 'Postural Back Pain', desc: 'Desk-job pain, tech back, and postural imbalances from prolonged sitting — rebalanced through osteopathic treatment.' },
              { title: 'Pregnancy-Related Back Pain', desc: 'Safe, gentle osteopathic care for lower back, pelvic girdle pain, and sciatica during and after pregnancy.' },
              { title: 'Post-Surgical Back Pain', desc: 'Recovery support and pain management after back surgery, helping restore normal movement patterns.' },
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

      {/* HOW IT WORKS */}
      <section className="py-14 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-3">How Osteopathy Relieves Back Pain</h2>
          <p className="text-gray-600 mb-8 text-lg">Unlike treatments that only address the site of pain, osteopathy identifies why the pain is there in the first place.</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Full-Body Assessment', desc: 'We assess your entire spine, pelvis, hips, and posture — because back pain rarely originates from just one spot.' },
              { title: 'Hands-On Treatment', desc: 'Soft tissue release, joint mobilization, and myofascial techniques restore normal movement and reduce nerve irritation.' },
              { title: 'Lasting Results', desc: 'By treating the cause — not the symptom — results are more durable than repeated temporary relief from pain medication.' },
            ].map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-serif text-lg font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 p-5 bg-white rounded-2xl border border-secondary/20">
            <p className="text-gray-700 font-medium">
              <span className="text-primary font-bold">Most patients notice significant improvement within 1–3 sessions.</span>{' '}
              Acute injuries often resolve in 3–5 visits. Chronic conditions typically require 6–10 sessions, with gradual improvement throughout.
            </p>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8">Why Patients Choose Us</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: 'Experienced Practitioner', desc: 'Alok Kumar, DOMP, has treated hundreds of patients with back pain and sciatica in Toronto, with a focus on finding the structural root cause.' },
              { title: 'Direct Insurance Billing', desc: 'We bill Sun Life, Manulife, Great-West Life, and most major insurers directly — no claim forms, no waiting for reimbursement.' },
              { title: 'Convenient North York Location', desc: '335 Sheppard Ave E — steps from Sheppard-Yonge subway. Evening and weekend appointments available.' },
              { title: 'No Referral Needed', desc: 'Book directly — no GP referral required to see our osteopathic manual practitioner.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center flex-shrink-0">
                  <CheckIcon />
                </div>
                <div>
                  <h3 className="font-semibold text-primary">{item.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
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
            "I had chronic lower back pain for 3 years. After 4 sessions with Alok, I was pain-free for the first time in years. I wish I'd come sooner."
          </blockquote>
          <cite className="text-secondary font-semibold not-italic">— David K. — chronic lower back pain &amp; sciatica</cite>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-14 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-3">Ready to Get Out of Pain?</h2>
          <p className="text-white/80 text-lg mb-6">335 Sheppard Ave E, North York — steps from Sheppard-Yonge subway.</p>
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
            <Link to="/back-pain-treatment-toronto" className="underline hover:text-white">Back pain information</Link> &nbsp;·&nbsp;
            <Link to="/sciatica-treatment-toronto" className="underline hover:text-white">Sciatica information</Link>
          </p>
        </div>
      </section>

    </div>
  );
};

export default BackSciaticaPage;
