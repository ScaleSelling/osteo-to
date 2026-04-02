import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, Loader2, Lock } from 'lucide-react';

interface IntakeFormProps {
  contactId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  onComplete: () => void;
  onSkip: () => void;
}

interface ProfileData {
  mobilePhone: string;
  streetAddress: string;
  suiteNumber: string;
  city: string;
  province: string;
  country: string;
  postalCode: string;
  dobMonth: string;
  dobDay: string;
  dobYear: string;
  gender: string;
  occupation: string;
  emergencyContact: string;
  emergencyContactPhone: string;
  emergencyContactRelationship: string;
  referringProfessional: string;
  referringProfessionalPhone: string;
  referringProfessionalEmail: string;
  howDidYouHear: string;
}

interface QuestionnaireData {
  primaryConcerns: string;
  medicalDiagnoses: string;
  currentOccupation: string;
  traumasAccidents: string;
  imagingDone: string;
  pastSurgeries: string;
  exerciseLevel: string;
  sleepPositions: { back: boolean; backNote: string; stomach: boolean; stomachNote: string; sides: boolean; sidesNote: string };
  therapiesTried: {
    massageTherapy: boolean; massageNote: string;
    chiropractic: boolean; chiropracticNote: string;
    physiotherapy: boolean; physiotherapyNote: string;
    naturopathic: boolean; naturopathicNote: string;
    otherOsteo: boolean; otherOsteoNote: string;
  };
  musculoskeletal: { [key: string]: { checked: boolean; note: string } };
  cardiovascular: string[];
  digestion: string[];
  nervous: string[];
  headENT: string[];
  reproductiveUrinary: string[];
  endocrine: string[];
  immuneLymphatic: string[];
  skin: string[];
  mentalHealth: string[];
  womensHealth: { [key: string]: { checked: boolean; note: string } };
  treatmentGoals: string;
}

interface ConsentsData {
  emailNotifications: boolean;
  emailReminder: boolean;
  smsReminder: boolean;
  accuracyOfInfo: boolean;
  privacyConsent: boolean;
  cancellationPolicy: boolean;
  treatmentConsent: boolean;
  signatureType: 'draw' | 'type';
  typedSignature: string;
  hasDrawnSignature: boolean;
}

