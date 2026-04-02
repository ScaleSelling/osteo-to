import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, DollarSign, Calendar, User, Mail, Phone, CheckCircle, Loader2, AlertCircle, ClipboardList } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import IntakeForm from '../components/IntakeForm';

interface CRMCalendar {
  id: string;
  name: string;
  description: string;
  slug: string;
  calendarType: string;
  slotDuration: number;
  slotBuffer: number;
  isActive: boolean;
  teamMembers?: { userId: string }[];
}

interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface ServiceOption {
  id: string;
  name: string;
  price: string;
  priceNum: number;
  duration: string;
  durationMin: number;
  description: string;
  isNewPatient?: boolean;
}

const TIMEZONE = 'America/Toronto';

const SERVICES: ServiceOption[] = [
  {
    id: 'initial-assessment',
    name: 'Initial Assessment & Treatment',
    price: 'CA$140',
    priceNum: 140,
    duration: '1 hr',
    durationMin: 60,
    description: 'For NEW patients. Comprehensive health history intake, informed consent, full body assessment and treatment.',
    isNewPatient: true,
  },
  {
    id: '60-min-follow-up',
    name: '60 Min Follow-Up',
    price: 'CA$140',
    priceNum: 140,
    duration: '1 hr',
    durationMin: 60,
    description: '60-minute osteopathic follow-up treatment session for returning patients.',
  },
  {
    id: '45-min-follow-up',
    name: '45 Min Follow-Up',
    price: 'CA$120',
    priceNum: 120,
    duration: '45 mins',
    durationMin: 45,
    description: '45-minute osteopathic follow-up treatment session for returning patients.',
  },
  {
    id: '30-min-follow-up',
    name: '30 Min Follow-Up',
    price: 'CA$95',
    priceNum: 95,
    duration: '30 mins',
    durationMin: 30,
    description: '30-minute osteopathic follow-up treatment session for returning patients.',
  },
];

const HIDDEN_CALENDARS = ['scale selling', 'ana shevchuk'];

function cleanPractitionerName(calendarName: string): string {
  return calendarName
    .replace(/'s Personal Calendar$/i, '')
    .replace(/Personal Calendar$/i, '')
    .trim();
}

function formatSlotTime(isoString: string) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: TIMEZONE });
}

