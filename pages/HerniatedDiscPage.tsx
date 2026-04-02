import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const BOOK_URL = 'https://osteorehabto.janeapp.com/';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const HerniatedDiscPage: React.FC = () => {
  useSEO({
    title: 'Herniated Disc Treatment Toronto | Toronto Osteopathy & Wellness',
    description: 'Specialized osteopathic treatment for herniated and bulging discs in Toronto. Relieve nerve pain, sciatica, and disc-related back pain without surgery. Direct insurance billing at our North York clinic.',
    canonical: '/herniated-disc-treatment-toronto',
  });

  return (
    <div className="bg-white">

      {/* HERO — CTA above fold */}
      <section className="pt-28 pb-24 bg-gradient-to-br from-[#f0f6f5] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block bg-secondary/15 text-secondary text-sm font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
            Herniated Disc Treatment
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary leading-tight mb-4">
            Specialized Herniated Disc<br className="hidden sm:block" /> Treatment in Toronto
          </h1>
          <p className="text-gray-600 text-xl mb-6 max-w-2xl">
            Relieve disc pain, nerve compression, and sciatica with osteopathic manual therapy — a proven non-surgical approach that decompresses the spine and reduces inflammation without medication.
          </p>
          <ul className="space-y-2 mb-8">
            {[
              'Non-surgical — no injections, no medication required',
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

      {/* UNDERSTANDING HERNIATED DISCS */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Understanding Herniated &amp; Bulging Discs</h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Spinal discs act as shock absorbers between your vertebrae. When a disc herniates or bulges, it can press on nearby nerves — causing pain, numbness, tingling, or weakness in the back, arms, or legs. Osteopathic manual therapy is one of the most effective non-surgical approaches to relieving this pressure and restoring disc health.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Disc Herniation', desc: 'The inner gel of the disc (nucleus pulposus) pushes through a tear in the outer layer, pressing on nerve roots.' },
              { title: 'Bulging Disc', desc: 'The disc protrudes outward without fully rupturing — still capable of compressing nerves and causing significant pain.' },
              { title: 'Degenerative Disc Disease', desc: 'Age-related disc thinning causing instability, joint stress, and chronic pain — effectively managed with osteopathy.' },
            ].map((item) => (
              <div key={item.title} className="bg-[#f0f6f5] p-6 rounded-2xl">
                <h3 className="font-serif text-lg font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SYMPTOMS & CONDITIONS */}
      <section className="py-14 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-3">Symptoms &amp; Conditions We Treat</h2>
          <p className="text-gray-600 mb-8 text-lg">Disc problems can cause a wide variety of symptoms — many of which are not immediately recognized as disc-related.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'Lower Back Disc Herniation', desc: 'Sharp or aching lower back pain that may worsen with sitting, bending, or sneezing — often with leg pain or sciatica.' },
              { title: 'Sciatica from Disc Compression', desc: 'Shooting pain, burning, or numbness down one leg, caused by disc pressure on the sciatic nerve root.' },
              { title: 'Cervical (Neck) Disc Herniation', desc: 'Disc herniation in the neck causing arm pain, numbness, or weakness — sometimes with headaches.' },
              { title: 'Thoracic Disc Problems', desc: 'Mid-back disc issues causing band-like pain around the ribcage or referred chest tightness.' },
              { title: 'Radiculopathy (Nerve Root Pain)', desc: 'Pain, weakness, or tingling along a specific nerve pathway — caused by disc compression of the exiting nerve root.' },
              { title: 'Foot Drop & Leg Weakness', desc: 'Nerve compression causing leg or foot weakness — addressed alongside medical management when needed.' },
              { title: 'Chronic Post-Disc Surgery Pain', desc: 'Failed back surgery syndrome and persistent pain after disc surgery — managed effectively with osteopathy.' },
              { title: 'Acute Disc Injury (Sudden Onset)', desc: 'Sudden severe back spasm after lifting or twisting — rapid relief through gentle osteopathic techniques.' },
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

      {/* HOW OSTEOPATHY TREATS DISC PROBLEMS */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">How Osteopathy Treats Herniated Discs</h2>
          <div className="space-y-6">
            {[
              { step: '01', title: 'Thorough Assessment', desc: 'We review your imaging (MRI/X-ray) if available, assess your neurological signs, and perform a hands-on structural evaluation to understand the full picture of your disc condition and contributing factors.' },
              { step: '02', title: 'Decompression Techniques', desc: 'Gentle traction, soft tissue release, and joint mobilization create space in the affected spinal segment, reducing pressure on the disc and the compressed nerve root.' },
              { step: '03', title: 'Restoring Spinal Mechanics', desc: 'We address compensatory patterns in the rest of the spine, pelvis, and hips that are loading the damaged disc — removing the ongoing mechanical stress driving your symptoms.' },
              { step: '04', title: 'Reducing Surrounding Muscle Spasm', desc: 'Protective muscle spasm around a herniated disc can become a major pain driver. Myofascial release and craniosacral techniques calm this response quickly.' },
              { step: '05', title: 'Recovery Programme', desc: 'You\'ll receive guidance on positions, movement patterns, and exercises that protect the disc during recovery and prevent re-injury.' },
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
              <span className="text-primary font-bold">Important:</span> Osteopathy works alongside, not instead of, medical care. If you have significant neurological signs or are being investigated by a specialist, we coordinate our treatment to complement your medical management.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-12 bg-[#f0f6f5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl text-center">
          <blockquote className="text-gray-700 text-xl italic leading-relaxed mb-4">
            "I had an L4-L5 disc herniation with sciatica down my right leg. I was terrified of surgery. After 8 sessions with Alok, the sciatica is completely gone and I'm back to running."
          </blockquote>
          <cite className="text-secondary font-semibold not-italic">— Mark T. — L4-L5 disc herniation &amp; sciatica</cite>
        </div>
      </section>

      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-semibold text-secondary uppercase tracking-widest text-center mb-5">From Our Blog</p>
          <div className="space-y-3">
            <Link to="/blog/is-osteopathy-safe-for-herniated-discs-key-facts" className="flex items-center justify-between bg-white rounded-lg px-5 py-4 shadow-sm hover:bg-primary hover:text-white transition-colors group">
              <span className="font-medium text-dark group-hover:text-white transition-colors">Is Osteopathy Safe for Herniated Discs? Key Facts</span>
              <span className="text-secondary group-hover:text-white transition-colors ml-3 shrink-0">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-14 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="font-serif text-3xl font-bold mb-3">Get Relief from Disc Pain — Without Surgery</h2>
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
            <Link to="/back-pain-sciatica" className="underline hover:text-white">Back pain &amp; sciatica</Link> &nbsp;·&nbsp;
            <Link to="/sciatica-treatment-toronto" className="underline hover:text-white">Sciatica treatment</Link> &nbsp;·&nbsp;
            <Link to="/faq" className="underline hover:text-white">Common questions</Link>
          </p>
        </div>
      </section>

    </div>
  );
};

export default HerniatedDiscPage;
