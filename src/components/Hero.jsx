import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import logoImg from '../assets/logo.png';
import AccountNav from './AccountNav';

const Hero = ({ onNavigateToLabTests }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const serviceTicker = [
    'DOCTOR CONSULTATION',
    'NURSE AT HOME',
    'BLOOD SAMPLE COLLECTION',
    'BP & SUGAR CHECK',
    'WOUND CARE & DRESSING',
    'CANNULA & DRIP ASSISTANCE',
    'INJECTION SERVICES',
    'ELDERLY CARE'
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    // Entrance Animation
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.fromTo(
      section.querySelector('header'),
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 }
    )
    .fromTo(
      content.querySelectorAll('.hero-anim-item'),
      { y: 35, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
      '-=0.4'
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-[92vh] sm:min-h-screen bg-[#020A07] overflow-hidden flex flex-col justify-between select-none"
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
      `}</style>

      {/* 1. Background Gradient & Marquee */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020906] via-[#04140d]/90 to-[#020906] z-0 pointer-events-none">
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-10">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...serviceTicker, ...serviceTicker].map((role, idx) => (
              <span key={idx} className="font-saira-italic text-[10vw] sm:text-[8vw] text-[#00FF66] mx-6 sm:mx-8 uppercase">
                {role} &bull;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Top Header & Navbar */}
      <header className="absolute top-0 inset-x-0 z-50 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-4 sm:py-6 flex items-center justify-between pointer-events-auto">
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <img 
            src={logoImg} 
            alt="HealCore Logo" 
            className="h-8 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(0,255,102,0.5)]" 
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7 font-saira-italic text-sm uppercase text-white/90">
          <a href="#home" className="hover:text-[#00FF66] transition-colors">Home</a>
          <a href="#services" className="hover:text-[#00FF66] transition-colors">Services</a>
          <button
            type="button"
            onClick={onNavigateToLabTests}
            className="hover:text-[#00FF66] transition-colors flex items-center gap-1.5 cursor-pointer uppercase font-saira-italic font-bold text-white group"
          >
            <span>Laboratory Tests</span>
            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#00FF66] text-black shadow-[0_0_8px_rgba(0,255,102,0.8)] group-hover:bg-white transition-colors">
              NEW
            </span>
          </button>
          <a href="#why-choose-us" className="hover:text-[#00FF66] transition-colors">Why HealCore</a>
          <a href="#contact" className="hover:text-[#00FF66] transition-colors">Contact</a>
        </nav>

        {/* Action Buttons & Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Account Profile & Auth (Supabase) */}
          <AccountNav />

          <button
            type="button"
            onClick={onNavigateToLabTests}
            className="hidden lg:flex font-saira-italic px-3 py-2 rounded-xl bg-[#04160E] border border-[#00FF66]/50 hover:bg-[#00FF66] hover:text-black text-[#00FF66] font-bold text-xs uppercase tracking-wider transition-all duration-300 items-center gap-1.5 cursor-pointer shrink-0"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
            </svg>
            <span>Lab Tests</span>
          </button>

          <a
            href="#contact"
            className="font-saira-italic px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#00FF66] hover:bg-white text-black font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(0,255,102,0.5)] hover:scale-105 active:scale-95 shrink-0"
          >
            Book Service
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#04160E] border border-[#00FF66]/30 text-[#00FF66] hover:bg-[#062417] transition-colors shrink-0"
          >
            {mobileMenuOpen ? (
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 z-40 bg-[#020A07]/95 backdrop-blur-2xl border-b border-[#00FF66]/30 px-6 py-6 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-3 font-saira-italic text-base uppercase">
            <a 
              href="#home" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-[#00FF66]/10 text-white hover:text-[#00FF66] transition-colors"
            >
              Home
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigateToLabTests) onNavigateToLabTests();
              }}
              className="py-2 px-3 rounded-lg bg-[#00FF66]/15 border border-[#00FF66]/40 text-[#00FF66] font-bold flex items-center justify-between font-saira-italic text-base uppercase text-left transition-colors cursor-pointer"
            >
              <span>Laboratory Tests</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#00FF66] text-black">
                NEW
              </span>
            </button>
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-[#00FF66]/10 text-white hover:text-[#00FF66] transition-colors"
            >
              Services
            </a>
            <a 
              href="#why-choose-us" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-[#00FF66]/10 text-white hover:text-[#00FF66] transition-colors"
            >
              Why HealCore
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-[#00FF66]/10 text-white hover:text-[#00FF66] transition-colors"
            >
              Contact & Booking
            </a>
          </nav>

          <div className="pt-3 border-t border-[#00FF66]/20 flex flex-col gap-2">
            <a
              href="https://wa.me/923128323800"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-[#04160E] border border-[#00FF66]/40 text-[#00FF66] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#062417]"
            >
              <span>WhatsApp: 0312 8323800</span>
            </a>
          </div>
        </div>
      )}

      {/* 3. Centered, Balanced Hero Main Stage */}
      <div 
        ref={contentRef} 
        className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center text-center justify-center pt-24 sm:pt-28 pb-8 lg:pb-10 my-auto space-y-5 sm:space-y-6"
      >
        
        {/* Top Badge */}
        <div className="hero-anim-item inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#03140C]/90 backdrop-blur-2xl border border-[#00FF66]/40 text-xs uppercase tracking-widest text-white shadow-xl max-w-full">
          <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping shrink-0"></span>
          <span className="font-saira-italic text-[#00FF66] font-bold text-xs sm:text-sm tracking-wider">HEALCORE HOME HEALTHCARE</span>
          <span className="text-white/40">|</span>
          <span className="font-saira-italic text-white/90">DOORSTEP CARE</span>
        </div>

        {/* Home Healthcare Pill */}
        <div className="hero-anim-item flex items-center gap-2 sm:gap-3">
          <span className="font-saira-italic px-3 py-1 bg-[#00FF66] text-black font-black text-xs rounded tracking-widest shadow-[0_0_15px_rgba(0,255,102,0.6)] uppercase">
            HOME HEALTHCARE
          </span>
          <span className="font-saira-italic text-white/85 text-xs sm:text-sm uppercase tracking-wider">
            PROFESSIONAL CARE &bull; PATIENT COMFORT
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="hero-anim-item font-saira-italic text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.98] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] uppercase break-words max-w-3xl">
          PROFESSIONAL HEALTHCARE, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00B344] drop-shadow-[0_0_35px_rgba(0,255,102,0.5)]">
            AT YOUR DOORSTEP.
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="hero-anim-item text-sm sm:text-base md:text-lg text-white/80 leading-relaxed max-w-2xl font-normal">
          Quality healthcare services delivered directly to your home — from qualified home nursing and lab sample collection to remote doctor consultations and vital checks.
        </p>

        {/* Action Buttons */}
        <div className="hero-anim-item flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto pt-2">
          <a
            href="#contact"
            className="font-saira-italic px-7 sm:px-9 py-3.5 sm:py-4 bg-[#00FF66] hover:bg-white text-black font-extrabold text-sm sm:text-base uppercase rounded-xl transition-all duration-300 shadow-[0_0_25px_rgba(0,255,102,0.5)] flex items-center justify-center gap-2 hover:scale-105 active:scale-95 cursor-pointer text-center"
          >
            <span>Book Home Service</span>
            <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <a
            href="#services"
            className="font-saira-italic px-7 sm:px-9 py-3.5 sm:py-4 bg-[#051C12]/80 text-white border border-[#00FF66]/40 font-bold text-sm sm:text-base uppercase rounded-xl hover:bg-[#08291B] transition-all duration-300 shadow-xl backdrop-blur-md flex items-center justify-center gap-2 hover:scale-105 active:scale-95 cursor-pointer text-center"
          >
            Explore Services
          </a>
        </div>

        {/* Quick Trust Highlights Banner */}
        <div className="hero-anim-item grid grid-cols-3 gap-2 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-[#04160E]/80 border border-[#00FF66]/25 w-full max-w-xl shadow-lg">
          <div className="flex flex-col items-center">
            <span className="font-saira-italic text-base sm:text-2xl font-black text-[#00FF66]">100%</span>
            <span className="text-[10px] sm:text-xs text-white/70 uppercase">Home Comfort</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10 px-2">
            <span className="font-saira-italic text-base sm:text-2xl font-black text-[#00FF66]">QUALIFIED</span>
            <span className="text-[10px] sm:text-xs text-white/70 uppercase">Medical Staff</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-saira-italic text-base sm:text-2xl font-black text-[#00FF66]">FAST</span>
            <span className="text-[10px] sm:text-xs text-white/70 uppercase">WhatsApp Response</span>
          </div>
        </div>

      </div>

      {/* 4. Bottom Ticker */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pb-4 flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] sm:text-xs tracking-wider uppercase font-saira-italic text-center sm:text-left">
        <span className="text-[#00FF66]">HOME HEALTHCARE &bull; PROFESSIONAL CARE &bull; PATIENT COMFORT</span>
        <span className="text-white/60">HEALCORE &bull; TRUSTED CARE</span>
      </div>
    </section>
  );
};

export default Hero;