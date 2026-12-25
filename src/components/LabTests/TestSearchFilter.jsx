import React from 'react';
import { LAB_CATEGORIES } from '../../data/laboratoryTests';

const POPULAR_SEARCHES = ['CBC', 'HbA1c', 'Lipid Profile', 'TSH', 'RFT', 'LFT', 'Vitamin D3', 'Dengue', 'Urine RE'];

const TestSearchFilter = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  totalMatching,
  totalTests,
  categoryCounts
}) => {
  return (
    <div className="w-full space-y-4">
      {/* Search Bar Input Container */}
      <div className="relative w-full max-w-3xl mx-auto">
        <div className="relative flex items-center">
          {/* Search Icon */}
          <div className="absolute left-4 sm:left-5 text-[#00FF66] pointer-events-none">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Input Field */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your laboratory test…"
            aria-label="Search your laboratory test"
            className="w-full pl-12 sm:pl-14 pr-12 py-3.5 sm:py-4 rounded-2xl bg-[#04160E]/95 border-2 border-[#00FF66]/40 focus:border-[#00FF66] text-white placeholder-white/40 text-sm sm:text-base font-sans-clean outline-none shadow-[0_0_25px_rgba(0,255,102,0.15)] focus:shadow-[0_0_35px_rgba(0,255,102,0.35)] transition-all duration-300"
          />

          {/* Clear Search Button */}
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-4 p-1.5 rounded-lg bg-white/10 hover:bg-[#00FF66] hover:text-black text-white/70 transition-colors"
            >
              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex items-center gap-2 mt-2.5 overflow-x-auto no-scrollbar text-xs font-sans-clean">
          <span className="text-white/50 text-[11px] uppercase tracking-wider shrink-0 font-medium">
            Popular:
          </span>
          {POPULAR_SEARCHES.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSearchQuery(tag)}
              className="px-2.5 py-1 rounded-full bg-[#020A07] hover:bg-[#00FF66]/20 border border-[#00FF66]/30 text-white/80 hover:text-[#00FF66] text-[11px] whitespace-nowrap transition-colors shrink-0"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="w-full overflow-x-auto pb-1 pt-2 no-scrollbar">
        <div className="flex items-center gap-2 min-w-max px-1">
          {LAB_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count = categoryCounts[category] ?? (category === 'All Tests' ? totalTests : 0);

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer font-sans-clean ${
                  isSelected
                    ? 'bg-[#00FF66] text-black shadow-[0_0_20px_rgba(0,255,102,0.5)] font-bold scale-[1.02]'
                    : 'bg-[#04160E]/80 text-white/80 hover:text-white hover:bg-[#062417] border border-[#00FF66]/20'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    isSelected ? 'bg-black text-[#00FF66] font-bold' : 'bg-white/10 text-white/70'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Results Summary Indicator */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-white/70 px-1 pt-1 font-sans-clean">
        <div>
          {searchQuery ? (
            <span>
              Found <strong className="text-[#00FF66] font-bold">{totalMatching}</strong> tests matching &ldquo;{searchQuery}&rdquo;
              {selectedCategory !== 'All Tests' && ` in ${selectedCategory}`}
            </span>
          ) : (
            <span>
              Showing <strong className="text-[#00FF66] font-bold">{totalMatching}</strong> laboratory tests
              {selectedCategory !== 'All Tests' ? ` in ${selectedCategory}` : ' across all categories'}
            </span>
          )}
        </div>

        {(searchQuery || selectedCategory !== 'All Tests') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All Tests');
            }}
            className="text-xs text-[#00FF66] hover:underline font-semibold flex items-center gap-1"
          >
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default TestSearchFilter;
