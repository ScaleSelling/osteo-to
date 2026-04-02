import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const OsteopathNearMePage = lazy(() => import('./pages/OsteopathNearMePage'));
const BackPainPage = lazy(() => import('./pages/BackPainPage'));
const NeckPainPage = lazy(() => import('./pages/NeckPainPage'));
const SportsInjuryPage = lazy(() => import('./pages/SportsInjuryPage'));
const SciaticaPage = lazy(() => import('./pages/SciaticaPage'));
const TMJPage = lazy(() => import('./pages/TMJPage'));
const ThankYouPage = lazy(() => import('./pages/ThankYouPage'));
const OsteopathyNorthYorkPage = lazy(() => import('./pages/OsteopathyNorthYorkPage'));
const OsteopathyMidtownPage = lazy(() => import('./pages/OsteopathyMidtownPage'));
const OsteopathyScarboroughPage = lazy(() => import('./pages/OsteopathyScarboroughPage'));
const MassageTherapyPage = lazy(() => import('./pages/MassageTherapyPage'));
const CraniosacralTherapyPage = lazy(() => import('./pages/CraniosacralTherapyPage'));
const VisceralManipulationPage = lazy(() => import('./pages/VisceralManipulationPage'));
const WhatIsOsteopathyPage = lazy(() => import('./pages/WhatIsOsteopathyPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const OsteopathyEastTorontoPage = lazy(() => import('./pages/OsteopathyEastTorontoPage'));
const OsteopathyWestTorontoPage = lazy(() => import('./pages/OsteopathyWestTorontoPage'));
const OsteopathyCentralTorontoPage = lazy(() => import('./pages/OsteopathyCentralTorontoPage'));
const OsteopathyServicePage = lazy(() => import('./pages/OsteopathyServicePage'));
const RMTServicePage = lazy(() => import('./pages/RMTServicePage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const PediatricCarePage = lazy(() => import('./pages/PediatricCarePage'));
const BackSciaticaPage = lazy(() => import('./pages/BackSciaticaPage'));
const RMTLandingPage = lazy(() => import('./pages/RMTLandingPage'));
const PostureCorrectionPage = lazy(() => import('./pages/PostureCorrectionPage'));
const HerniatedDiscPage = lazy(() => import('./pages/HerniatedDiscPage'));
const AlokKumarPage = lazy(() => import('./pages/AlokKumarPage'));

const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/osteopath-near-me-toronto" element={<OsteopathNearMePage />} />
              <Route path="/back-pain-treatment-toronto" element={<BackPainPage />} />
              <Route path="/neck-pain-treatment-toronto" element={<NeckPainPage />} />
              <Route path="/sports-injury-osteopathy-toronto" element={<SportsInjuryPage />} />
              <Route path="/sciatica-treatment-toronto" element={<SciaticaPage />} />
              <Route path="/tmj-treatment-toronto" element={<TMJPage />} />
              <Route path="/thank-you" element={<ThankYouPage />} />
              <Route path="/osteopathy-north-york" element={<OsteopathyNorthYorkPage />} />
              <Route path="/osteopathy-midtown-toronto" element={<OsteopathyMidtownPage />} />
              <Route path="/osteopathy-scarborough" element={<OsteopathyScarboroughPage />} />
              <Route path="/massage-therapy-toronto" element={<MassageTherapyPage />} />
              <Route path="/craniosacral-therapy-toronto" element={<CraniosacralTherapyPage />} />
              <Route path="/visceral-manipulation-toronto" element={<VisceralManipulationPage />} />
              <Route path="/what-is-osteopathy" element={<WhatIsOsteopathyPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/osteopathy-east-toronto" element={<OsteopathyEastTorontoPage />} />
              <Route path="/osteopathy-west-toronto" element={<OsteopathyWestTorontoPage />} />
              <Route path="/osteopathy-central-toronto" element={<OsteopathyCentralTorontoPage />} />
              <Route path="/services/osteopathy" element={<OsteopathyServicePage />} />
              <Route path="/services/rmt" element={<RMTServicePage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/services/pediatric-infant-care" element={<PediatricCarePage />} />
              <Route path="/pediatric-infant-osteopathy" element={<PediatricCarePage />} />
              <Route path="/services/general-osteopathy" element={<BackSciaticaPage />} />
              <Route path="/back-pain-sciatica" element={<BackSciaticaPage />} />
              <Route path="/registered-massage-therapy" element={<RMTLandingPage />} />
              <Route path="/osteopath-posture-correction" element={<PostureCorrectionPage />} />
              <Route path="/herniated-disc-treatment-toronto" element={<HerniatedDiscPage />} />
              <Route path="/alok-kumar-osteopath-toronto" element={<AlokKumarPage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <MobileStickyBar />
      </div>
    </Router>
  );
};

export default App;
