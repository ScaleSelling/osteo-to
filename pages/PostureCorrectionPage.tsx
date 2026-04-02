import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const BOOK_URL = 'https://osteorehabto.janeapp.com/';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const PostureCorrectionPage: React.FC = () => {
  useSEO({
    title: 'Osteopath for Posture Correction Toronto | Toronto Osteopathy & Wellness',
    description: 'Correct poor posture with osteopathic manual therapy in Toronto. We treat forward head posture, rounded shoulders, kyphosis, and chronic desk pain. Direct insurance billing at our North York clinic.',
    canonical: '/osteopath-posture-correction',
  });

  return (
    <div className="bg-white">

      {/* HERO — CTA above fold */}
      <section className="pt-28 pb-24 bg-gradient-to-br from-[#f0f6f5] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block bg-secondary/15 text-secondary text-sm font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
            Posture Correction
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary leading-tight mb-4">
            Osteopath for Posture<br className="hidden sm:block" /> Correction in Toronto
          </h1>
          <p className="text-gray-600 text-xl mb-6 max-w-2xl">
            Poor posture doesn't fix itself with stretches alone. Osteopathic manual therapy rebalances the structural patterns driving your posture problems — delivering lasting results.
          </p>
          <ul className="space-y-2 mb-8">
            {[
              'Treats the root structural cause of poor posture',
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

      {/* WHY POSTURE PROBLEMS DON'T GO AWAY */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Why Stretching &amp; Exercise Often Aren't Enough</h2>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Most posture advice focuses on strengthening and stretching — but if the underlying structural restrictions in your spine, fascia, and joints aren't addressed, muscles will keep pulling back into the same patterns. Osteopathic manual therapy treats the restrictions directly, so that posture improvements actually hold.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Fascial Restriction', desc: 'Connective tissue restrictions create persistent pulling forces on the spine and shoulders — no amount of stretching fully releases them.' },
              { title: 'Joint Fixation', desc: 'Stuck spinal and rib joints limit normal movement and force compensatory postures that become habitual over time.' },
              { title: 'Muscle Imbalance Patterns', desc: 'Chronic overuse and underuse patterns are driven by structural alignment — treat the structure and the muscles rebalance naturally.' },
            ].map((item) => (
              <div key={item.title} className="bg-[#f0f6f5] p-6 rounded-2xl">
                <h3 className="font-serif text-lg font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONDITIONS WE TREAT */}
      <section className="py-14 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-3">Posture Conditions We Treat</h2>
          <p className="text-gray-600 mb-8 text-lg">Whether your postural issues stem from desk work, old injuries, or lifelong habits, osteopathy can create meaningful, lasting change.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'Forward Head Posture', desc: '"Tech neck" — head jutting forward from hours of screens, causing neck, shoulder, and upper back strain.' },
              { title: 'Rounded Shoulders & Kyphosis', desc: 'Rounded upper back (hunchback) caused by tight chest muscles, fascial restrictions, and weak postural muscles.' },
              { title: 'Anterior Pelvic Tilt', desc: 'Excessive lower back arch driven by tight hip flexors and weak core — a very common cause of chronic lower back pain.' },
              { title: 'Scoliosis-Related Postural Pain', desc: 'Osteopathy doesn\'t correct scoliotic curves, but it significantly reduces the pain and tension they cause.' },
              { title: 'Desk Worker\'s Posture', desc: 'Repetitive strain from prolonged sitting — stiff thoracic spine, tight hips, painful shoulders — comprehensively treated.' },
              { title: 'Post-Surgical Postural Compensation', desc: 'Postural changes that develop after injuries or surgery as the body compensates around the affected area.' },
              { title: 'Uneven Hips & Leg Length Discrepancy', desc: 'Structural or functional asymmetries causing compensatory spinal curves and chronic one-sided pain.' },
              { title: 'Pregnancy & Postpartum Posture', desc: 'Postural shifts from pregnancy weight distribution, breastfeeding, and infant carrying restored through osteopathy.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-3 p-4 bg-white rounded-xl">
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

      {/* WHAT TO EXPECT */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">What to Expect From Posture Treatment</h2>
          <div className="space-y-6">
            {[
              { step: '01', title: 'Postural Assessment', desc: 'We observe your standing posture, movement patterns, and take a detailed history of your daily activities, work setup, and any history of injury or pain.' },
              { step: '02', title: 'Hands-On Structural Treatment', desc: 'Using soft tissue release, joint mobilization, and myofascial techniques, we systematically release the restrictions pulling your body out of alignment.' },
              { step: '03', title: 'Progressive Improvement', desc: 'Postural change requires a series of treatments. Most patients notice reduced pain and tension within 2–3 sessions, with structural alignment improving over 6–10 visits.' },
              { step: '04', title: 'Home Programme', desc: 'You\'ll receive targeted exercises and ergonomic advice specific to your patterns — so the gains from treatment are maintained between sessions.' },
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
          <div className="mt-8 p-5 bg-[#f0f6f5] rounded-2xl">
            <p className="text-gray-700 font-medium">
              <span className="text-primary font-bold">Posture changes take time</span> — but most patients feel noticeably less pain and tension within the first 2–3 sessions, while structural alignment continues to improve throughout the course of treatment.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-12 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
          <blockquote className="text-gray-700 text-xl italic leading-relaxed mb-4">
            "Years of desk work had given me terrible forward head posture and constant shoulder tension. After 6 sessions, my colleagues were commenting on how I was standing differently. The pain is mostly gone too."
          </blockquote>
          <cite className="text-secondary font-semibold not-italic">— James L. — forward head posture &amp; desk worker's back</cite>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-14 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-3">Start Correcting Your Posture Today</h2>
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
            <Link to="/back-pain-treatment-toronto" className="underline hover:text-white">Back pain treatment</Link> &nbsp;·&nbsp;
            <Link to="/neck-pain-treatment-toronto" className="underline hover:text-white">Neck pain treatment</Link> &nbsp;·&nbsp;
            <Link to="/faq" className="underline hover:text-white">Common questions</Link>
          </p>
        </div>
      </section>

    </div>
  );
};

export default PostureCorrectionPage;
