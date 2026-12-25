import React, { useState, useMemo, useEffect } from 'react';
import logoImg from '../../assets/logo.png';
import { LABORATORY_TESTS, LAB_CATEGORIES } from '../../data/laboratoryTests';
import { HEALCORE_DISPLAY_PHONE, HEALCORE_WHATSAPP_NUMBER } from '../../config/whatsappConfig';
import TestCard from './TestCard';
import TestSearchFilter from './TestSearchFilter';
import MySelectedTestsSection from './MySelectedTestsSection';
import OrderSummaryModal from './OrderSummaryModal';
import FloatingSelectedDock from './FloatingSelectedDock';
import Footer from '../Footer';

const LaboratoryTestsPage = ({ onBackToHome }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Tests');
  const [selectedTests, setSelectedTests] = useState([]);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  // Customer Information Form State
  const [formData, setFormData] = useState({
    patientName: '',
    mobileNumber: '',
    address: '',
    preferredDate: '',
    additionalInstructions: '',
    confirmed: false
  });

  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = { 'All Tests': LABORATORY_TESTS.length };
    LABORATORY_TESTS.forEach((test) => {
      counts[test.category] = (counts[test.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered tests based on search and category
  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return LABORATORY_TESTS.filter((test) => {
      const categoryMatch =
        selectedCategory === 'All Tests' || test.category === selectedCategory;

      if (!categoryMatch) return false;
      if (!q) return true;

      const nameMatch = test.name.toLowerCase().includes(q);
      const catMatch = test.category.toLowerCase().includes(q);
      const sampleMatch = test.sampleType.toLowerCase().includes(q);
      const descMatch = test.description.toLowerCase().includes(q);
      const abbrMatch =
        test.abbreviations &&
        test.abbreviations.some((abbr) => abbr.toLowerCase().includes(q));

      return nameMatch || catMatch || sampleMatch || descMatch || abbrMatch;
    });
  }, [searchQuery, selectedCategory]);

  // Group tests by category for default browsing
  const groupedCategories = useMemo(() => {
    if (searchQuery.trim() || selectedCategory !== 'All Tests') {
      return null;
    }

    const groups = {};
    LAB_CATEGORIES.filter((c) => c !== 'All Tests').forEach((cat) => {
      groups[cat] = LABORATORY_TESTS.filter((t) => t.category === cat);
    });
    return groups;
  }, [searchQuery, selectedCategory]);

  // Toggle selection
  const handleToggleTest = (test) => {
    setSelectedTests((prev) => {
      const exists = prev.some((t) => t.id === test.id);
      if (exists) {
        return prev.filter((t) => t.id !== test.id);
      } else {
        return [...prev, test];
      }
    });
  };

  const handleRemoveTest = (testId) => {
    setSelectedTests((prev) => prev.filter((t) => t.id !== testId));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all selected tests?')) {
      setSelectedTests([]);
    }
  };

  const handleScrollToSelection = () => {
    const section = document.getElementById('my-selected-tests');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#020906] text-white flex flex-col justify-between selection:bg-[#00FF66] selection:text-black">
      {/* 1. Dedicated Laboratory Page Header */}
      <header className="sticky top-0 z-40 w-full bg-[#020906]/95 backdrop-blur-2xl border-b border-[#00FF66]/25 px-4 sm:px-6 md:px-12 py-3 sm:py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo & Back button */}
          <div className="flex items-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={onBackToHome}
              className="flex items-center gap-2 group text-white/80 hover:text-[#00FF66] transition-colors cursor-pointer"
              aria-label="Back to HealCore Home"
            >
              <img
                src={logoImg}
                alt="HealCore Logo"
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_10px_rgba(0,255,102,0.4)]"
              />
            </button>

            <button
              type="button"
              onClick={onBackToHome}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/70 hover:text-[#00FF66] transition-colors py-1 px-2.5 rounded-lg bg-white/5 hover:bg-[#00FF66]/10 border border-white/10 hover:border-[#00FF66]/40"
            >
              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Home</span>
            </button>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Quick My Selected Tests Button */}
            <button
              type="button"
              onClick={handleScrollToSelection}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-[#04160E] border border-[#00FF66]/40 hover:border-[#00FF66] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md"
            >
              <svg className="w-4 h-4 text-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="hidden xs:inline">My Tests</span>
              <span className="font-mono text-xs font-black px-1.5 py-0.5 rounded-full bg-[#00FF66] text-black">
                {selectedTests.length}
              </span>
            </button>

            {/* Direct WhatsApp Help */}
            <a
              href={`https://wa.me/${HEALCORE_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#00FF66]/15 hover:bg-[#00FF66] text-[#00FF66] hover:text-black border border-[#00FF66]/40 font-bold text-xs uppercase tracking-wider transition-all duration-300"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>{HEALCORE_DISPLAY_PHONE}</span>
            </a>
          </div>

        </div>
      </header>

      {/* 2. Main Page Container */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-12 space-y-12 sm:space-y-16">
        
        {/* Page Hero Stage */}
        <section className="text-center max-w-4xl mx-auto space-y-4 pt-4 sm:pt-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#04160E] border border-[#00FF66]/40 text-xs uppercase tracking-widest text-white shadow-xl">
            <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping shrink-0" />
            <span className="font-saira-italic text-[#00FF66] font-bold tracking-wider">
              HEALCORE DIAGNOSTIC LABORATORY
            </span>
          </div>

          <h1 className="font-saira-italic text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight">
            Book Your Laboratory Tests Online
          </h1>

          <p className="text-white/80 text-sm sm:text-lg max-w-2xl mx-auto font-sans-clean leading-relaxed">
            Select your required tests and place your order directly through WhatsApp. Convenient healthcare services at your doorstep.
          </p>

          {/* Trust Highlights */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto text-xs font-sans-clean">
            <div className="p-3 rounded-xl bg-[#04160E]/80 border border-[#00FF66]/20 flex flex-col items-center text-center gap-1">
              <span className="font-saira-italic text-[#00FF66] font-bold text-sm sm:text-base">89+ TESTS</span>
              <span className="text-white/70 text-[11px]">Comprehensive Menu</span>
            </div>
            <div className="p-3 rounded-xl bg-[#04160E]/80 border border-[#00FF66]/20 flex flex-col items-center text-center gap-1">
              <span className="font-saira-italic text-[#00FF66] font-bold text-sm sm:text-base">DOORSTEP</span>
              <span className="text-white/70 text-[11px]">Home Sample Pick</span>
            </div>
            <div className="p-3 rounded-xl bg-[#04160E]/80 border border-[#00FF66]/20 flex flex-col items-center text-center gap-1">
              <span className="font-saira-italic text-[#00FF66] font-bold text-sm sm:text-base">WHATSAPP</span>
              <span className="text-white/70 text-[11px]">Instant Confirmation</span>
            </div>
            <div className="p-3 rounded-xl bg-[#04160E]/80 border border-[#00FF66]/20 flex flex-col items-center text-center gap-1">
              <span className="font-saira-italic text-[#00FF66] font-bold text-sm sm:text-base">ACCURATE</span>
              <span className="text-white/70 text-[11px]">Certified Lab Standard</span>
            </div>
          </div>
        </section>

        {/* 3. Search & Filter Bar */}
        <section className="space-y-6">
          <TestSearchFilter
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            totalMatching={filteredTests.length}
            totalTests={LABORATORY_TESTS.length}
            categoryCounts={categoryCounts}
          />

          {/* Test Catalogue Display */}
          {groupedCategories ? (
            /* Default Mode: Grouped by Category */
            <div className="space-y-12">
              {Object.entries(groupedCategories).map(([category, tests]) => (
                <div key={category} className="space-y-4">
                  {/* Category Header */}
                  <div className="flex items-center justify-between border-b border-[#00FF66]/20 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#00FF66] shadow-[0_0_10px_#00FF66]" />
                      <h2 className="font-saira-italic text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                        {category}
                      </h2>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#00FF66] px-2.5 py-1 rounded-full bg-[#04160E] border border-[#00FF66]/30">
                      {tests.length} {tests.length === 1 ? 'Test' : 'Tests'}
                    </span>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {tests.map((test) => {
                      const isSelected = selectedTests.some((t) => t.id === test.id);
                      return (
                        <TestCard
                          key={test.id}
                          test={test}
                          isSelected={isSelected}
                          onToggle={handleToggleTest}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Search / Filtered View */
            <div className="space-y-4">
              {filteredTests.length === 0 ? (
                <div className="text-center py-16 px-4 rounded-3xl bg-[#04160E]/50 border border-white/10 space-y-3 font-sans-clean">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mx-auto text-white/40">
                    <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="font-saira-italic text-xl font-bold uppercase text-white">
                    No Matching Laboratory Tests Found
                  </h3>
                  <p className="text-white/60 text-sm max-w-md mx-auto">
                    We could not find any test matching &ldquo;{searchQuery}&rdquo;. Try checking the spelling or searching by standard abbreviation (e.g., CBC, TSH, RFT, LFT).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All Tests');
                    }}
                    className="mt-3 px-5 py-2 rounded-xl bg-[#00FF66] text-black font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors"
                  >
                    View All 89 Tests
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {filteredTests.map((test) => {
                    const isSelected = selectedTests.some((t) => t.id === test.id);
                    return (
                      <TestCard
                        key={test.id}
                        test={test}
                        isSelected={isSelected}
                        onToggle={handleToggleTest}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>

        {/* 4. My Selected Tests Section & Patient Booking Form */}
        <MySelectedTestsSection
          selectedTests={selectedTests}
          onRemoveTest={handleRemoveTest}
          onClearAll={handleClearAll}
          formData={formData}
          setFormData={setFormData}
          onProceedToSummary={() => setIsSummaryOpen(true)}
        />

      </main>

      {/* Floating Selected Tests Dock */}
      <FloatingSelectedDock
        selectedCount={selectedTests.length}
        onScrollToSelection={handleScrollToSelection}
      />

      {/* Order Summary & WhatsApp Modal */}
      <OrderSummaryModal
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
        formData={formData}
        selectedTests={selectedTests}
        onOrderCompleted={() => {
          // Keep tests selected so user can refer or start new
        }}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LaboratoryTestsPage;
