import { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import NetflixPreloader from './components/NetflixPreloader';
import CustomCursor from './components/CustomCursor';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import AccountNav from './components/AccountNav';
import HomeNursingBooking from './components/HomeNursingBooking';
import LabTestsMinimalBooking from './components/LabTestsMinimalBooking';
import WhyChooseHealCore from './components/WhyChooseHealCore';
import InstagramSection from './components/InstagramSection';
import logoImg from './assets/logo.png';
import { HEALCORE_DISPLAY_PHONE, HEALCORE_WHATSAPP_NUMBER } from './config/whatsappConfig';

function App() {
  const [loading, setLoading] = useState(true);

  // Active view: 'nursing' or 'laboratory'
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#laboratory-tests' || hash === '#lab-tests' || hash === '#laboratory') {
        return 'laboratory';
      }
    }
    return 'nursing';
  });

  // Keep state synced with URL hash
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#laboratory-tests' || hash === '#lab-tests' || hash === '#laboratory') {
        setActiveTab('laboratory');
      } else if (hash === '#nursing' || hash === '#home-nursing') {
        setActiveTab('nursing');
      }
    };

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const switchTab = (tab) => {
    setActiveTab(tab);
    window.location.hash = tab === 'laboratory' ? '#laboratory-tests' : '#nursing';
  };

  return (
    <AuthProvider>
      <main className="bg-[#020906] min-h-screen text-white relative w-full max-w-full overflow-x-hidden selection:bg-[#00FF66] selection:text-black flex flex-col justify-between">
        {/* Preloader */}
        {loading && <NetflixPreloader onComplete={() => setLoading(false)} />}

        {/* Global Precision Cursor (Desktop pointer only) */}
        <CustomCursor />

        {/* Global Floating WhatsApp Contact Button */}
        <FloatingWhatsApp />

        {/* 1. Sleek, Minimal Top Header */}
        <header className="sticky top-0 z-40 w-full bg-[#020906]/95 backdrop-blur-xl border-b border-[#00FF66]/20 px-4 sm:px-6 md:px-12 py-3 sm:py-3.5">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            {/* Logo */}
            <a href="#" onClick={(e) => { e.preventDefault(); switchTab('nursing'); }} className="flex items-center gap-2 group">
              <img
                src={logoImg}
                alt="HealCore Logo"
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_10px_rgba(0,255,102,0.4)]"
              />
            </a>

            {/* Header Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <AccountNav />

              <a
                href={`https://wa.me/${HEALCORE_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 sm:px-4 py-2 rounded-xl bg-[#00FF66] hover:bg-white text-black font-saira-italic font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,255,102,0.4)] hover:scale-105 transition-all"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span className="hidden sm:inline">{HEALCORE_DISPLAY_PHONE}</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>
            </div>
          </div>
        </header>

        {/* 2. Main Page Stage: Two Options & Booking Flow */}
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8 flex-1">
          
          {/* Welcome Screen Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#04160E] border border-[#00FF66]/40 text-[11px] uppercase tracking-widest text-[#00FF66] font-mono">
              <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse" />
              HEALCORE HEALTHCARE BOOKING
            </div>

            <h1 className="font-saira-italic text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              Professional Healthcare at Your Doorstep
            </h1>

            <p className="text-white/70 text-xs sm:text-sm max-w-md mx-auto font-sans-clean">
              Select your required service below and place your order directly through WhatsApp.
            </p>
          </div>

          {/* TWO MAIN OPTIONS SELECTOR */}
          <div className="w-full max-w-xl mx-auto p-1.5 rounded-2xl bg-[#04160E] border border-[#00FF66]/30 shadow-lg grid grid-cols-2 gap-1.5">
            {/* Option 1: Home Nursing Services */}
            <button
              type="button"
              onClick={() => switchTab('nursing')}
              className={`py-3 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-saira-italic font-black uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-center ${
                activeTab === 'nursing'
                  ? 'bg-[#00FF66] text-black shadow-[0_0_20px_rgba(0,255,102,0.6)] scale-[1.01]'
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              <svg className="w-4 h-4 fill-none stroke-current shrink-0" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span className="truncate">Home Nursing</span>
            </button>

            {/* Option 2: Laboratory Tests */}
            <button
              type="button"
              onClick={() => switchTab('laboratory')}
              className={`py-3 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-saira-italic font-black uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-center ${
                activeTab === 'laboratory'
                  ? 'bg-[#00FF66] text-black shadow-[0_0_20px_rgba(0,255,102,0.6)] scale-[1.01]'
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              <svg className="w-4 h-4 fill-none stroke-current shrink-0" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.605 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span className="truncate">Laboratory Tests</span>
            </button>
          </div>

          {/* Active Booking Experience */}
          <div className="pt-2">
            {activeTab === 'nursing' ? (
              <HomeNursingBooking />
            ) : (
              <LabTestsMinimalBooking />
            )}
          </div>

          {/* 4. Why Choose HealCore Section (10 small boxes) */}
          <WhyChooseHealCore />
        </div>

        {/* 5. Instagram Section */}
        <InstagramSection />

        {/* 6. Footer with KFX Productions & Official WhatsApp */}
        <Footer />
      </main>
    </AuthProvider>
  );
}

export default App;