const PROVINCES = ['Ontario', 'British Columbia', 'Alberta', 'Manitoba', 'Saskatchewan', 'Quebec', 'Nova Scotia', 'New Brunswick', 'Newfoundland and Labrador', 'Prince Edward Island', 'Northwest Territories', 'Nunavut', 'Yukon'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const HOW_HEARD_OPTIONS = ['Google/Search Engine', 'Family/Friend', 'Social Media', 'Healthcare Professional', 'Other'];

const MUSCULOSKELETAL_ITEMS = [
  'Acute muscle and joint pain', 'Chronic muscle and joint pain', 'Swollen/stiff joints',
  'Numbness in face, arms or hands, legs or feet', 'Disc bulges or herniations', 'Muscle weakness',
  'Back pain', 'Jaw pain', 'Rheumatoid arthritis', 'Osteoarthritis', 'Spondylolisthesis',
  'Tendonitis/Bursitis', 'Scoliosis', 'Artificial joints, pins, or wires', 'Bakers cyst'
];
const CARDIOVASCULAR_ITEMS = [
  'Chest pains', 'High blood pressure', 'Bronchitis', 'Pain in left arm, shoulder, neck, up to the jaw',
  'Low blood pressure', 'Pneumonia', 'Heart palpitations', 'Stroke', 'Emphysema', 'Pacemaker',
  'Chronic cough/cold/flu', 'Anaemia', 'Heart disease', 'Shortness of breath', 'Deep vein thrombosis',
  'Heart attack', 'Asthma', 'Varicose veins'
];
const DIGESTION_ITEMS = [
  'Nausea', "Crohn's disease", 'Gall stones', 'Food sensitivities', 'Diabetes', 'Hepatitis',
  'Loss/increase in appetite', 'Chronic bloating', 'Cirrhosis or fatty liver',
  'Recent or sudden weight gain or weight loss', 'Acid reflux', 'Haemorrhoids', 'IBS', 'Ulcer(s)',
  'Constipation', 'Colitis', 'Hiatal hernia', 'Diarrhea'
];
const NERVOUS_ITEMS = [
  'Paralysis', 'Muscle weakness', 'Fibromyalgia', 'Stroke or aneurysm', 'Epilepsy', "Parkinson's",
  'Numbness/tingling sensation', 'Fainting', 'Other', 'Balance loss', 'Multiple Sclerosis'
];
const HEAD_ENT_ITEMS = [
  'Headaches/Migraines', 'Congested sinuses', 'Difficulty swallowing', 'Dizziness/Vertigo',
  'Loss of smell/taste', 'Dental surgery (implants, crowns, recent extractions)', 'Loss of vision',
  'Memory loss', 'Hair loss', 'Earaches', 'Fatigue/Sleep disorder', 'Tinnitus/hearing loss or dysfunction',
  'Chronic laryngitis/pharyngitis/tonsilitis'
];
const REPRO_URINARY_ITEMS = [
  'Kidney stones', 'Urgency', 'Prostate dysfunction', 'Kidney failure', 'Bladder prolapse',
  'Sexual dysfunction', 'Painful urination', 'Chronic urinary tract infections', 'Fertility issues',
  'Incontinence', 'Chronic yeast infections'
];
const ENDOCRINE_ITEMS = [
  'Hormone imbalance', 'Hypo Thyroid', 'Hyper Thyroid', 'Pancreatic dysfunction',
  'Pituitary gland dysfunction', 'Pineal gland dysfunction', 'Gonadal dysfunction'
];
const IMMUNE_ITEMS = ['Edema', 'Lymphedema', 'Autoimmune disorder', 'Cancer'];
const SKIN_ITEMS = ['Sensitive skin/rashes', 'Eczema/psoriasis', 'Acne', 'Herpes', 'Parasitic infections', 'Dermatitis'];
const MENTAL_HEALTH_ITEMS = ['Anxiety', 'Depression', 'Bipolar disorder', 'OCD', 'Substance abuse', 'ADD/ADHD'];
const WOMENS_HEALTH_ITEMS = [
  'Pain, heaviness, or irregular menstruation', 'Endometriosis', 'Pregnancy(s)', 'Prolapse', 'Menopausal'
];

function initMusculoskeletalData(): { [key: string]: { checked: boolean; note: string } } {
  const data: { [key: string]: { checked: boolean; note: string } } = {};
  MUSCULOSKELETAL_ITEMS.forEach(item => { data[item] = { checked: false, note: '' }; });
  return data;
}

function initWomensHealthData(): { [key: string]: { checked: boolean; note: string } } {
  const data: { [key: string]: { checked: boolean; note: string } } = {};
  WOMENS_HEALTH_ITEMS.forEach(item => { data[item] = { checked: false, note: '' }; });
  return data;
}

const IntakeForm: React.FC<IntakeFormProps> = ({ contactId, firstName, lastName, email, phone, onComplete, onSkip }) => {
  const [intakeStep, setIntakeStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [profile, setProfile] = useState<ProfileData>({
    mobilePhone: phone || '',
    streetAddress: '', suiteNumber: '', city: '', province: '', country: 'Canada', postalCode: '',
    dobMonth: '', dobDay: '', dobYear: '', gender: '', occupation: '',
    emergencyContact: '', emergencyContactPhone: '', emergencyContactRelationship: '',
    referringProfessional: '', referringProfessionalPhone: '', referringProfessionalEmail: '',
    howDidYouHear: ''
  });

  const [questionnaire, setQuestionnaire] = useState<QuestionnaireData>({
    primaryConcerns: '', medicalDiagnoses: '', currentOccupation: '', traumasAccidents: '',
    imagingDone: '', pastSurgeries: '', exerciseLevel: '',
    sleepPositions: { back: false, backNote: '', stomach: false, stomachNote: '', sides: false, sidesNote: '' },
    therapiesTried: {
      massageTherapy: false, massageNote: '', chiropractic: false, chiropracticNote: '',
      physiotherapy: false, physiotherapyNote: '', naturopathic: false, naturopathicNote: '',
      otherOsteo: false, otherOsteoNote: ''
    },
    musculoskeletal: initMusculoskeletalData(),
    cardiovascular: [], digestion: [], nervous: [], headENT: [], reproductiveUrinary: [],
    endocrine: [], immuneLymphatic: [], skin: [], mentalHealth: [],
    womensHealth: initWomensHealthData(),
    treatmentGoals: ''
  });

  const [consents, setConsents] = useState<ConsentsData>({
    emailNotifications: true, emailReminder: true, smsReminder: false,
    accuracyOfInfo: false, privacyConsent: false, cancellationPolicy: false, treatmentConsent: false,
    signatureType: 'type', typedSignature: '', hasDrawnSignature: false
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    canvas.width = canvas.offsetWidth * ratio;
    canvas.height = canvas.offsetHeight * ratio;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(ratio, ratio);
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#000';
    }
  }, []);

  useEffect(() => {
    if (intakeStep === 3 && consents.signatureType === 'draw') {
      setTimeout(resizeCanvas, 100);
      window.addEventListener('resize', resizeCanvas);
      return () => window.removeEventListener('resize', resizeCanvas);
    }
  }, [intakeStep, consents.signatureType, resizeCanvas]);

  const getCanvasCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    isDrawingRef.current = true;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCanvasCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCanvasCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawingRef.current) {
      isDrawingRef.current = false;
      setConsents(p => ({ ...p, hasDrawnSignature: true }));
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setConsents(p => ({ ...p, hasDrawnSignature: false }));
    }
  };

  const toggleCheckboxArray = (arr: string[], item: string): string[] => {
    return arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item];
  };

  const buildNotesText = (): string => {
    const lines: string[] = [];
    lines.push('=== HEALTH HISTORY INTAKE FORM ===');
    lines.push(`Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`);
    lines.push('');

    lines.push('--- PROFILE INFORMATION ---');
    lines.push(`Name: ${firstName} ${lastName}`);
    lines.push(`Email: ${email}`);
    lines.push(`Mobile Phone: ${profile.mobilePhone}`);
    lines.push(`Address: ${profile.streetAddress}${profile.suiteNumber ? ', ' + profile.suiteNumber : ''}`);
    lines.push(`City: ${profile.city}, ${profile.province}, ${profile.country} ${profile.postalCode}`);
    lines.push(`Date of Birth: ${profile.dobMonth} ${profile.dobDay}, ${profile.dobYear}`);
    lines.push(`Gender: ${profile.gender}`);
    lines.push(`Occupation: ${profile.occupation}`);
    lines.push(`Emergency Contact: ${profile.emergencyContact} (${profile.emergencyContactRelationship}) - ${profile.emergencyContactPhone}`);
    if (profile.referringProfessional) {
      lines.push(`Referring Professional: ${profile.referringProfessional}`);
      if (profile.referringProfessionalPhone) lines.push(`  Phone: ${profile.referringProfessionalPhone}`);
      if (profile.referringProfessionalEmail) lines.push(`  Email: ${profile.referringProfessionalEmail}`);
    }
    lines.push(`How Did You Hear About Us: ${profile.howDidYouHear}`);
    lines.push('');

    lines.push('--- HEALTH HISTORY QUESTIONNAIRE ---');
    lines.push(`Primary Concern(s): ${questionnaire.primaryConcerns || 'N/A'}`);
    lines.push(`Medical Diagnoses: ${questionnaire.medicalDiagnoses || 'N/A'}`);
    lines.push(`Current/Past Occupation: ${questionnaire.currentOccupation || 'N/A'}`);
    lines.push(`Traumas/Accidents/Injuries: ${questionnaire.traumasAccidents || 'N/A'}`);
    lines.push(`Imaging Done: ${questionnaire.imagingDone || 'N/A'}`);
    lines.push(`Past Surgeries: ${questionnaire.pastSurgeries || 'N/A'}`);
    lines.push(`Exercise/Activity Level: ${questionnaire.exerciseLevel || 'N/A'}`);
    lines.push('');

    lines.push('Sleep Position:');
    const sp = questionnaire.sleepPositions;
    if (sp.back) lines.push(`  Back${sp.backNote ? ': ' + sp.backNote : ''}`);
    if (sp.stomach) lines.push(`  Stomach${sp.stomachNote ? ': ' + sp.stomachNote : ''}`);
    if (sp.sides) lines.push(`  Sides${sp.sidesNote ? ': ' + sp.sidesNote : ''}`);
    if (!sp.back && !sp.stomach && !sp.sides) lines.push('  N/A');
    lines.push('');

    lines.push('Other Therapies Tried:');
    const tt = questionnaire.therapiesTried;
    if (tt.massageTherapy) lines.push(`  Massage Therapy${tt.massageNote ? ': ' + tt.massageNote : ''}`);
    if (tt.chiropractic) lines.push(`  Chiropractic${tt.chiropracticNote ? ': ' + tt.chiropracticNote : ''}`);
    if (tt.physiotherapy) lines.push(`  Physiotherapy${tt.physiotherapyNote ? ': ' + tt.physiotherapyNote : ''}`);
    if (tt.naturopathic) lines.push(`  Naturopathic Medicine${tt.naturopathicNote ? ': ' + tt.naturopathicNote : ''}`);
    if (tt.otherOsteo) lines.push(`  Other Osteopathic Practitioner${tt.otherOsteoNote ? ': ' + tt.otherOsteoNote : ''}`);
    if (!tt.massageTherapy && !tt.chiropractic && !tt.physiotherapy && !tt.naturopathic && !tt.otherOsteo) lines.push('  None');
    lines.push('');

    const addCheckedItems = (title: string, items: { [key: string]: { checked: boolean; note: string } }) => {
      const checked = Object.entries(items).filter(([, v]) => v.checked);
      if (checked.length > 0) {
        lines.push(`${title}:`);
        checked.forEach(([k, v]) => lines.push(`  - ${k}${v.note ? ': ' + v.note : ''}`));
        lines.push('');
      }
    };

    const addCheckedList = (title: string, items: string[]) => {
      if (items.length > 0) {
        lines.push(`${title}: ${items.join(', ')}`);
        lines.push('');
      }
    };

    addCheckedItems('Musculoskeletal Issues', questionnaire.musculoskeletal);
    addCheckedList('Cardiovascular/Respiratory', questionnaire.cardiovascular);
    addCheckedList('Digestion & Elimination', questionnaire.digestion);
    addCheckedList('Nervous System', questionnaire.nervous);
    addCheckedList('Head/ENT', questionnaire.headENT);
    addCheckedList('Reproductive/Urinary', questionnaire.reproductiveUrinary);
    addCheckedList('Endocrine System', questionnaire.endocrine);
    addCheckedList('Immune & Lymphatic', questionnaire.immuneLymphatic);
    addCheckedList('Skin', questionnaire.skin);
    addCheckedList('Mental Health', questionnaire.mentalHealth);
    addCheckedItems("Women's Health", questionnaire.womensHealth);

    lines.push(`Treatment Goals: ${questionnaire.treatmentGoals || 'N/A'}`);
    lines.push('');

    lines.push('--- CONSENTS ---');
    lines.push(`Accuracy of Information: ${consents.accuracyOfInfo ? 'Agreed' : 'Not agreed'}`);
    lines.push(`Privacy & Sharing of Information: ${consents.privacyConsent ? 'Agreed' : 'Not agreed'}`);
    lines.push(`Cancellation Policy: ${consents.cancellationPolicy ? 'Acknowledged' : 'Not acknowledged'}`);
    lines.push(`Consent to Osteopathic Manual Therapy: ${consents.treatmentConsent ? 'Consented' : 'Not consented'}`);
    lines.push(`Email Notifications: ${consents.emailNotifications ? 'Yes' : 'No'}`);
    lines.push(`Email Reminders: ${consents.emailReminder ? 'Yes' : 'No'}`);
    lines.push(`SMS Reminders: ${consents.smsReminder ? 'Yes' : 'No'}`);

    return lines.join('\n');
  };

  const getSignatureData = (): string => {
    if (consents.signatureType === 'type') return `Typed: ${consents.typedSignature}`;
    const canvas = canvasRef.current;
    if (canvas) {
      try {
        return canvas.toDataURL('image/png');
      } catch { return 'Drawn signature provided (data unavailable)'; }
    }
    return 'Drawn signature provided';
  };

  const handleSubmit = async () => {
    if (!consents.accuracyOfInfo || !consents.privacyConsent || !consents.cancellationPolicy || !consents.treatmentConsent) {
      setError('Please agree to all required consents before submitting.');
      return;
    }
    if (consents.signatureType === 'type' && !consents.typedSignature.trim()) {
      setError('Please provide your signature.');
      return;
    }
    if (consents.signatureType === 'draw' && !consents.hasDrawnSignature) {
      setError('Please draw your signature.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const signatureData = getSignatureData();
      const notesText = buildNotesText();
      const notes = `${notesText}\nSignature: ${signatureData.startsWith('data:') ? 'Drawn signature captured (image data attached)' : signatureData}`;
      const res = await fetch('/api/booking/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contactId, notes, signature: signatureData.startsWith('data:') ? signatureData : undefined })
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit intake form');
      }
      onComplete();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2f6055]/30 focus:border-[#2f6055] transition-all";
  const selectClass = inputClass;
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const requiredSpan = <span className="text-gray-400 font-normal italic text-xs ml-1">Required</span>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-center mb-6 gap-2">
        {[1, 2, 3].map(s => (
          <React.Fragment key={s}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs transition-colors ${intakeStep >= s ? 'bg-[#2f6055] text-white' : 'bg-gray-200 text-gray-500'}`}>
              {intakeStep > s ? <CheckCircle size={14} /> : s}
            </div>
            {s < 3 && <div className={`w-10 sm:w-16 h-0.5 mx-1 rounded ${intakeStep > s ? 'bg-[#2f6055]' : 'bg-gray-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-sm text-red-700">
          {error}
          <button onClick={() => setError(null)} className="text-red-500 text-xs ml-2 underline">Dismiss</button>
        </div>
      )}

      {intakeStep === 1 && (
        <div>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-light text-gray-800 mb-2">Profile Information — <span className="text-[#2f6055]">Step 1 of 3</span></h2>
            <p className="text-gray-500 text-sm italic">Health History Intake Form</p>
            <p className="text-sm text-gray-600 mt-4">Please take a moment to fill out our intake form before your visit. All information is kept completely confidential.</p>
          </div>

          <div className="bg-gray-100 rounded p-3 mb-6 text-center text-sm text-gray-600 flex justify-center items-center gap-2">
            <Lock size={14} />
            <span>Name and email are pre-filled from your booking.</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className={labelClass}>First Name</label>
              <input type="text" value={firstName} readOnly className={`${inputClass} bg-gray-100 text-gray-500 cursor-not-allowed`} />
            </div>
            <div>
              <label className={labelClass}>Last Name</label>
              <input type="text" value={lastName} readOnly className={`${inputClass} bg-gray-100 text-gray-500 cursor-not-allowed`} />
            </div>
          </div>
          <div className="mb-6">
            <label className={labelClass}>Email</label>
            <input type="email" value={email} readOnly className={`${inputClass} bg-gray-100 text-gray-500 cursor-not-allowed`} />
          </div>

          <div className="mb-4">
            <label className={labelClass}>Mobile Phone {requiredSpan}</label>
            <input type="tel" value={profile.mobilePhone} onChange={e => setProfile(p => ({ ...p, mobilePhone: e.target.value }))} className={inputClass} placeholder="(416) 555-0123" />
          </div>

          <div className="space-y-4 mb-4">
            <div>
              <label className={labelClass}>Street Address {requiredSpan}</label>
              <input type="text" value={profile.streetAddress} onChange={e => setProfile(p => ({ ...p, streetAddress: e.target.value }))} className={inputClass} />
            </div>
            <div>
              <input type="text" value={profile.suiteNumber} onChange={e => setProfile(p => ({ ...p, suiteNumber: e.target.value }))} className={inputClass} placeholder="Suite Number (optional)" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>City {requiredSpan}</label>
                <input type="text" value={profile.city} onChange={e => setProfile(p => ({ ...p, city: e.target.value }))} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Province {requiredSpan}</label>
                <select value={profile.province} onChange={e => setProfile(p => ({ ...p, province: e.target.value }))} className={selectClass}>
                  <option value="">Select a Province...</option>
                  {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Country {requiredSpan}</label>
                <select value={profile.country} onChange={e => setProfile(p => ({ ...p, country: e.target.value }))} className={selectClass}>
                  <option value="Canada">Canada</option>
                  <option value="United States">United States</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Postal Code {requiredSpan}</label>
                <input type="text" value={profile.postalCode} onChange={e => setProfile(p => ({ ...p, postalCode: e.target.value }))} className={inputClass} />
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label className={labelClass}>Date of Birth {requiredSpan}</label>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Month</label>
                <select value={profile.dobMonth} onChange={e => setProfile(p => ({ ...p, dobMonth: e.target.value }))} className={selectClass}>
                  <option value="">Select...</option>
                  {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Day</label>
                <input type="text" value={profile.dobDay} onChange={e => setProfile(p => ({ ...p, dobDay: e.target.value }))} className={inputClass} placeholder="DD" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Year</label>
                <input type="text" value={profile.dobYear} onChange={e => setProfile(p => ({ ...p, dobYear: e.target.value }))} className={inputClass} placeholder="YYYY" />
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label className={labelClass}>Gender {requiredSpan}</label>
            <input type="text" value={profile.gender} onChange={e => setProfile(p => ({ ...p, gender: e.target.value }))} className={inputClass} />
          </div>

          <div className="mb-4">
            <label className={labelClass}>Occupation {requiredSpan}</label>
            <input type="text" value={profile.occupation} onChange={e => setProfile(p => ({ ...p, occupation: e.target.value }))} className={inputClass} />
          </div>

          <div className="mb-4">
            <label className={labelClass}>Emergency Contact {requiredSpan}</label>
            <input type="text" value={profile.emergencyContact} onChange={e => setProfile(p => ({ ...p, emergencyContact: e.target.value }))} className={inputClass} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className={labelClass}>Emergency Contact Phone {requiredSpan}</label>
              <input type="text" value={profile.emergencyContactPhone} onChange={e => setProfile(p => ({ ...p, emergencyContactPhone: e.target.value }))} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Emergency Contact Relationship {requiredSpan}</label>
              <input type="text" value={profile.emergencyContactRelationship} onChange={e => setProfile(p => ({ ...p, emergencyContactRelationship: e.target.value }))} className={inputClass} />
            </div>
          </div>

          <div className="mb-4">
            <label className={labelClass}>Name of Referring Professional</label>
            <input type="text" value={profile.referringProfessional} onChange={e => setProfile(p => ({ ...p, referringProfessional: e.target.value }))} className={inputClass} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className={labelClass}>Referring Professional Phone</label>
              <input type="text" value={profile.referringProfessionalPhone} onChange={e => setProfile(p => ({ ...p, referringProfessionalPhone: e.target.value }))} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Referring Professional Email</label>
              <input type="email" value={profile.referringProfessionalEmail} onChange={e => setProfile(p => ({ ...p, referringProfessionalEmail: e.target.value }))} className={inputClass} />
            </div>
          </div>

          <div className="mb-8">
            <label className={labelClass}>How Did You Hear About Us? {requiredSpan}</label>
            <select value={profile.howDidYouHear} onChange={e => setProfile(p => ({ ...p, howDidYouHear: e.target.value }))} className={selectClass}>
              <option value="">Select an option...</option>
              {HOW_HEARD_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          <div className="flex justify-between pt-4 border-t border-gray-200">
            <button onClick={onSkip} className="text-gray-500 text-sm hover:text-gray-700 underline">Skip for now</button>
            <button onClick={() => { setIntakeStep(2); window.scrollTo(0, 0); }} className="bg-[#2f6055] hover:opacity-90 text-white px-6 py-2 rounded-md font-medium transition-opacity flex items-center gap-2">
              Next <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {intakeStep === 2 && (
        <div>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-light text-gray-800 mb-2">Questionnaires — <span className="text-[#2f6055]">Step 2 of 3</span></h2>
            <p className="text-gray-500 text-sm italic">Health History Intake Form</p>
          </div>

          <h3 className="text-xl font-medium text-gray-800 mb-4 border-b pb-3">Health History</h3>
          <p className="text-sm text-gray-500 italic mb-6">Please tell us about your chief concern(s) for which you are seeking treatment.</p>

          <div className="space-y-4 mb-8">
            {[
              { label: 'Primary Concern(s)', key: 'primaryConcerns' as keyof QuestionnaireData },
              { label: 'Medical Diagnoses (eg: diabetes, high blood pressure, MS, osteoporosis)', key: 'medicalDiagnoses' as keyof QuestionnaireData },
              { label: 'Current, or past occupation (if retired)', key: 'currentOccupation' as keyof QuestionnaireData },
              { label: 'List any traumas, accidents, or injuries. Either recent or in the past.', key: 'traumasAccidents' as keyof QuestionnaireData },
              { label: 'List any imaging done on the body, and for what issue (ex. X-ray, ultrasound, MRI, CT, etc.)?', key: 'imagingDone' as keyof QuestionnaireData },
              { label: 'What surgeries have you had in the past?', key: 'pastSurgeries' as keyof QuestionnaireData },
              { label: 'Describe your exercise or activity level.', key: 'exerciseLevel' as keyof QuestionnaireData },
            ].map(({ label, key }) => (
              <div key={key}>
                <label className={labelClass}>{label}</label>
                <textarea rows={2} value={questionnaire[key] as string} onChange={e => setQuestionnaire(p => ({ ...p, [key]: e.target.value }))} className={inputClass} />
              </div>
            ))}
          </div>

          <div className="mb-6">
            <label className={`${labelClass} mb-3`}>What is your preferred sleep position?</label>
            <div className="space-y-3">
              {(['back', 'stomach', 'sides'] as const).map(pos => (
                <div key={pos} className="flex items-center gap-3">
                  <label className="flex items-center gap-2 w-28 cursor-pointer">
                    <input type="checkbox" checked={questionnaire.sleepPositions[pos]} onChange={() => setQuestionnaire(p => ({
                      ...p, sleepPositions: { ...p.sleepPositions, [pos]: !p.sleepPositions[pos] }
                    }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
                    <span className="text-sm capitalize">{pos}</span>
                  </label>
                  <input type="text" value={questionnaire.sleepPositions[`${pos}Note` as keyof typeof questionnaire.sleepPositions] as string} onChange={e => setQuestionnaire(p => ({
                    ...p, sleepPositions: { ...p.sleepPositions, [`${pos}Note`]: e.target.value }
                  }))} className={`${inputClass} flex-1`} placeholder="Details..." />
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <label className={`${labelClass} mb-3`}>What other therapies have you tried, and for what issue?</label>
            <div className="space-y-3">
              {[
                { key: 'massageTherapy', noteKey: 'massageNote', label: 'Massage Therapy' },
                { key: 'chiropractic', noteKey: 'chiropracticNote', label: 'Chiropractic' },
                { key: 'physiotherapy', noteKey: 'physiotherapyNote', label: 'Physiotherapy' },
                { key: 'naturopathic', noteKey: 'naturopathicNote', label: 'Naturopathic Medicine' },
                { key: 'otherOsteo', noteKey: 'otherOsteoNote', label: 'Other Osteopathic Practitioner' },
              ].map(({ key, noteKey, label }) => (
                <div key={key} className="flex items-center gap-3">
                  <label className="flex items-center gap-2 w-56 cursor-pointer">
                    <input type="checkbox" checked={questionnaire.therapiesTried[key as keyof typeof questionnaire.therapiesTried] as boolean} onChange={() => setQuestionnaire(p => ({
                      ...p, therapiesTried: { ...p.therapiesTried, [key]: !p.therapiesTried[key as keyof typeof p.therapiesTried] }
                    }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
                    <span className="text-sm">{label}</span>
                  </label>
                  <input type="text" value={questionnaire.therapiesTried[noteKey as keyof typeof questionnaire.therapiesTried] as string} onChange={e => setQuestionnaire(p => ({
                    ...p, therapiesTried: { ...p.therapiesTried, [noteKey]: e.target.value }
                  }))} className={`${inputClass} flex-1`} placeholder="For what issue..." />
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-gray-500 italic mb-4">Have you ever experienced/had trouble with any of the following? Please check all that apply.</p>

          <h4 className="font-semibold text-gray-700 mb-3 mt-6">Musculoskeletal System</h4>
          <div className="space-y-2 mb-6">
            {MUSCULOSKELETAL_ITEMS.map(item => (
              <div key={item} className="flex items-center gap-3">
                <label className="flex items-center gap-2 w-1/3 min-w-[200px] cursor-pointer">
                  <input type="checkbox" checked={questionnaire.musculoskeletal[item]?.checked || false} onChange={() => setQuestionnaire(p => ({
                    ...p, musculoskeletal: { ...p.musculoskeletal, [item]: { ...p.musculoskeletal[item], checked: !p.musculoskeletal[item].checked } }
                  }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
                  <span className="text-sm">{item}</span>
                </label>
                <input type="text" value={questionnaire.musculoskeletal[item]?.note || ''} onChange={e => setQuestionnaire(p => ({
                  ...p, musculoskeletal: { ...p.musculoskeletal, [item]: { ...p.musculoskeletal[item], note: e.target.value } }
                }))} className={`${inputClass} flex-1`} placeholder="Details..." />
              </div>
            ))}
          </div>

          {[
            { title: 'Cardiovascular/Respiratory System', items: CARDIOVASCULAR_ITEMS, key: 'cardiovascular' as keyof QuestionnaireData },
            { title: 'Digestion and Elimination Systems', items: DIGESTION_ITEMS, key: 'digestion' as keyof QuestionnaireData },
            { title: 'Nervous System', items: NERVOUS_ITEMS, key: 'nervous' as keyof QuestionnaireData },
            { title: 'Head/ENT', items: HEAD_ENT_ITEMS, key: 'headENT' as keyof QuestionnaireData },
            { title: 'Reproductive/Urinary System', items: REPRO_URINARY_ITEMS, key: 'reproductiveUrinary' as keyof QuestionnaireData },
            { title: 'Endocrine System', items: ENDOCRINE_ITEMS, key: 'endocrine' as keyof QuestionnaireData },
            { title: 'Immune and Lymphatic System', items: IMMUNE_ITEMS, key: 'immuneLymphatic' as keyof QuestionnaireData },
            { title: 'Skin', items: SKIN_ITEMS, key: 'skin' as keyof QuestionnaireData },
            { title: 'Mental Health', items: MENTAL_HEALTH_ITEMS, key: 'mentalHealth' as keyof QuestionnaireData },
          ].map(({ title, items, key }) => (
            <div key={key} className="mb-6">
              <h4 className="font-semibold text-gray-700 mb-3 mt-6">{title}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {items.map(item => (
                  <label key={item} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={(questionnaire[key] as string[]).includes(item)} onChange={() => setQuestionnaire(p => ({
                      ...p, [key]: toggleCheckboxArray(p[key] as string[], item)
                    }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
                    <span className="text-sm">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <h4 className="font-semibold text-gray-700 mb-3 mt-6">Women's Health</h4>
          <div className="space-y-2 mb-6">
            {WOMENS_HEALTH_ITEMS.map(item => (
              <div key={item} className="flex items-center gap-3">
                <label className="flex items-center gap-2 w-1/3 min-w-[200px] cursor-pointer">
                  <input type="checkbox" checked={questionnaire.womensHealth[item]?.checked || false} onChange={() => setQuestionnaire(p => ({
                    ...p, womensHealth: { ...p.womensHealth, [item]: { ...p.womensHealth[item], checked: !p.womensHealth[item].checked } }
                  }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
                  <span className="text-sm">{item}</span>
                </label>
                <input type="text" value={questionnaire.womensHealth[item]?.note || ''} onChange={e => setQuestionnaire(p => ({
                  ...p, womensHealth: { ...p.womensHealth, [item]: { ...p.womensHealth[item], note: e.target.value } }
                }))} className={`${inputClass} flex-1`} placeholder="Details..." />
              </div>
            ))}
          </div>

          <div className="mb-8">
            <label className={labelClass}>What are your expectations or goals for receiving treatment?</label>
            <textarea rows={3} value={questionnaire.treatmentGoals} onChange={e => setQuestionnaire(p => ({ ...p, treatmentGoals: e.target.value }))} className={inputClass} />
          </div>

          <div className="flex justify-between pt-4 border-t border-gray-200">
            <button onClick={() => { setIntakeStep(1); window.scrollTo(0, 0); }} className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-md font-medium transition-colors flex items-center gap-2">
              <ArrowLeft size={16} /> Back
            </button>
            <button onClick={() => { setIntakeStep(3); window.scrollTo(0, 0); }} className="bg-[#2f6055] hover:opacity-90 text-white px-6 py-2 rounded-md font-medium transition-opacity flex items-center gap-2">
              Next <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {intakeStep === 3 && (
        <div>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-light text-gray-800 mb-2">Consents — <span className="text-[#2f6055]">Step 3 of 3</span></h2>
            <p className="text-gray-500 text-sm italic">Health History Intake Form</p>
          </div>

          <h3 className="text-xl font-medium text-gray-800 mb-4 border-b pb-3">Communication</h3>

          <h4 className="font-semibold text-gray-800 mb-2">Appointment Notifications and Reminders</h4>
          <div className="mb-6">
            <h5 className="font-medium text-gray-700 mb-1">Email</h5>
            <p className="text-sm text-gray-500 mb-3">You can opt to receive emails to keep you informed of new bookings, changes to your bookings, and reminders for upcoming appointments.</p>
            <div className="space-y-2 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={consents.emailNotifications} onChange={() => setConsents(p => ({ ...p, emailNotifications: !p.emailNotifications }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
                <span className="text-sm text-gray-700">I would like email notifications of new, cancelled, and rescheduled appointments</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={consents.emailReminder} onChange={() => setConsents(p => ({ ...p, emailReminder: !p.emailReminder }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
                <span className="text-sm text-gray-700">Email 2 days before appointment</span>
              </label>
            </div>

            <h5 className="font-medium text-gray-700 mb-1">Text Message (SMS)</h5>
            <p className="text-sm text-gray-500 mb-3">Standard messaging & data rates may apply, messaging frequency can vary and you can update your preferences anytime.</p>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={consents.smsReminder} onChange={() => setConsents(p => ({ ...p, smsReminder: !p.smsReminder }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
              <span className="text-sm text-gray-700">Text Message (SMS) 2 hours before appointment</span>
            </label>
          </div>

          <h3 className="text-xl font-medium text-gray-800 mb-4 border-b pb-3 mt-8">Health History Intake Form — Consents</h3>

          <div className="mb-6">
            <h4 className="font-medium text-gray-700 mb-2">Accuracy of Information {requiredSpan}</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={consents.accuracyOfInfo} onChange={() => setConsents(p => ({ ...p, accuracyOfInfo: !p.accuracyOfInfo }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
              <span className="text-sm text-gray-700">I certify that the above medical information is correct to my knowledge.</span>
            </label>
          </div>

          <div className="mb-6">
            <h4 className="font-medium text-gray-700 mb-2">Privacy and Sharing of Information {requiredSpan}</h4>
            <p className="text-sm text-gray-600 mb-3">I authorize the clinic and its associated health professionals to collect my personal and medical information as documented above. In addition, I authorize the clinic and its associated health professionals to communicate with my family doctor and/or referring doctor as deemed necessary for my beneficial treatment. I also understand that my personal and medical information is confidential and will only be disclosed to third parties with my permission.</p>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={consents.privacyConsent} onChange={() => setConsents(p => ({ ...p, privacyConsent: !p.privacyConsent }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
              <span className="text-sm text-gray-700">I agree</span>
            </label>
          </div>

          <div className="mb-6">
            <h4 className="font-medium text-gray-700 mb-2">Cancellation Policy {requiredSpan}</h4>
            <p className="text-sm text-gray-600 mb-3">Your appointment time is reserved just for you. A late cancellation or missed visit leaves a hole in the therapists' day that could have been filled by another patient. As such, we require 24 hours notice for any cancellations or changes to your appointment. Patients who provide less than 24 hours notice, or miss their appointment, will be charged a cancellation fee.</p>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={consents.cancellationPolicy} onChange={() => setConsents(p => ({ ...p, cancellationPolicy: !p.cancellationPolicy }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
              <span className="text-sm text-gray-700">I am aware of the Cancellation Policy.</span>
            </label>
          </div>

          <div className="mb-6">
            <h4 className="font-medium text-gray-700 mb-4">Consent to Osteopathic Manual Therapy {requiredSpan}</h4>
            <div className="text-sm text-gray-600 space-y-4 mb-4">
              <div>
                <p className="font-semibold text-gray-800">1. Nature and Scope of Treatment</p>
                <p>I understand that the osteopathic manual practitioner is providing osteopathic manual therapy within their professional scope of practice.</p>
                <p>In Ontario, osteopathic manual practitioners are not regulated health professionals, and osteopathic manual therapy is not a substitute for medical diagnosis, advice, or treatment from a regulated healthcare provider.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-800">2. Description of Treatment</p>
                <p>Osteopathic manual therapy involves hands-on techniques that may include gentle mobilization of joints, bones, organs and soft tissue.</p>
                <p>These techniques may require physical contact with areas such as the chest wall, rib cage, abdomen, pelvic floor, and pubic bones. If intra-oral work is required, disposable gloves will be worn.</p>
                <p>The practitioner may ask me to remove certain items of clothing to facilitate assessment and treatment.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-800">3. Risks and Possible Side Effects</p>
                <p>I understand that there are risks associated with any manual therapy. Possible side effects may include, but are not limited to:</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Temporary soreness or stiffness</li>
                  <li>Mild bruising</li>
                  <li>Dizziness or lightheadedness</li>
                  <li>Temporary aggravation of existing symptoms</li>
                </ul>
                <p className="mt-1">These risks have been explained to me, and I accept them.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-800">4. My Responsibilities</p>
                <p>I have provided a complete and accurate medical history and will inform my practitioner of any changes to my health. It is my responsibility to communicate any discomfort during treatment so adjustments can be made.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-800">5. Consent and Right to Withdraw</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>I understand that I may stop or refuse treatment at any time.</li>
                  <li>I may withdraw my consent verbally at any point during the assessment or treatment, at which point my osteopathic manual practitioner will document this in my file and stop the session promptly, without penalty.</li>
                  <li>I understand that fees are for the time and expertise of the practitioner, not for a specific outcome.</li>
                  <li>No guarantee has been made regarding the results of treatment.</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-gray-800">6. Duration of Consent</p>
                <p>This consent applies to my current treatment plan and any future treatments unless revoked. I may withdraw consent at any point either verbally or with written notice.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-800">Acknowledgement</p>
                <p>I have read and understood the information in this form. I have had the opportunity to ask questions about my treatment, the risks involved, and my rights as a patient. I consent to receive osteopathic manual therapy as described above, including any recommended self-care.</p>
              </div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={consents.treatmentConsent} onChange={() => setConsents(p => ({ ...p, treatmentConsent: !p.treatmentConsent }))} className="w-4 h-4 rounded border-gray-300 text-[#2f6055] focus:ring-[#2f6055]" />
              <span className="text-sm text-gray-700">I consent</span>
            </label>
          </div>

          <div className="mb-8">
            <h4 className="font-medium text-gray-800 mb-4 text-lg">Signature {requiredSpan}</h4>
            <div className="flex items-center gap-6 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="sigType" checked={consents.signatureType === 'draw'} onChange={() => setConsents(p => ({ ...p, signatureType: 'draw' }))} className="w-5 h-5 text-[#2f6055] focus:ring-[#2f6055]" />
                <span>Draw</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="sigType" checked={consents.signatureType === 'type'} onChange={() => setConsents(p => ({ ...p, signatureType: 'type' }))} className="w-5 h-5 text-[#2f6055] focus:ring-[#2f6055]" />
                <span>Type</span>
              </label>
            </div>

            {consents.signatureType === 'draw' && (
              <div className="mb-4">
                <canvas
                  ref={canvasRef}
                  className="w-full bg-gray-50 border border-gray-300 rounded-md cursor-crosshair"
                  style={{ height: '150px', touchAction: 'none' }}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseOut={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                />
                <button type="button" onClick={clearCanvas} className="text-sm text-[#2f6055] mt-1 hover:underline">Clear</button>
              </div>
            )}

            {consents.signatureType === 'type' && (
              <div className="mb-4">
                <input
                  type="text"
                  value={consents.typedSignature}
                  onChange={e => setConsents(p => ({ ...p, typedSignature: e.target.value }))}
                  placeholder="Type your full name here"
                  className="w-full text-2xl py-4 px-3 border-b-2 border-gray-300 bg-gray-50 rounded-t-md focus:border-[#2f6055] focus:outline-none"
                  style={{ fontFamily: "'Brush Script MT', cursive, serif" }}
                />
              </div>
            )}
          </div>

          <div className="flex justify-between pt-4 border-t border-gray-200">
            <button onClick={() => { setIntakeStep(2); window.scrollTo(0, 0); }} className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-md font-medium transition-colors flex items-center gap-2">
              <ArrowLeft size={16} /> Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="bg-[#2f6055] hover:opacity-90 text-white px-6 py-2 rounded-md font-medium transition-opacity flex items-center gap-2 disabled:opacity-60"
            >
              {submitting ? <><Loader2 className="animate-spin" size={16} /> Submitting...</> : <><CheckCircle size={16} /> Submit Intake Form</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IntakeForm;
