import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What is osteopathy and how does it work?',
    answer: 'Osteopathy is a form of manual healthcare that focuses on diagnosing, treating, and preventing musculoskeletal conditions through hands-on techniques. Osteopathic manual practitioners use their hands to assess your body\'s structure — muscles, joints, ligaments, and connective tissue — and apply gentle techniques such as soft tissue manipulation, joint mobilization, craniosacral therapy, and myofascial release to restore proper alignment, improve circulation, and support your body\'s natural healing processes. Unlike treatments that focus only on the site of pain, osteopathy looks at the whole body to identify root causes of dysfunction.'
  },
  {
    question: 'What conditions can osteopathy treat?',
    answer: 'Osteopathy is effective for a wide range of conditions including back pain (lower and upper), neck pain and stiffness, headaches and migraines, sciatica and nerve pain, TMJ and jaw pain, sports injuries, repetitive strain injuries, postural problems, pregnancy-related discomfort, digestive issues, and stress-related tension. It is suitable for people of all ages, from infants to seniors, and can help with both acute injuries and chronic conditions.'
  },
  {
    question: 'Is osteopathy covered by insurance in Ontario?',
    answer: 'Yes, osteopathic manual therapy is covered by most extended health insurance plans in Ontario. At Toronto Osteopathy & Wellness, we offer direct billing to major insurance providers, which means you typically don\'t need to pay out of pocket and wait for reimbursement. We recommend checking with your specific insurance provider to confirm your coverage details and annual limits. Our front desk team can also help you verify your benefits before your first appointment.'
  },
  {
    question: 'What is the difference between osteopathy and chiropractic?',
    answer: 'While both osteopathy and chiropractic care address musculoskeletal issues, they differ in philosophy and technique. Chiropractic treatment primarily focuses on spinal alignment and typically uses high-velocity, low-amplitude adjustments (joint "cracking"). Osteopathy takes a broader whole-body approach, using a wider variety of gentle techniques including soft tissue work, craniosacral therapy, visceral manipulation, and joint mobilization. Osteopaths assess how all body systems — including muscles, organs, and connective tissue — contribute to your condition, rather than focusing primarily on the spine.'
  },
  {
    question: 'What should I expect during my first osteopathy appointment?',
    answer: 'Your first visit typically lasts about 60 minutes. It begins with a thorough health history discussion covering your symptoms, medical background, lifestyle, and any previous treatments. Your osteopath will then perform a physical assessment, observing your posture, testing your range of motion, and using their hands to feel for areas of restriction or tension. Based on this evaluation, your practitioner will explain their findings, discuss a personalized treatment plan, and begin hands-on treatment during the same session. Wear comfortable, loose-fitting clothing for your visit.'
  },
  {
    question: 'How many osteopathy sessions will I need?',
    answer: 'The number of sessions varies depending on your condition, how long you\'ve had it, and your body\'s response to treatment. Many patients experience noticeable improvement within two to four sessions. Acute injuries may resolve in three to five visits, while chronic or longstanding conditions may require six to ten sessions or more. Your osteopath will discuss a recommended treatment plan after your initial assessment and adjust it based on your progress. Some patients also choose to continue with periodic maintenance treatments to prevent recurrence.'
  },
  {
    question: 'Does osteopathic treatment hurt?',
    answer: 'Osteopathic treatment is generally gentle and should not be painful. Most patients find it deeply relaxing. Some techniques may involve firm pressure on tender areas, which can cause momentary discomfort, but your practitioner will always work within your comfort level and communicate with you throughout the session. It\'s normal to experience mild soreness in the day or two following treatment — similar to post-exercise soreness — as your body adjusts to the changes. This typically resolves quickly on its own.'
  },
  {
    question: 'Do I need a referral from my doctor to see an osteopath?',
    answer: 'No, you do not need a doctor\'s referral to see an osteopathic manual practitioner in Ontario. You can book directly with our clinic. However, if your insurance plan requires a referral for coverage, we recommend checking with your provider. Our clinic also works collaboratively with family doctors, physiotherapists, and other healthcare professionals to ensure comprehensive care when needed.'
  },
  {
    question: 'What is craniosacral therapy?',
    answer: 'Craniosacral therapy (CST) is an ultra-gentle osteopathic technique that works with the craniosacral system — the membranes and cerebrospinal fluid surrounding the brain and spinal cord. Using very light touch (about the weight of a nickel), the practitioner detects and releases restrictions in this system to relieve tension in the central nervous system. CST is particularly effective for headaches, migraines, TMJ pain, stress-related conditions, and nervous system imbalances. Many patients find it profoundly relaxing.'
  },
  {
    question: 'What is visceral manipulation?',
    answer: 'Visceral manipulation is a gentle manual therapy technique that addresses the mobility and function of internal organs (viscera). Every organ in the body is surrounded by connective tissue (fascia) that connects it to the musculoskeletal system. When an organ loses its normal mobility — due to surgery, inflammation, or postural habits — it can create tension that pulls on surrounding structures, potentially causing back pain, digestive discomfort, or other symptoms. Visceral manipulation gently restores organ mobility to reduce these compensatory patterns.'
  },
  {
    question: 'Where is your clinic located and what are your hours?',
    answer: 'Toronto Osteopathy & Wellness is located at 335 Sheppard Avenue East, North York, ON M2N 3B3 — just steps from the Sheppard-Yonge subway station (TTC Lines 1 and 4). Our hours are Wednesday and Thursday from 11 AM to 7 PM, Friday from 4 PM to 7 PM, and Sunday from 10 AM to 5 PM. Free street parking is available on Sheppard Avenue. You can book online or call us at (647) 559-9716.'
  },
  {
    question: 'Can osteopathy help with pregnancy-related pain?',
    answer: 'Yes, osteopathy is a safe and effective option for managing pregnancy-related discomfort. As the body changes during pregnancy — the centre of gravity shifts, ligaments loosen, and the pelvis adapts — many women experience lower back pain, hip pain, sciatica, and pelvic girdle pain. Osteopathic techniques are gentle and can be adapted to each stage of pregnancy. Treatment can help reduce pain, improve pelvic alignment, and support the body through the physical demands of pregnancy and postpartum recovery.'
  },
  {
    question: 'How is osteopathy different from physiotherapy?',
    answer: 'Physiotherapy and osteopathy both aim to reduce pain and improve function, but they differ in approach. Physiotherapy often emphasizes exercise prescription, modalities (like ultrasound or electrical stimulation), and rehabilitation protocols. Osteopathy relies primarily on hands-on manual techniques and takes a whole-body assessment approach, looking at how different body systems interact. Many patients benefit from both disciplines. At our clinic, we focus on the manual therapy component and may recommend complementary exercises or refer to physiotherapy when appropriate.'
  }
];

