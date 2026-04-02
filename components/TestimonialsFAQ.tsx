import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronDown, CheckCircle, ExternalLink } from 'lucide-react';

// --- Testimonials Data ---
const reviews = [
  {
    id: 1,
    name: "Sugi Kan",
    date: "January 2025",
    text: "I injured my back and a few friends recommended him to help fix the issue properly. He treated the problem at the root cause and also recommended exercises and adjustments I can do at the gym to prevent the injury from happening again. He’s very knowledgeable, and I’ll definitely be seeing him again. I’m really glad I found a great osteopath",
    initial: "S"
  },
  {
    id: 2,
    name: "Ryan Massier",
    date: "2 months ago",
    text: "I have been going to Alok for several years due to some chronic issues and he is very adept at analyzing and approaching things in a holistic way i.e. figuring out the root of the problem and effectively addressing it to not only help with pain management but also strengthening weak points and correcting the underlying issues. Highly recommended.",
    initial: "R"
  },
  {
    id: 3,
    name: "David",
    date: "3 months ago",
    text: "Had some amazing sessions with Alok. Compared to other osteopaths that I’ve been to, his approach was very unique and I could feel a difference after each session. During our sessions, he would work holistically to find and resolve the root cause. What I found most helpful is that he would explain what he was doing. The clinic location is also very convenient to get to, with free parking and a very cozy space! Highly recommend!!!",
    initial: "D"
  }
];

// --- FAQ Data ---
const faqs = [
  {
    question: "Do you accept insurance?",
    answer: "Yes! Osteopathy is covered by most Extended Health Care (EHC) plans in Ontario (e.g., Sun Life, Manulife, Canada Life). We provide a detailed receipt for you to submit for reimbursement. Direct billing also available."
  },
  {
    question: "Is the treatment painful?",
    answer: "Osteopathy is generally very gentle. While we work on deep structures, we do not use aggressive force. Some patients may feel mild soreness post-treatment (similar to a workout), which typically fades within 24 hours."
  },
  {
    question: "Do I need a doctor's referral?",
    answer: "No, you do not need a referral to see an Osteopathic Manual Practitioner. All are welcome!"
  },
  {
    question: "What should I wear to my appointment?",
    answer: "Please wear comfortable, loose-fitting clothing (like activewear). You will remain fully clothed during the assessment and treatment."
  }
];

const TestimonialsFAQ: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Testimonials Section --- */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
              Patient Stories
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-6">
              Trusted by Toronto Families
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {reviews.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-1 mb-4 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow italic text-sm">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3 mt-auto border-t border-gray-50 pt-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold font-serif">
                    {review.initial}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-dark text-sm">{review.name}</p>
                      <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full flex items-center gap-1 border border-green-100 uppercase tracking-wide font-medium">
                        <CheckCircle size={10} /> Verified
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <a 
              href="https://share.google/aY3APq8gghlpXRqbj"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white bg-white text-primary px-8 py-3 rounded-full font-semibold shadow-sm hover:bg-gray-50 transition-all border-gray-100"
            >
              <span className="w-5 h-5 flex items-center justify-center">
                {/* Google G Logo SVG */}
                <svg viewBox="0 0 24 24" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </span>
              See Our Reviews
              <ExternalLink size={16} className="text-gray-400" />
            </a>
          </div>
        </div>

        {/* --- FAQ Section --- */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary mb-4">
              Common Questions
            </h2>
            <p className="text-gray-600">
              Everything you need to know before your first visit.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-lg text-dark pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-secondary shrink-0"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openFaqIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsFAQ;