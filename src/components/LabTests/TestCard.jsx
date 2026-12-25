import React from 'react';

const TestCard = ({ test, isSelected, onToggle }) => {
  return (
    <div
      onClick={() => onToggle(test)}
      className={`group relative rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-pointer flex flex-col justify-between border ${
        isSelected
          ? 'bg-[#042416]/90 border-[#00FF66] shadow-[0_0_25px_rgba(0,255,102,0.3)] ring-1 ring-[#00FF66]'
          : 'bg-[#04160E]/85 border-[#00FF66]/20 hover:border-[#00FF66]/50 hover:bg-[#062417]/70 shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
      }`}
    >
      {/* Top Bar: Number & Badges */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="font-mono text-xs font-bold text-[#00FF66]/80 px-2 py-0.5 rounded-md bg-[#020906] border border-[#00FF66]/30">
            #{test.number}
          </span>
          <span className="text-[11px] font-semibold text-white/70 uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#020A07] border border-white/10 shrink-0">
            {test.category}
          </span>
        </div>

        {/* Test Title */}
        <h3 className="font-saira-italic text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#00FF66] transition-colors leading-snug mb-1.5">
          {test.name}
        </h3>

        {/* Clinical Short Description */}
        <p className="text-white/70 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-3 font-sans-clean">
          {test.description}
        </p>
      </div>

      {/* Bottom Bar: Sample Type & Add/Remove Button */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 mt-auto">
        <div className="flex items-center gap-1.5 text-[11px] text-[#00FF66]/90 font-medium font-sans-clean">
          <svg className="w-3.5 h-3.5 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.605 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
          <span className="truncate max-w-[130px] sm:max-w-[150px]">{test.sampleType}</span>
        </div>

        {/* Select / Add Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle(test);
          }}
          aria-label={isSelected ? `Remove ${test.name}` : `Add ${test.name}`}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 shrink-0 ${
            isSelected
              ? 'bg-[#00FF66] text-black shadow-[0_0_15px_rgba(0,255,102,0.6)]'
              : 'bg-[#020A07] text-white/90 border border-[#00FF66]/40 hover:bg-[#00FF66] hover:text-black hover:border-[#00FF66]'
          }`}
        >
          {isSelected ? (
            <>
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Added</span>
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default TestCard;
