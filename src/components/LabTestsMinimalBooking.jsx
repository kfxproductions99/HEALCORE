import React, { useState, useMemo } from 'react';
import { LABORATORY_TESTS } from '../data/laboratoryTests';
import { buildWhatsAppLabOrderUrl, HEALCORE_DISPLAY_PHONE } from '../config/whatsappConfig';

const POPULAR_TESTS = ['CBC', 'Sugar', 'HbA1c', 'Lipid', 'TSH', 'RFT', 'LFT', 'Vitamin', 'Dengue', 'Urine'];

const LabTestsMinimalBooking = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTests, setSelectedTests] = useState([]);
  const [formData, setFormData] = useState({
    patientName: '',
    mobileNumber: '',
    area: '',
    address: ''
  });
  const [errors, setErrors] = useState({});

  // Filter matching tests based on search query
  const matchingTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      // Default initial view: show all tests in a compact scrollable list
      return LABORATORY_TESTS;
    }

    return LABORATORY_TESTS.filter((test) => {
      const nameMatch = test.name.toLowerCase().includes(q);
      const catMatch = test.category.toLowerCase().includes(q);
      const abbrMatch =
        test.abbreviations &&
        test.abbreviations.some((abbr) => abbr.toLowerCase().includes(q));

      return nameMatch || catMatch || abbrMatch;
    });
  }, [searchQuery]);

  const toggleTest = (test) => {
    setSelectedTests((prev) => {
      const exists = prev.some((t) => t.id === test.id);
      if (exists) {
        return prev.filter((t) => t.id !== test.id);
      }
      return [...prev, test];
    });
    if (errors.tests) {
      setErrors((prev) => ({ ...prev, tests: null }));
    }
  };

  const removeTest = (testId) => {
    setSelectedTests((prev) => prev.filter((t) => t.id !== testId));
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleOrder = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (selectedTests.length === 0) {
      newErrors.tests = 'Please select at least one laboratory test.';
    }
    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Please enter patient name.';
    }
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Please enter mobile number.';
    } else if (formData.mobileNumber.trim().length < 9) {
      newErrors.mobileNumber = 'Please enter a valid mobile number.';
    }
    if (!formData.area.trim()) {
      newErrors.area = 'Please enter area / location.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const url = buildWhatsAppLabOrderUrl({
      patientName: formData.patientName,
      mobileNumber: formData.mobileNumber,
      area: formData.area,
      address: formData.address,
      selectedTests
    });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Section Header */}
      <div className="text-center space-y-1.5 pb-2">
        <h2 className="font-saira-italic text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
          Laboratory Tests Booking
        </h2>
        <p className="text-xs sm:text-sm text-white/70 font-sans-clean max-w-md mx-auto">
          Search for any of our 89 clinical tests, select your required items, and order directly on WhatsApp.
        </p>
      </div>

      {/* ONE Search Bar */}
      <div className="space-y-2">
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#00FF66] pointer-events-none">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your laboratory test…"
            aria-label="Search your laboratory test"
            className="w-full pl-10 sm:pl-11 pr-10 py-3 rounded-xl bg-[#04160E] border-2 border-[#00FF66]/40 focus:border-[#00FF66] text-white placeholder-white/40 text-sm font-sans-clean outline-none transition-all shadow-[0_0_15px_rgba(0,255,102,0.15)] focus:shadow-[0_0_25px_rgba(0,255,102,0.3)]"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-white/50 hover:text-white"
            >
              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 text-xs font-sans-clean">
          <span className="text-white/40 text-[11px] shrink-0 font-medium">Quick search:</span>
          {POPULAR_TESTS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSearchQuery(tag)}
              className="px-2 py-0.5 rounded-full bg-[#020A07] hover:bg-[#00FF66]/20 border border-[#00FF66]/20 text-white/70 hover:text-[#00FF66] text-[11px] whitespace-nowrap transition-colors shrink-0"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Tests Selection Error */}
      {errors.tests && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-400 text-xs sm:text-sm text-center font-sans-clean">
          {errors.tests}
        </div>
      )}

      {/* Compact Selected Tests Area */}
      {selectedTests.length > 0 && (
        <div className="p-3 sm:p-4 rounded-xl bg-[#04160E] border border-[#00FF66]/40 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-sans-clean">
            <span className="font-saira-italic text-sm uppercase text-[#00FF66] font-bold">
              My Selected Tests ({selectedTests.length})
            </span>
            <button
              type="button"
              onClick={() => setSelectedTests([])}
              className="text-xs text-red-400 hover:text-red-300 underline font-semibold"
            >
              Clear all
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {selectedTests.map((test) => (
              <span
                key={test.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00FF66]/15 border border-[#00FF66]/50 text-white text-xs font-medium font-sans-clean"
              >
                <span>{test.name}</span>
                <button
                  type="button"
                  onClick={() => removeTest(test.id)}
                  aria-label={`Remove ${test.name}`}
                  className="p-0.5 rounded hover:bg-white/20 text-[#00FF66] hover:text-white transition-colors"
                >
                  <svg className="w-3 h-3 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Matching Laboratory Tests Compact List */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-white/50 px-1 font-sans-clean">
          <span>
            {searchQuery ? `Matching tests (${matchingTests.length}):` : `All 89 Laboratory Tests (${matchingTests.length}):`}
          </span>
          <span className="text-[11px]">Click any test to add</span>
        </div>

        <div className="max-h-80 overflow-y-auto space-y-1.5 pr-1 no-scrollbar rounded-xl border border-white/10 p-2 bg-[#020A07]/60">
          {matchingTests.length === 0 ? (
            <div className="py-8 text-center text-xs text-white/50 font-sans-clean">
              No matching laboratory tests found for &ldquo;{searchQuery}&rdquo;. Try another term (e.g. CBC, Sugar, TSH).
            </div>
          ) : (
            matchingTests.map((test) => {
              const isSelected = selectedTests.some((t) => t.id === test.id);

              return (
                <div
                  key={test.id}
                  onClick={() => toggleTest(test)}
                  className={`p-2.5 sm:p-3 rounded-lg border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 text-xs sm:text-sm ${
                    isSelected
                      ? 'bg-[#042416] border-[#00FF66] shadow-[0_0_10px_rgba(0,255,102,0.15)] text-white'
                      : 'bg-[#04160E]/80 border-white/5 hover:border-[#00FF66]/40 hover:bg-[#062417] text-white/90'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-[11px] text-[#00FF66]/80 shrink-0">
                      #{test.number}
                    </span>
                    <span className={`font-semibold truncate font-sans-clean ${isSelected ? 'text-[#00FF66]' : 'text-white'}`}>
                      {test.name}
                    </span>
                    <span className="text-[10px] text-white/40 uppercase tracking-wider hidden sm:inline shrink-0">
                      &bull; {test.category}
                    </span>
                  </div>

                  {/* Small Tick Mark or Plus Icon */}
                  <div
                    className={`w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#00FF66] text-black shadow-[0_0_8px_#00FF66]'
                        : 'bg-[#020A07] border border-white/20 text-white/40'
                    }`}
                  >
                    {isSelected ? (
                      <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Simple Patient Information Form */}
      <form onSubmit={handleOrder} className="p-4 sm:p-6 rounded-2xl bg-[#04160E] border border-[#00FF66]/30 space-y-4 font-sans-clean shadow-lg">
        <h3 className="font-saira-italic text-lg sm:text-xl font-bold uppercase tracking-tight text-white border-b border-white/10 pb-2">
          Patient & Sample Collection Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {/* 1. Patient Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1">
              1. Patient Name <span className="text-[#00FF66]">*</span>
            </label>
            <input
              type="text"
              value={formData.patientName}
              onChange={(e) => handleInputChange('patientName', e.target.value)}
              placeholder="e.g. Fatima Tariq"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-[#020A07] border text-white placeholder-white/40 text-sm outline-none transition-all ${
                errors.patientName ? 'border-red-500' : 'border-[#00FF66]/30 focus:border-[#00FF66]'
              }`}
            />
            {errors.patientName && <p className="text-xs text-red-400 mt-1">{errors.patientName}</p>}
          </div>

          {/* 2. Mobile Number */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1">
              2. Mobile Number <span className="text-[#00FF66]">*</span>
            </label>
            <input
              type="tel"
              value={formData.mobileNumber}
              onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
              placeholder="e.g. 03xx-xxxxxxx"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-[#020A07] border text-white placeholder-white/40 text-sm outline-none transition-all ${
                errors.mobileNumber ? 'border-red-500' : 'border-[#00FF66]/30 focus:border-[#00FF66]'
              }`}
            />
            {errors.mobileNumber && <p className="text-xs text-red-400 mt-1">{errors.mobileNumber}</p>}
          </div>

          {/* 3. Area / Location */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1">
              3. Area / Location <span className="text-[#00FF66]">*</span>
            </label>
            <input
              type="text"
              value={formData.area}
              onChange={(e) => handleInputChange('area', e.target.value)}
              placeholder="e.g. Johar Town / Clifton / Blue Area"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-[#020A07] border text-white placeholder-white/40 text-sm outline-none transition-all ${
                errors.area ? 'border-red-500' : 'border-[#00FF66]/30 focus:border-[#00FF66]'
              }`}
            />
            {errors.area && <p className="text-xs text-red-400 mt-1">{errors.area}</p>}
          </div>

          {/* 4. Complete Address (optional) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1">
              4. Complete Address <span className="text-white/40 font-normal lowercase">(optional)</span>
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="House/Street details"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#020A07] border border-[#00FF66]/30 focus:border-[#00FF66] text-white placeholder-white/40 text-sm outline-none transition-all"
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#00FF66] hover:bg-white text-black font-saira-italic font-black text-base uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,255,102,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span>Order Laboratory Tests on WhatsApp</span>
          </button>
          <p className="text-[11px] text-white/50 text-center mt-2">
            Direct dispatch to official HealCore WhatsApp ({HEALCORE_DISPLAY_PHONE})
          </p>
        </div>
      </form>
    </div>
  );
};

export default LabTestsMinimalBooking;
