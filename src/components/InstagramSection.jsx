import React from 'react';

const INSTAGRAM_URL = 'https://www.instagram.com/healcoreofficial/';

const InstagramSection = () => {
  return (
    <section
      aria-label="Follow HealCore on Instagram"
      className="w-full py-5 px-4 sm:px-6 md:px-8 border-t border-[#00FF66]/15 bg-[#020A07]/60"
    >
      <div className="max-w-2xl mx-auto">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow HealCore on Instagram @healcoreofficial"
          className="group block p-3.5 sm:p-4 rounded-2xl bg-[#04160E] hover:bg-[#062417] border border-[#00FF66]/25 hover:border-[#00FF66]/60 transition-all duration-200 shadow-md hover:shadow-[0_0_20px_rgba(0,255,102,0.15)] cursor-pointer"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
            {/* Left: Icon + Account Info */}
            <div className="flex flex-col sm:flex-row items-center gap-3 min-w-0">
              {/* Official Instagram Icon Container */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-[2px] shrink-0 group-hover:scale-105 transition-transform duration-200 shadow-[0_0_12px_rgba(225,48,108,0.35)]">
                <div className="w-full h-full bg-[#04160E] rounded-[10px] flex items-center justify-center">
                  <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
              </div>

              {/* Handle & Message */}
              <div className="min-w-0">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="font-saira-italic text-sm sm:text-base font-bold text-white group-hover:text-[#00FF66] transition-colors truncate">
                    @healcoreofficial
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#00FF66]/10 text-[#00FF66] border border-[#00FF66]/30 shrink-0">
                    Instagram
                  </span>
                </div>
                <p className="text-xs text-white/70 font-sans-clean mt-0.5 leading-snug">
                  Follow us on Instagram for healthcare updates and services.
                </p>
              </div>
            </div>

            {/* Right: Follow CTA button */}
            <div className="shrink-0 w-full sm:w-auto">
              <span className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#00FF66] group-hover:bg-white text-black font-saira-italic text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-[0_0_12px_rgba(0,255,102,0.3)]">
                <span>Follow</span>
                <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
};

export default InstagramSection;
