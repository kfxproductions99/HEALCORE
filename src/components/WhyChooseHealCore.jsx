import React from 'react';

const WHY_CHOOSE_POINTS = [
  {
    id: 1,
    title: 'Affordable Healthcare',
    desc: 'Quality laboratory testing at competitive prices.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    id: 2,
    title: 'Skip Laboratory Queues',
    desc: 'Get your samples collected from home and avoid unnecessary trips to crowded laboratories.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
      </svg>
    )
  },
  {
    id: 3,
    title: 'No Unnecessary Hospital Visits',
    desc: 'Access essential nursing and healthcare services right at your doorstep.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )
  },
  {
    id: 4,
    title: 'Save Your Valuable Time',
    desc: 'No travelling, long waiting hours or unnecessary hassle.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    id: 5,
    title: 'Professional Care at Home',
    desc: 'Get assistance with injections, drips, wound dressing and other nursing needs.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-3-3v6m-7 4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: 6,
    title: 'Reports Without the Wait',
    desc: 'Convenient testing with timely laboratory report delivery.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    id: 7,
    title: 'Care for Your Loved Ones',
    desc: 'Professional assistance for elderly patients, children and recovering patients at home.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  },
  {
    id: 8,
    title: 'Healthcare Without the Hassle',
    desc: 'Book laboratory tests and home nursing services through WhatsApp.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    )
  },
  {
    id: 9,
    title: 'Comfort, Privacy & Convenience',
    desc: 'Receive essential healthcare services in the comfort and privacy of your home.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    id: 10,
    title: 'One Platform, Multiple Healthcare Solutions',
    desc: 'Access laboratory testing and home nursing services in one place.',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    )
  }
];

const WhyChooseHealCore = () => {
  return (
    <section
      id="why-choose-healcore"
      aria-label="Why Choose HealCore"
      className="w-full pt-8 sm:pt-10 border-t border-[#00FF66]/20"
    >
      {/* Header */}
      <div className="text-center space-y-2.5 mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#04160E] border border-[#00FF66]/40 text-[11px] uppercase tracking-widest text-[#00FF66] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66] animate-pulse" />
          WHY CHOOSE HEALCORE
        </div>

        <h2 className="font-saira-italic text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight">
          Your Healthcare. Your Home. Your Convenience.
        </h2>

        <p className="text-white/70 text-xs sm:text-sm max-w-xl mx-auto font-sans-clean leading-relaxed">
          &ldquo;Discover a smarter, more convenient way to access essential healthcare services.&rdquo;
        </p>
      </div>

      {/* 10 Small, Compact Boxes in Clean Grid */}
      <div className="grid grid-cols-1 min-[540px]:grid-cols-2 lg:grid-cols-2 gap-2.5 sm:gap-3">
        {WHY_CHOOSE_POINTS.map((point, index) => (
          <div
            key={point.id}
            className="p-3 sm:p-3.5 rounded-xl bg-[#04160E]/90 border border-[#00FF66]/20 hover:border-[#00FF66]/50 hover:bg-[#062417] transition-all duration-200 flex items-start gap-3 shadow-sm"
          >
            {/* Small Compact Icon */}
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#00FF66]/10 border border-[#00FF66]/25 flex items-center justify-center shrink-0 text-[#00FF66] mt-0.5">
              {point.icon}
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#00FF66] font-bold shrink-0">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <h3 className="font-saira-italic text-sm sm:text-base font-bold text-white tracking-wide leading-snug">
                  {point.title}
                </h3>
              </div>
              <p className="text-xs text-white/70 font-sans-clean leading-relaxed mt-1">
                {point.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseHealCore;
