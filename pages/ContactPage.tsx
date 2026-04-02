import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock, Car, Train,
  ChevronRight, ChevronLeft, CheckCircle2, Send, User,
  Activity, Bone, Baby, Heart, Zap, Smile, HelpCircle, Dumbbell
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

type Step = 1 | 2 | 3 | 4 | 5 | 6;
type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormData {
  reason: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}

const TREATMENT_OPTIONS = [
  { label: 'Back & Neck Pain',        icon: Activity },
  { label: 'Headaches & Migraines',   icon: Zap },
  { label: 'Posture & Alignment',     icon: Bone },
  { label: 'Sports Injury Recovery',  icon: Dumbbell },
  { label: 'Infant & Pediatric Care', icon: Baby },
  { label: 'Pregnancy Support',       icon: Heart },
  { label: 'Hip, Knee & Joint Pain',  icon: Bone },
  { label: 'Digestive / Visceral',    icon: Smile },
  { label: 'General Wellness',        icon: Heart },
  { label: 'Not Sure / Other',        icon: HelpCircle },
];

const STEPS: { step: Step; label: string }[] = [
  { step: 1, label: 'Reason' },
  { step: 2, label: 'Name' },
  { step: 3, label: 'Phone' },
  { step: 4, label: 'Email' },
  { step: 5, label: 'Message' },
  { step: 6, label: 'Review' },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

const ContactPage: React.FC = () => {
  useSEO({
    title: 'Contact Us',
    description: 'Book your appointment at Toronto Osteopathy & Wellness. Find our location, hours, and contact information. We offer flexible scheduling for osteopathic treatments.',
    canonical: '/contact'
  });

  const [step, setStep] = useState<Step>(1);
  const [dir, setDir] = useState(1);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formData, setFormData] = useState<FormData>({ reason: '', name: '', phone: '', email: '', message: '' });

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDay = days[new Date().getDay()];
  const schedule = [
    { day: 'Monday',    hours: 'Closed' },
    { day: 'Tuesday',   hours: 'Closed' },
    { day: 'Wednesday', hours: '11:00 AM - 7:00 PM' },
    { day: 'Thursday',  hours: '11:00 AM - 7:00 PM' },
    { day: 'Friday',    hours: '4:00 PM - 7:00 PM' },
    { day: 'Saturday',  hours: 'Closed' },
    { day: 'Sunday',    hours: '10:00 AM - 5:00 PM' },
  ];

  const goTo = (next: Step) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
  };
  const handleNext = () => { if (step < 6) goTo((step + 1) as Step); };
  const handleBack = () => { if (step > 1) goTo((step - 1) as Step); };

  const isStepValid = () => {
    if (step === 1) return formData.reason.trim().length > 0;
    if (step === 2) return formData.name.trim().length > 0;
    if (step === 3) return true;
    if (step === 4) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    if (step === 5) return formData.message.trim().length > 0;
    return true;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && step > 1 && step < 5 && isStepValid()) {
      e.preventDefault();
      handleNext();
    }
  };

  const handleSubmit = async () => {
    setFormStatus('submitting');
    try {
      const nameParts = formData.name.trim().split(/\s+/);
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email: formData.email,
          phone: formData.phone || '',
          reason: formData.reason,
          message: formData.message || '',
        }),
      });
      if (!res.ok) throw new Error('API error');
      setFormStatus('success');
    } catch {
      setFormStatus('error');
    }
  };

  const resetForm = () => {
    setFormData({ reason: '', name: '', phone: '', email: '', message: '' });
    setStep(1);
    setDir(1);
    setFormStatus('idle');
  };

  const progress = ((step - 1) / 5) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white"
    >
      {/* --- Page Header --- */}
      <section className="pt-40 pb-12 md:pt-48 md:pb-16 bg-light">
        <div className="container mx-auto px-4 text-center">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
            We'd Love To Hear From You
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-6">
            Contact & Location
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            Have a question about osteopathy or insurance? Send us a message or visit our clinic in North York.
          </p>
        </div>
      </section>

      {/* --- Main Content Split --- */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Left Column: Info & Hours */}
            <div>
              <div className="mb-12">
                <h2 className="font-serif text-2xl font-bold text-primary mb-8">Clinic Information</h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-secondary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark text-lg">Address</h3>
                      <p className="text-gray-600 leading-relaxed">
                        335 Sheppard Ave E<br />
                        North York, ON M2N 3B3
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-secondary shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark text-lg">Phone</h3>
                      <p className="text-gray-600">
                        <a href="tel:+16475599716" className="hover:text-secondary transition-colors">+1 (647) 559-9716</a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-secondary shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark text-lg">Email</h3>
                      <p className="text-gray-600">
                        <a href="mailto:info@osteowellto.com" className="hover:text-secondary transition-colors">info@osteowellto.com</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Hours Table */}
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                <div className="bg-primary p-4 text-white flex items-center gap-2">
                  <Clock size={20} />
                  <span className="font-serif font-bold tracking-wide">Weekly Schedule</span>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    {schedule.map((item) => {
                      const isToday = item.day === currentDay;
                      return (
                        <li key={item.day} className={`flex justify-between items-center text-sm ${isToday ? 'bg-green-50 -mx-6 px-6 py-2 border-l-4 border-green-500' : ''}`}>
                          <span className={`font-medium ${isToday ? 'text-primary' : 'text-gray-500'}`}>
                            {item.day} {isToday && <span className="ml-2 text-[10px] uppercase font-bold text-green-600 bg-white px-1.5 py-0.5 rounded border border-green-200">Today</span>}
                          </span>
                          <span className={`font-semibold ${isToday ? 'text-green-700' : 'text-dark'}`}>
                            {item.hours}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Wizard Form */}
            <div className="bg-light rounded-[40px] p-8 md:p-12 shadow-inner flex flex-col">
              <h2 className="font-serif text-2xl font-bold text-primary mb-1">Send a Message</h2>
              <p className="text-gray-500 mb-6 text-sm">Fill out the form below and we'll get back to you within 24 hours.</p>

              {formStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 bg-white rounded-2xl p-8 text-center shadow-sm flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-dark mb-2">Message Sent!</h3>
                  <p className="text-gray-500 mb-1">Thank you, <span className="font-semibold text-primary">{formData.name}</span>.</p>
                  <p className="text-gray-500">We'll be in touch within 24 hours.</p>
                  <button onClick={resetForm} className="mt-6 text-sm text-secondary font-semibold hover:text-primary underline">
                    Send another message
                  </button>
                </motion.div>
              ) : formStatus === 'error' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 bg-white rounded-2xl p-8 text-center shadow-sm flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">!</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-dark mb-2">Something went wrong</h3>
                  <p className="text-gray-500 mb-4">We couldn't send your message. Please try again or call us directly at <a href="tel:+16475599716" className="text-primary font-semibold">(647) 559-9716</a>.</p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-2 text-sm text-secondary font-semibold hover:text-primary underline"
                  >
                    Try again
                  </button>
                </motion.div>
              ) : (
                <div className="flex-1 flex flex-col">

                  {/* Step indicator dots */}
                  <div className="flex items-center gap-1.5 mb-4">
                    {STEPS.map(({ step: s, label }) => (
                      <React.Fragment key={s}>
                        <button
                          onClick={() => { if (s < step) goTo(s); }}
                          disabled={s > step}
                          className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-all ${
                            s === step
                              ? 'bg-primary text-white scale-110'
                              : s < step
                              ? 'bg-secondary text-white cursor-pointer hover:bg-primary'
                              : 'bg-gray-200 text-gray-400 cursor-default'
                          }`}
                          aria-label={label}
                        >
                          {s < step ? <CheckCircle2 size={13} /> : s}
                        </button>
                        {s < 6 && (
                          <div className="flex-1 h-0.5 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-secondary transition-all duration-500"
                              style={{ width: s < step ? '100%' : '0%' }}
                            />
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Progress bar */}
                  <div className="h-1 bg-gray-200 rounded-full mb-6 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-secondary to-primary rounded-full"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>

                  {/* Step content */}
                  <div className="flex-1 relative overflow-hidden" style={{ minHeight: step === 1 ? 320 : 220 }}>
                    <AnimatePresence mode="wait" custom={dir}>

                      {/* ── Step 1: Reason / Treatment ── */}
                      {step === 1 && (
                        <motion.div
                          key="step-1"
                          custom={dir}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="absolute inset-0 flex flex-col"
                        >
                          <label className="block font-serif text-xl font-bold text-dark mb-1">
                            What brings you here today?
                          </label>
                          <p className="text-gray-400 text-sm mb-4">Choose the option that best describes your concern.</p>
                          <div className="grid grid-cols-2 gap-2 overflow-y-auto pb-1">
                            {TREATMENT_OPTIONS.map(({ label, icon: Icon }) => {
                              const selected = formData.reason === label;
                              return (
                                <button
                                  key={label}
                                  type="button"
                                  onClick={() => setFormData(d => ({ ...d, reason: label }))}
                                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 text-left text-sm font-semibold transition-all ${
                                    selected
                                      ? 'border-primary bg-primary text-white shadow-md'
                                      : 'border-gray-200 bg-white text-gray-600 hover:border-secondary hover:text-secondary'
                                  }`}
                                >
                                  <Icon size={15} className="shrink-0" />
                                  <span className="leading-tight">{label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}

                      {/* ── Step 2: Name ── */}
                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          custom={dir}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="absolute inset-0 flex flex-col"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm shrink-0">
                              <User size={18} />
                            </div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Step 2 of 6</p>
                          </div>
                          <label className="block font-serif text-xl font-bold text-dark mb-1">What's your name?</label>
                          <p className="text-gray-400 text-sm mb-4">We'll use this to personalise your message.</p>
                          <input
                            autoFocus
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData(d => ({ ...d, name: e.target.value }))}
                            onKeyDown={handleKeyDown}
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:outline-none focus:border-secondary bg-white text-dark text-lg transition-colors"
                            placeholder="Jane Doe"
                          />
                        </motion.div>
                      )}

                      {/* ── Step 3: Phone ── */}
                      {step === 3 && (
                        <motion.div
                          key="step-3"
                          custom={dir}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="absolute inset-0 flex flex-col"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm shrink-0">
                              <Phone size={18} />
                            </div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Step 3 of 6</p>
                          </div>
                          <label className="block font-serif text-xl font-bold text-dark mb-1">Best phone number?</label>
                          <p className="text-gray-400 text-sm mb-4">Optional — we'll only call if needed.</p>
                          <input
                            autoFocus
                            type="tel"
                            value={formData.phone}
                            onChange={e => setFormData(d => ({ ...d, phone: e.target.value }))}
                            onKeyDown={handleKeyDown}
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:outline-none focus:border-secondary bg-white text-dark text-lg transition-colors"
                            placeholder="+1 (647) 559-9716"
                          />
                        </motion.div>
                      )}

                      {/* ── Step 4: Email ── */}
                      {step === 4 && (
                        <motion.div
                          key="step-4"
                          custom={dir}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="absolute inset-0 flex flex-col"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm shrink-0">
                              <Mail size={18} />
                            </div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Step 4 of 6</p>
                          </div>
                          <label className="block font-serif text-xl font-bold text-dark mb-1">Your email address?</label>
                          <p className="text-gray-400 text-sm mb-4">We'll send our reply here.</p>
                          <input
                            autoFocus
                            type="email"
                            value={formData.email}
                            onChange={e => setFormData(d => ({ ...d, email: e.target.value }))}
                            onKeyDown={handleKeyDown}
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:outline-none focus:border-secondary bg-white text-dark text-lg transition-colors"
                            placeholder="jane@example.com"
                          />
                        </motion.div>
                      )}

                      {/* ── Step 5: Message ── */}
                      {step === 5 && (
                        <motion.div
                          key="step-5"
                          custom={dir}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="absolute inset-0 flex flex-col"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm shrink-0">
                              <Mail size={18} />
                            </div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Step 5 of 6</p>
                          </div>
                          <label className="block font-serif text-xl font-bold text-dark mb-1">Anything else to add?</label>
                          <p className="text-gray-400 text-sm mb-4">Share as much or as little as you'd like.</p>
                          <textarea
                            autoFocus
                            rows={4}
                            value={formData.message}
                            onChange={e => setFormData(d => ({ ...d, message: e.target.value }))}
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:outline-none focus:border-secondary bg-white text-dark text-lg transition-colors resize-none"
                            placeholder="Any details about your symptoms, how long you've had them, questions about insurance, etc."
                          />
                        </motion.div>
                      )}

                      {/* ── Step 6: Review ── */}
                      {step === 6 && (
                        <motion.div
                          key="step-6"
                          custom={dir}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="absolute inset-0 flex flex-col"
                        >
                          <label className="block font-serif text-xl font-bold text-dark mb-1">Looks good?</label>
                          <p className="text-gray-400 text-sm mb-4">Review your message before sending.</p>
                          <div className="bg-white rounded-2xl p-5 space-y-3 shadow-sm text-sm overflow-y-auto">
                            <div className="flex items-start gap-3">
                              <Activity size={14} className="text-secondary mt-0.5 shrink-0" />
                              <div>
                                <span className="text-gray-400 text-xs uppercase font-bold block">Reason</span>
                                <span className="text-dark font-semibold">{formData.reason}</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <User size={14} className="text-secondary mt-0.5 shrink-0" />
                              <div>
                                <span className="text-gray-400 text-xs uppercase font-bold block">Name</span>
                                <span className="text-dark font-semibold">{formData.name}</span>
                              </div>
                            </div>
                            {formData.phone && (
                              <div className="flex items-start gap-3">
                                <Phone size={14} className="text-secondary mt-0.5 shrink-0" />
                                <div>
                                  <span className="text-gray-400 text-xs uppercase font-bold block">Phone</span>
                                  <span className="text-dark font-semibold">{formData.phone}</span>
                                </div>
                              </div>
                            )}
                            <div className="flex items-start gap-3">
                              <Mail size={14} className="text-secondary mt-0.5 shrink-0" />
                              <div>
                                <span className="text-gray-400 text-xs uppercase font-bold block">Email</span>
                                <span className="text-dark font-semibold">{formData.email}</span>
                              </div>
                            </div>
                            {formData.message && (
                              <div className="border-t border-gray-100 pt-3">
                                <span className="text-gray-400 text-xs uppercase font-bold block mb-1">Message</span>
                                <p className="text-dark leading-relaxed">{formData.message}</p>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}

                    </AnimatePresence>
                  </div>

                  {/* Navigation buttons */}
                  <div className="flex items-center gap-3 mt-6">
                    {step > 1 && (
                      <button
                        onClick={handleBack}
                        className="flex items-center gap-1 px-5 py-3 rounded-xl border-2 border-gray-200 text-gray-500 font-semibold hover:border-primary hover:text-primary transition-all text-sm"
                      >
                        <ChevronLeft size={16} /> Back
                      </button>
                    )}

                    {step < 6 ? (
                      <button
                        onClick={handleNext}
                        disabled={!isStepValid()}
                        className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 rounded-xl shadow hover:bg-primary/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Continue <ChevronRight size={16} />
                      </button>
                    ) : (
                      <button
                        onClick={handleSubmit}
                        disabled={formStatus === 'submitting'}
                        className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 rounded-xl shadow hover:bg-primary/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {formStatus === 'submitting' ? 'Sending…' : <><Send size={16} /> Send Message</>}
                      </button>
                    )}
                  </div>

                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* --- Getting Here Section --- */}
      <section className="bg-primary py-20 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4">Getting Here</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              We know Toronto traffic can be stressful. Here is the easiest way to reach us.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 flex items-start gap-6 hover:bg-white/20 transition-colors">
              <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg">
                <Car size={28} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold mb-3">By Car</h3>
                <p className="text-gray-300 leading-relaxed mb-4 text-sm">
                  We have dedicated patient parking located at the <strong className="text-white">rear of the building</strong> (enter via the east driveway).
                </p>
                <p className="text-gray-300 leading-relaxed text-sm">
                  Alternatively, there is free 1-hour street parking on the adjacent side streets (Elmhurst Ave and Harlandale Ave).
                </p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 flex items-start gap-6 hover:bg-white/20 transition-colors">
              <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg">
                <Train size={28} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold mb-3">By Transit</h3>
                <p className="text-gray-300 leading-relaxed mb-4 text-sm">
                  We are a short 8-minute walk from <strong className="text-white">Sheppard-Yonge Station</strong> (Line 1 & Line 4).
                </p>
                <p className="text-gray-300 leading-relaxed text-sm">
                  Exit the station onto Sheppard Ave E and walk East. We are located just past the intersection at Wilfred Ave.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Embedded Map --- */}
      <section className="h-[450px] w-full bg-gray-200 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.936655747683!2d-79.39962362377319!3d43.76562797109722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2d26f7a6a70b%3A0x6324a30a70195e6!2s335%20Sheppard%20Ave%20E%2C%20North%20York%2C%20ON%20M2N%203B3!5e0!3m2!1sen!2sca!4v1708891234567!5m2!1sen!2sca"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(100%) contrast(0.9)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Clinic Location Map"
        ></iframe>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-full shadow-xl md:hidden whitespace-nowrap">
          <a href="https://maps.google.com/?q=335+Sheppard+Ave+E,+North+York,+ON+M2N+3B3" target="_blank" rel="noreferrer" className="text-primary font-bold text-sm flex items-center gap-2">
            <MapPin size={16} /> Open in Google Maps
          </a>
        </div>
      </section>

    </motion.div>
  );
};

export default ContactPage;
