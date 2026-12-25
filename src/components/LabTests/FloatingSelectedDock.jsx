import React from 'react';

const FloatingSelectedDock = ({ selectedCount, onScrollToSelection }) => {
  if (selectedCount === 0) return null;

  return (
    <div 
      className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:right-6 sm:left-auto z-40 max-w-lg mx-auto sm:mx-0 animate-in slide-in-from-bottom-6 duration-300 pointer-events-auto"
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="bg-[#04160E]/95 backdrop-blur-xl border-2 border-[#00FF66] rounded-2xl p-3 sm:p-4 shadow-[0_10px_40px_rgba(0,255,102,0.4)] flex items-center justify-between gap-3">
        {/* Count Indicator */}
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-[#00FF66] text-black font-mono font-black text-sm flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(0,255,102,0.8)]">
            {selectedCount}
          </span>
          <div>
            <p className="font-saira-italic text-sm sm:text-base font-bold text-white uppercase leading-tight">
              {selectedCount} {selectedCount === 1 ? 'Test Selected' : 'Tests Selected'}
            </p>
            <p className="text-[11px] text-white/70 font-sans-clean hidden sm:block">
              Doorstep home collection ready
            </p>
          </div>
        </div>

        {/* View / Proceed Button */}
        <button
          type="button"
          onClick={onScrollToSelection}
          className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#00FF66] hover:bg-white text-black font-saira-italic font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,255,102,0.6)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
        >
          <span>View My Tests</span>
          <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FloatingSelectedDock;
