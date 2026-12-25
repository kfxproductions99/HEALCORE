import React from 'react';

const LabTestsSection = ({ onOpenLabTests }) => {
  const highlights = [
    {
      title: 'Hematology',
      tag: '13 TESTS',
      desc: 'CBC / Blood CP, Hemoglobin, Blood Grouping, ESR, G6PD, and Coombs testing.',
      icon: (
        <svg className="w-5 h-5 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.605 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: 'Biochemistry',
      tag: '33 TESTS',
      desc: 'RFT, LFT, Blood Sugar, HbA1c, Lipid Profile, Uric Acid, Cardiac Enzymes & Electrolytes.',
      icon: (
        <svg className="w-5 h-5 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: 'Serology & Immunity',
      tag: '16 TESTS',
      desc: 'CRP, ASO, RA Factor, Dengue, Typhidot, HBsAg, Anti-HCV, HIV & Quantiferon-TB.',
      icon: (
        <svg className="w-5 h-5 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: 'Hormones & Vitamins',
      tag: '13 TESTS',
      desc: 'TSH, T3, T4, Vitamin D3, Vitamin B12, FSH, LH, Testosterone, Prolactin & PTH.',
      icon: (
        <svg className="w-5 h-5 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="laboratory-tests"
      className="relative w-full py-16 sm:py-24 bg-[#020D08] border-b border-[#00FF66]/20 overflow-hidden select-none"
    >
      {/* Background Neon Ambient Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#00FF66]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#00FF66]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        
        {/* Section Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#04160E] border border-[#00FF66]/40 text-xs uppercase tracking-widest text-white shadow-xl">
              <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping shrink-0" />
              <span className="font-saira-italic text-[#00FF66] font-bold tracking-wider">
                NEW &bull; HEALCORE LABORATORY TESTS
              </span>
            </div>

            <h2 className="font-saira-italic text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight">
              Book Your Laboratory Tests Online
            </h2>

            <p className="text-white/80 text-sm sm:text-base font-sans-clean leading-relaxed">
              Select your required tests and place your order directly through WhatsApp. Convenient healthcare services at your doorstep.
            </p>
          </div>

          {/* Primary Action Button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenLabTests}
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-[#00FF66] hover:bg-white text-black font-saira-italic font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(0,255,102,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>Explore 89 Lab Tests & Order</span>
              <svg className="w-5 h-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* 4 Category Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {highlights.map((card, idx) => (
            <div
              key={idx}
              onClick={onOpenLabTests}
              className="p-5 sm:p-6 rounded-2xl bg-[#04160E]/90 border border-[#00FF66]/20 hover:border-[#00FF66]/60 transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,255,102,0.15)] cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#020A07] border border-[#00FF66]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <span className="font-mono text-xs font-bold text-[#00FF66] bg-[#00FF66]/10 px-2 py-0.5 rounded">
                    {card.tag}
                  </span>
                </div>

                <h3 className="font-saira-italic text-xl sm:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#00FF66] transition-colors mb-2">
                  {card.title}
                </h3>

                <p className="text-white/70 text-xs sm:text-sm font-sans-clean leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-[#00FF66] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                <span>View Tests</span>
                <span>&rarr;</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner inside the section */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#04160E] border border-[#00FF66]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_10px_35px_rgba(0,0,0,0.4)]">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-[#00FF66]/15 border border-[#00FF66]/40 items-center justify-center text-[#00FF66] shrink-0">
              <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-saira-italic text-lg sm:text-xl font-bold uppercase text-white">
                Doorstep Sample Collection &bull; No Clinic Waiting
              </h4>
              <p className="text-white/70 text-xs sm:text-sm font-sans-clean">
                Trained phlebotomists arrive with sealed vacuum collection equipment at your preferred date and time.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenLabTests}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#00FF66] hover:bg-white text-black font-saira-italic font-black text-sm uppercase tracking-wider whitespace-nowrap shadow-[0_0_20px_rgba(0,255,102,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            Open Test Catalogue
          </button>
        </div>

      </div>
    </section>
  );
};

export default LabTestsSection;
