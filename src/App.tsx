import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { SafirHero } from './components/SafirHero';
import { RevealOnScroll } from './components/RevealOnScroll';
import { PwaInstallBanner } from './components/PwaInstallBanner';
import { SAFIR_CONTACT, getSafirWhatsAppUrl } from './data/safirData';
import { LazyOnVisible } from './components/LazyOnVisible';

// Below-fold sections load in their own chunks after the first paint, so the
// header + hero appear fast instead of waiting for the whole page bundle.
const ThreeStepsSection = lazy(() => import('./components/ThreeStepsSection').then(m => ({ default: m.ThreeStepsSection })));
const SafirCoursesSection = lazy(() => import('./components/SafirCoursesSection').then(m => ({ default: m.SafirCoursesSection })));
const WhyChooseUsSection = lazy(() => import('./components/WhyChooseUsSection').then(m => ({ default: m.WhyChooseUsSection })));
const SafirAboutSection = lazy(() => import('./components/SafirAboutSection').then(m => ({ default: m.SafirAboutSection })));
const SafirPricingSection = lazy(() => import('./components/SafirPricingSection').then(m => ({ default: m.SafirPricingSection })));
const PaymentMethodsSection = lazy(() => import('./components/PaymentMethodsSection').then(m => ({ default: m.PaymentMethodsSection })));
const SafirContactSection = lazy(() => import('./components/SafirContactSection').then(m => ({ default: m.SafirContactSection })));
const SafirFooter = lazy(() => import('./components/SafirFooter').then(m => ({ default: m.SafirFooter })));
const AdminLoginModal = lazy(() => import('./components/AdminLoginModal').then(m => ({ default: m.AdminLoginModal })));
const AdmissionFormModal = lazy(() => import('./components/AdmissionFormModal').then(m => ({ default: m.AdmissionFormModal })));

export default function App() {
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [whatsAppImage, setWhatsAppImage] = useState<string>('');
  useEffect(() => {
    const load = () => { import('./data/userImagesEager').then(m => setWhatsAppImage(m.WHATSAPP_IMAGE)).catch(() => {}); };
    const ric = (window as any).requestIdleCallback as undefined | ((cb: () => void) => number);
    if (ric) ric(load); else { const id = window.setTimeout(load, 1200); return () => window.clearTimeout(id); }
  }, []);

  const handleOpenFreeTrial = (courseId?: string) => {
    void courseId; // every trial button opens the same premium admission form
    setIsTrialModalOpen(true);
  };

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col font-sans antialiased bg-white text-[#17211D] selection:bg-[#064E3B] selection:text-white">
      {/* 1. Header with TopBar & Navbar */}
      <Navbar
        onOpenFreeTrial={handleOpenFreeTrial}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Page Layout */}
      <main className="flex-grow w-full overflow-x-hidden">
        {/* 2. Hero Section */}
        <div id="hero">
          <SafirHero
            onOpenFreeTrial={() => handleOpenFreeTrial()}
            onExploreCourses={() => handleScrollToSection('courses')}
          />
        </div>

        {/* 3. Start learning in three simple steps */}
        <LazyOnVisible><RevealOnScroll direction="up" delay={40}>
          <Suspense fallback={null}>
            <ThreeStepsSection onOpenEnrollment={() => handleOpenFreeTrial()} />
          </Suspense>
        </RevealOnScroll></LazyOnVisible>

        {/* 4. Complete course catalogue with search, filters and details */}
        <LazyOnVisible><RevealOnScroll direction="up" delay={40}>
          <Suspense fallback={null}>
            <SafirCoursesSection onOpenFreeTrial={handleOpenFreeTrial} />
          </Suspense>
        </RevealOnScroll></LazyOnVisible>

        {/* 5. Trust, academy strengths and learning outcomes */}
        <LazyOnVisible><RevealOnScroll direction="up" delay={40}>
          <Suspense fallback={null}>
            <WhyChooseUsSection onOpenDemo={() => handleOpenFreeTrial()} />
          </Suspense>
        </RevealOnScroll></LazyOnVisible>

        {/* 6. Academy introduction */}
        <LazyOnVisible><div id="about-us">
          <Suspense fallback={null}>
            <SafirAboutSection onOpenFreeTrial={() => handleOpenFreeTrial()} />
          </Suspense>
        </div></LazyOnVisible>



        {/* 9. Transparent monthly plans, presented before payment details */}
        <LazyOnVisible><RevealOnScroll direction="up" delay={40}>
          <Suspense fallback={null}>
            <SafirPricingSection onSelectPlan={() => handleOpenFreeTrial()} />
          </Suspense>
        </RevealOnScroll></LazyOnVisible>

        {/* 10. Secure payment options for local and international families */}
        <LazyOnVisible><RevealOnScroll direction="up" delay={40}>
          <Suspense fallback={null}>
            <PaymentMethodsSection onOpenFreeTrial={() => handleOpenFreeTrial()} />
          </Suspense>
        </RevealOnScroll></LazyOnVisible>


        {/* 9. Contact & Admissions Section */}
        <LazyOnVisible><div id="contact">
          <Suspense fallback={null}>
            <SafirContactSection />
          </Suspense>
        </div></LazyOnVisible>
      </main>

      {/* 10. Premium Academy Footer */}
      <LazyOnVisible minHeight={200}>
        <Suspense fallback={null}>
          <SafirFooter onNavigateSection={handleScrollToSection} />
        </Suspense>
      </LazyOnVisible>

      {/* Modals */}
      {isTrialModalOpen && (
        <Suspense fallback={null}>
          <AdmissionFormModal
            isOpen={isTrialModalOpen}
            onClose={() => setIsTrialModalOpen(false)}
          />
        </Suspense>
      )}

      {isAdminLoginOpen && (
        <Suspense fallback={null}>
          <AdminLoginModal
            isOpen={isAdminLoginOpen}
            onClose={() => setIsAdminLoginOpen(false)}
          />
        </Suspense>
      )}

      {/* PWA Install Banner */}
      <PwaInstallBanner />

      {/* Floating WhatsApp Action Button */}
      <aside aria-label="Quick WhatsApp assistance" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <a
          id="floating-whatsapp-fab"
          href={getSafirWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center group cursor-pointer"
          title={`Chat with Noor Ul Huda Online Quran Academy on WhatsApp (${SAFIR_CONTACT.phone})`}
        >
          <img
            src={whatsAppImage || undefined}
            alt="Chat with Noor Ul Huda Academy on WhatsApp"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover shadow-2xl hover:scale-110 active:scale-95 transition-all"
          />
        </a>
      </aside>
    </div>
  );
}