const FAQPage: React.FC = () => {
  useSEO({
    title: 'Osteopathy FAQ',
    description: 'Find answers to common questions about osteopathy, treatment techniques, insurance coverage, what to expect during your visit, and more. Toronto Osteopathy & Wellness FAQ.',
    canonical: '/faq'
  });

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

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
              Your Questions Answered
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Frequently Asked <br className="hidden md:block" />
              <span className="text-secondary">Questions</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about osteopathy, our clinic, insurance coverage, 
              and what to expect from your treatment.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-8 text-center">
            Common Questions About Osteopathic Treatment
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-cream/50 transition-colors"
                  aria-expanded={openIndex === i}
                >
                  <span className="font-semibold text-dark pr-4">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`text-secondary flex-shrink-0 transition-transform duration-300 ${
                      openIndex === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-dark mb-8 text-center">
            Learn More About Our Services
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: 'What Is Osteopathy?', link: '/what-is-osteopathy' },
              { name: 'Back Pain Treatment', link: '/back-pain-treatment-toronto' },
              { name: 'Neck Pain & Headaches', link: '/neck-pain-treatment-toronto' },
              { name: 'Sports Injury Rehab', link: '/sports-injury-osteopathy-toronto' },
              { name: 'Sciatica Treatment', link: '/sciatica-treatment-toronto' },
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

      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            We're happy to answer any questions you have. Reach out or book a consultation to learn how osteopathy can help you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://osteorehabto.janeapp.com/" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
              Book Your Assessment
            </a>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default FAQPage;