function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const BookingPage: React.FC = () => {
  useSEO({
    title: 'Book Your Appointment | Toronto Osteopathy & Wellness',
    description: 'Book your osteopathy or massage therapy appointment online. Choose your service, pick a convenient time, and confirm your booking in minutes.',
    canonical: '/book'
  });

  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [selectedService, setSelectedService] = useState<ServiceOption | null>(null);
  const [practitioners, setPractitioners] = useState<CRMCalendar[]>([]);
  const [selectedPractitioner, setSelectedPractitioner] = useState<CRMCalendar | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [slots, setSlots] = useState<Record<string, { slots: string[] }>>({});
  const [contactInfo, setContactInfo] = useState<ContactInfo>({ firstName: '', lastName: '', email: '', phone: '' });

  const [bookedContactId, setBookedContactId] = useState<string | null>(null);
  const [showIntakeForm, setShowIntakeForm] = useState(false);
  const [intakeCompleted, setIntakeCompleted] = useState(false);

  const [loading, setLoading] = useState(false);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/booking/calendars')
      .then(r => { if (!r.ok) throw new Error('Server error'); return r.json(); })
      .then(data => {
        const all: CRMCalendar[] = data.calendars || [];
        const filtered = all.filter(c =>
          c.isActive &&
          !HIDDEN_CALENDARS.some(h => c.name.toLowerCase().includes(h))
        );
        setPractitioners(filtered);
      })
      .catch(() => setError('Unable to load booking information. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  const fetchSlots = useCallback((calendarId: string, year: number, month: number) => {
    setSlotsLoading(true);
    setError(null);
    const startDate = new Date(year, month, 1).getTime();
    const endDate = new Date(year, month + 1, 0, 23, 59, 59).getTime();
    fetch(`/api/booking/slots/${calendarId}?startDate=${startDate}&endDate=${endDate}&timezone=${TIMEZONE}`)
      .then(r => { if (!r.ok) throw new Error('Server error'); return r.json(); })
      .then(data => {
        const slotsData: Record<string, { slots: string[] }> = {};
        for (const [key, value] of Object.entries(data)) {
          if (key !== '_id' && key !== '__v' && typeof value === 'object' && value !== null && 'slots' in value) {
            slotsData[key] = value as { slots: string[] };
          }
        }
        setSlots(slotsData);
      })
      .catch(() => setError('Unable to load available times. Please try again.'))
      .finally(() => setSlotsLoading(false));
  }, []);

  useEffect(() => {
    if (selectedPractitioner) {
      fetchSlots(selectedPractitioner.id, calYear, calMonth);
    }
  }, [selectedPractitioner, calYear, calMonth, fetchSlots]);

  const handleServiceSelect = (service: ServiceOption) => {
    setSelectedService(service);
    setSelectedPractitioner(null);
    setSelectedDate(null);
    setSelectedSlot(null);
    if (practitioners.length === 1) {
      setSelectedPractitioner(practitioners[0]);
      setStep(2);
    } else {
      setStep(2);
    }
  };

  const handlePractitionerSelect = (cal: CRMCalendar) => {
    setSelectedPractitioner(cal);
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleDateSelect = (dateStr: string) => {
    setSelectedDate(dateStr);
    setSelectedSlot(null);
  };

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
    setStep(3);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInfo.firstName || !contactInfo.email) return;
    setStep(4);
  };

  const handleBooking = async () => {
    if (!selectedPractitioner || !selectedSlot || !selectedService || !contactInfo.firstName || !contactInfo.email) return;
    setSubmitting(true);
    setError(null);

    try {
      const contactRes = await fetch('/api/booking/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactInfo)
      });
      const contactData = await contactRes.json();
      if (!contactRes.ok) throw new Error(contactData.error || 'Failed to create contact');

      const cId = contactData.contact?.id;
      if (!cId) throw new Error('Contact creation failed');
      setBookedContactId(cId);

      const slotDate = new Date(selectedSlot);
      const endTime = new Date(slotDate.getTime() + selectedService.durationMin * 60000).toISOString();

      const appointmentRes = await fetch('/api/booking/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          calendarId: selectedPractitioner.id,
          contactId: cId,
          startTime: selectedSlot,
          endTime,
          title: `${selectedService.name} - ${contactInfo.firstName} ${contactInfo.lastName}`.trim()
        })
      });
      const appointmentData = await appointmentRes.json();
      if (!appointmentRes.ok) throw new Error(appointmentData.error || 'Failed to create appointment');

      setStep(5);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again or call us at (647) 559-9716.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const goBack = () => {
    if (step === 2) { setStep(1); setSelectedService(null); setSelectedPractitioner(null); setSelectedDate(null); setSelectedSlot(null); }
    else if (step === 3) { setStep(2); setSelectedSlot(null); }
    else if (step === 4) { setStep(3); }
  };

  const prevMonth = () => {
    const now = new Date();
    if (calYear === now.getFullYear() && calMonth <= now.getMonth()) return;
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
    else setCalMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
    else setCalMonth(m => m + 1);
  };

  const monthName = new Date(calYear, calMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDayOfMonth(calYear, calMonth);
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const totalSteps = 4;
  const displayStep = step <= 4 ? step : 4;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <section className="relative bg-primary text-white pt-40 md:pt-48 pb-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-20" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl mx-auto">
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-4 block">Online Booking</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight">
              Book Your <span className="text-secondary">Appointment</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-xl mx-auto">
              Select your service, choose a convenient time, and confirm your booking in just a few steps.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white min-h-[600px]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">

          {step <= 4 && (
            <div className="flex items-center justify-center mb-10">
              {[1, 2, 3, 4].map(s => (
                <React.Fragment key={s}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-colors ${displayStep >= s ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {displayStep > s ? <CheckCircle size={18} /> : s}
                  </div>
                  {s < totalSteps && <div className={`w-12 sm:w-20 h-1 mx-1 rounded ${displayStep > s ? 'bg-primary' : 'bg-gray-200'}`} />}
                </React.Fragment>
              ))}
            </div>
          )}

          {step <= 4 && (
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                {step > 1 && step <= 4 && (
                  <button onClick={goBack} className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors text-sm font-medium">
                    <ArrowLeft size={16} /> Back
                  </button>
                )}
              </div>
              <div className="text-sm text-gray-400">
                {step === 1 && 'Select a Service'}
                {step === 2 && 'Choose Date & Time'}
                {step === 3 && 'Your Information'}
                {step === 4 && 'Review & Confirm'}
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
              <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-red-700 text-sm">{error}</p>
                <button onClick={() => setError(null)} className="text-red-500 text-xs mt-1 underline">Dismiss</button>
              </div>
            </div>
          )}

          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <h2 className="font-serif text-2xl font-bold text-dark mb-6">Choose Your Service</h2>
              {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 text-primary animate-spin" /></div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {SERVICES.map(service => (
                    <button
                      key={service.id}
                      onClick={() => handleServiceSelect(service)}
                      className="bg-white border-2 border-gray-200 hover:border-primary rounded-xl p-6 text-left transition-all hover:shadow-lg group"
                    >
                      {service.isNewPatient && (
                        <span className="inline-block bg-secondary/10 text-secondary text-xs font-semibold px-2.5 py-1 rounded-full mb-3">New Patients</span>
                      )}
                      <h3 className="font-serif text-lg font-bold text-dark mb-2 group-hover:text-primary transition-colors">{service.name}</h3>
                      <p className="text-gray-500 text-sm mb-4 leading-relaxed">{service.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1"><Clock size={14} /> {service.duration}</span>
                          <span className="flex items-center gap-1"><DollarSign size={14} /> {service.price}</span>
                        </div>
                        <ArrowRight size={18} className="text-gray-300 group-hover:text-primary transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {step === 2 && selectedService && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <h2 className="font-serif text-2xl font-bold text-dark mb-2">Select Date & Time</h2>
              <p className="text-gray-500 text-sm mb-6">{selectedService.name} — {selectedService.duration} — {selectedService.price}</p>

              {practitioners.length > 1 && !selectedPractitioner && (
                <div className="mb-8">
                  <h3 className="font-semibold text-dark mb-3">Choose Your Practitioner</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {practitioners.map(cal => (
                      <button
                        key={cal.id}
                        onClick={() => handlePractitionerSelect(cal)}
                        className="bg-white border-2 border-gray-200 hover:border-primary rounded-xl p-5 text-left transition-all hover:shadow-md group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <User size={20} className="text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-dark group-hover:text-primary transition-colors">{cleanPractitionerName(cal.name)}</p>
                            <p className="text-gray-400 text-xs">View availability</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {practitioners.length > 1 && selectedPractitioner && (
                <div className="mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <User size={16} className="text-primary" />
                  </div>
                  <span className="font-medium text-dark">{cleanPractitionerName(selectedPractitioner.name)}</span>
                  <button
                    onClick={() => { setSelectedPractitioner(null); setSelectedDate(null); setSelectedSlot(null); setSlots({}); }}
                    className="text-xs text-primary underline ml-2"
                  >
                    Change
                  </button>
                </div>
              )}

              {selectedPractitioner && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <div className="bg-white border border-gray-200 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><ArrowLeft size={18} /></button>
                        <h3 className="font-semibold text-dark">{monthName}</h3>
                        <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><ArrowRight size={18} /></button>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                          <div key={d} className="text-xs font-semibold text-gray-400 py-2">{d}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
                        {Array.from({ length: daysInMonth }).map((_, i) => {
                          const day = i + 1;
                          const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                          const hasSlots = slots[dateStr] && slots[dateStr].slots.length > 0;
                          const isPast = dateStr < todayStr;
                          const isSelected = dateStr === selectedDate;
                          return (
                            <button
                              key={day}
                              onClick={() => hasSlots && !isPast && handleDateSelect(dateStr)}
                              disabled={!hasSlots || isPast}
                              className={`aspect-square rounded-lg text-sm font-medium transition-all flex items-center justify-center
                                ${isSelected ? 'bg-primary text-white' : ''}
                                ${hasSlots && !isPast && !isSelected ? 'hover:bg-primary/10 text-dark cursor-pointer bg-secondary/10' : ''}
                                ${(!hasSlots || isPast) ? 'text-gray-300 cursor-default' : ''}
                              `}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                      {slotsLoading && (
                        <div className="flex justify-center py-4"><Loader2 className="w-6 h-6 text-primary animate-spin" /></div>
                      )}
                    </div>
                  </div>

                  <div>
                    {selectedDate ? (
                      <div>
                        <h3 className="font-semibold text-dark mb-3 flex items-center gap-2">
                          <Calendar size={18} className="text-secondary" />
                          {formatDate(selectedDate)}
                        </h3>
                        <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 max-h-[400px] overflow-y-auto pr-1">
                          {(slots[selectedDate]?.slots || []).map(slot => (
                            <button
                              key={slot}
                              onClick={() => handleSlotSelect(slot)}
                              className={`py-3 px-2 rounded-lg text-sm font-medium transition-all border
                                ${selectedSlot === slot
                                  ? 'bg-primary text-white border-primary'
                                  : 'bg-white border-gray-200 hover:border-primary hover:bg-primary/5 text-dark'
                                }`}
                            >
                              {formatSlotTime(slot)}
                            </button>
                          ))}
                        </div>
                        {slots[selectedDate]?.slots.length === 0 && (
                          <p className="text-gray-400 text-sm mt-4">No available slots for this date.</p>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                        <div className="text-center">
                          <Calendar size={40} className="mx-auto mb-3 opacity-30" />
                          <p>Select a highlighted date to see available times</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <h2 className="font-serif text-2xl font-bold text-dark mb-6">Your Information</h2>
              <form onSubmit={handleContactSubmit} className="max-w-lg mx-auto space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name *</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={contactInfo.firstName}
                        onChange={e => setContactInfo(p => ({ ...p, firstName: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                        placeholder="First name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={contactInfo.lastName}
                        onChange={e => setContactInfo(p => ({ ...p, lastName: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                        placeholder="Last name"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={contactInfo.email}
                      onChange={e => setContactInfo(p => ({ ...p, email: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={contactInfo.phone}
                      onChange={e => setContactInfo(p => ({ ...p, phone: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="(416) 555-0123"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                  Continue to Review <ArrowRight size={18} />
                </button>
              </form>
            </motion.div>
          )}

          {step === 4 && selectedService && selectedPractitioner && selectedSlot && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <h2 className="font-serif text-2xl font-bold text-dark mb-6">Review & Confirm</h2>
              <div className="max-w-lg mx-auto">
                <div className="bg-cream rounded-xl p-6 mb-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Service</p>
                      <p className="font-semibold text-dark">{selectedService.name}</p>
                    </div>
                    <span className="text-secondary font-bold">{selectedService.price}</span>
                  </div>
                  <hr className="border-gray-200" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Practitioner</p>
                    <p className="font-semibold text-dark">{cleanPractitionerName(selectedPractitioner.name)}</p>
                  </div>
                  <hr className="border-gray-200" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Date & Time</p>
                    <p className="font-semibold text-dark">{formatDate(selectedDate!)}</p>
                    <p className="text-gray-600">{formatSlotTime(selectedSlot)} — {selectedService.duration}</p>
                  </div>
                  <hr className="border-gray-200" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Patient</p>
                    <p className="font-semibold text-dark">{contactInfo.firstName} {contactInfo.lastName}</p>
                    <p className="text-gray-600 text-sm">{contactInfo.email}</p>
                    {contactInfo.phone && <p className="text-gray-600 text-sm">{contactInfo.phone}</p>}
                  </div>
                  <hr className="border-gray-200" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Location</p>
                    <p className="font-semibold text-dark">Toronto Osteopathy & Wellness</p>
                    <p className="text-gray-600 text-sm">335 Sheppard Ave E, North York, ON M2N 3B3</p>
                  </div>
                </div>

                <p className="text-xs text-gray-400 text-center mb-4">
                  Payment of {selectedService.price} + HST will be collected in-clinic. Direct insurance billing available.
                </p>

                <button
                  onClick={handleBooking}
                  disabled={submitting}
                  className="w-full bg-secondary text-white py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {submitting ? <><Loader2 className="animate-spin" size={18} /> Booking...</> : <><CheckCircle size={18} /> Confirm Booking</>}
                </button>

                <p className="text-xs text-gray-400 text-center mt-4">
                  Need to cancel or reschedule? Call us at <a href="tel:+16475599716" className="text-primary">(647) 559-9716</a>
                </p>
              </div>
            </motion.div>
          )}

          {step === 5 && !showIntakeForm && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
              <div className="text-center max-w-lg mx-auto py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} className="text-green-600" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-dark mb-3">Booking Confirmed!</h2>
                <p className="text-gray-600 mb-8">
                  Your appointment has been booked successfully. You will receive a confirmation email shortly.
                </p>

                {selectedService && selectedPractitioner && selectedSlot && (
                  <div className="bg-cream rounded-xl p-6 mb-8 text-left space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">Service</span>
                      <span className="font-semibold text-dark text-sm">{selectedService.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">Practitioner</span>
                      <span className="font-semibold text-dark text-sm">{cleanPractitionerName(selectedPractitioner.name)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">Date</span>
                      <span className="font-semibold text-dark text-sm">{formatDate(selectedDate!)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">Time</span>
                      <span className="font-semibold text-dark text-sm">{formatSlotTime(selectedSlot)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">Location</span>
                      <span className="font-semibold text-dark text-sm">335 Sheppard Ave E, North York</span>
                    </div>
                  </div>
                )}

                {!intakeCompleted && bookedContactId && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 text-left">
                    <div className="flex items-start gap-3">
                      <ClipboardList size={24} className="text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-dark mb-1">Complete Your Intake Form</h3>
                        <p className="text-sm text-gray-600 mb-4">Save time at your appointment by filling out the health history intake form now. It takes about 5-10 minutes.</p>
                        <button
                          onClick={() => { setShowIntakeForm(true); window.scrollTo(0, 0); }}
                          className="bg-[#2f6055] text-white px-6 py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                        >
                          <ClipboardList size={16} /> Fill Out Intake Form
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {intakeCompleted && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-8 flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
                    <p className="text-sm text-green-800 font-medium">Intake form submitted successfully. Thank you!</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => navigate('/')}
                    className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Back to Home
                  </button>
                  <a
                    href="tel:+16475599716"
                    className="bg-white border-2 border-gray-200 text-dark px-8 py-3 rounded-lg font-semibold hover:border-primary transition-colors"
                  >
                    Call Us
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {step === 5 && showIntakeForm && bookedContactId && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <IntakeForm
                contactId={bookedContactId}
                firstName={contactInfo.firstName}
                lastName={contactInfo.lastName}
                email={contactInfo.email}
                phone={contactInfo.phone}
                onComplete={() => { setShowIntakeForm(false); setIntakeCompleted(true); window.scrollTo(0, 0); }}
                onSkip={() => { setShowIntakeForm(false); window.scrollTo(0, 0); }}
              />
            </motion.div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default BookingPage;
