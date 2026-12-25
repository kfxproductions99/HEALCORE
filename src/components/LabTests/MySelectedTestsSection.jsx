import React, { useState } from 'react';

const MySelectedTestsSection = ({
  selectedTests,
  onRemoveTest,
  onClearAll,
  formData,
  setFormData,
  onProceedToSummary
}) => {
  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validateAndProceed = (e) => {
    e.preventDefault();
    const errors = {};

    if (!formData.patientName || !formData.patientName.trim()) {
      errors.patientName = 'Please enter patient full name';
    }

    if (!formData.mobileNumber || !formData.mobileNumber.trim()) {
      errors.mobileNumber = 'Please enter mobile / WhatsApp number';
    } else if (formData.mobileNumber.trim().length < 9) {
      errors.mobileNumber = 'Please enter a valid phone number (at least 9 digits)';
    }

    if (!formData.address || !formData.address.trim()) {
      errors.address = 'Please enter complete home address for sample collection';
    }

    if (!formData.confirmed) {
      errors.confirmed = 'Please confirm that your selected laboratory tests are correct';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    onProceedToSummary();
  };

  return (
    <section id="my-selected-tests" className="w-full scroll-mt-24">
      <div className="rounded-3xl bg-[#04160E]/95 border-2 border-[#00FF66]/30 shadow-[0_20px_50px_rgba(0,255,102,0.12)] p-5 sm:p-8 md:p-10 relative overflow-hidden">
        {/* Glow Accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00FF66]/5 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#00FF66]/20 pb-5 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00FF66] text-black flex items-center justify-center font-bold shadow-[0_0_20px_rgba(0,255,102,0.5)]">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="font-saira-italic text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                  My Selected Tests
                </h2>
                <span className="font-mono text-sm font-bold px-2.5 py-0.5 rounded-full bg-[#00FF66] text-black shadow-[0_0_12px_rgba(0,255,102,0.6)]">
                  {selectedTests.length}
                </span>
              </div>
              <p className="text-white/60 text-xs sm:text-sm font-sans-clean">
                Review your test panel and complete patient details for WhatsApp doorstep booking
              </p>
            </div>
          </div>

          {selectedTests.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs sm:text-sm text-red-400 hover:text-red-300 font-semibold underline self-start sm:self-auto transition-colors"
            >
              Clear All Tests
            </button>
          )}
        </div>

        {selectedTests.length === 0 ? (
          /* Empty Selection State */
          <div className="text-center py-12 px-4 rounded-2xl bg-[#020A07]/60 border border-white/5 space-y-3 font-sans-clean">
            <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-white/40">
              <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.605 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-saira-italic uppercase tracking-wide">
              No Laboratory Tests Selected Yet
            </h3>
            <p className="text-white/60 text-xs sm:text-sm max-w-md mx-auto">
              Browse the catalogue above and click <span className="text-[#00FF66] font-semibold">+ Add</span> on any required test. You can choose as many tests as needed for home sample collection.
            </p>
          </div>
        ) : (
          /* Selected Tests Grid + Form */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: List of Selected Tests */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between text-xs text-white/70 uppercase tracking-wider font-semibold font-sans-clean px-1">
                <span>Selected Test Items ({selectedTests.length})</span>
                <span className="text-[#00FF66]">Ready for order</span>
              </div>

              <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1 no-scrollbar">
                {selectedTests.map((test, index) => (
                  <div
                    key={test.id}
                    className="p-3 sm:p-4 rounded-xl bg-[#020A07] border border-[#00FF66]/25 flex items-center justify-between gap-3 group hover:border-[#00FF66]/50 transition-all duration-200"
                  >
                    <div className="min-w-0 flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#00FF66] bg-[#00FF66]/10 px-2 py-0.5 rounded shrink-0">
                        #{test.number}
                      </span>
                      <div className="min-w-0">
                        <p className="font-saira-italic text-sm sm:text-base font-bold text-white uppercase truncate">
                          {test.name}
                        </p>
                        <p className="text-[11px] text-white/50 truncate font-sans-clean">
                          {test.category} &bull; {test.sampleType}
                        </p>
                      </div>
                    </div>

                    {/* Remove Test Button */}
                    <button
                      type="button"
                      onClick={() => onRemoveTest(test.id)}
                      aria-label={`Remove ${test.name}`}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-white/50 hover:text-red-400 transition-colors shrink-0"
                      title="Remove test"
                    >
                      <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              {/* Sample Collection Notice */}
              <div className="p-4 rounded-2xl bg-[#020D08] border border-white/10 text-xs text-white/70 space-y-1.5 font-sans-clean">
                <div className="flex items-center gap-2 text-[#00FF66] font-bold">
                  <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Convenient Doorstep Sampling</span>
                </div>
                <p>
                  A certified HealCore phlebotomist visits your doorstep with sterile, sealed vacuum collection tubes.
                </p>
              </div>
            </div>

            {/* Right Column: Customer Information Form */}
            <div className="lg:col-span-7 rounded-2xl bg-[#020A07] border border-[#00FF66]/30 p-5 sm:p-7 md:p-8 space-y-5">
              <div className="border-b border-white/10 pb-3">
                <h3 className="font-saira-italic text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                  Patient & Doorstep Details
                </h3>
                <p className="text-white/60 text-xs sm:text-sm font-sans-clean">
                  Please provide the patient details to coordinate sample collection
                </p>
              </div>

              <form onSubmit={validateAndProceed} className="space-y-4 font-sans-clean">
                {/* 1. Patient Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                    1. Patient Name <span className="text-[#00FF66]">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.patientName}
                    onChange={(e) => handleInputChange('patientName', e.target.value)}
                    placeholder="Enter patient full name"
                    className={`w-full px-4 py-3 rounded-xl bg-[#04160E] border text-white placeholder-white/40 text-sm outline-none transition-all ${
                      formErrors.patientName
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                        : 'border-[#00FF66]/30 focus:border-[#00FF66] focus:ring-1 focus:ring-[#00FF66]'
                    }`}
                  />
                  {formErrors.patientName && (
                    <p className="text-xs text-red-400 mt-1">{formErrors.patientName}</p>
                  )}
                </div>

                {/* 2. Mobile Number */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                    2. Mobile / WhatsApp Number <span className="text-[#00FF66]">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.mobileNumber}
                    onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                    placeholder="e.g. 0312 8323800 or 03xx-xxxxxxx"
                    className={`w-full px-4 py-3 rounded-xl bg-[#04160E] border text-white placeholder-white/40 text-sm outline-none transition-all ${
                      formErrors.mobileNumber
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                        : 'border-[#00FF66]/30 focus:border-[#00FF66] focus:ring-1 focus:ring-[#00FF66]'
                    }`}
                  />
                  {formErrors.mobileNumber && (
                    <p className="text-xs text-red-400 mt-1">{formErrors.mobileNumber}</p>
                  )}
                </div>

                {/* 3. Complete Address */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                    3. Complete Address <span className="text-[#00FF66]">*</span>
                  </label>
                  <textarea
                    rows={2}
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="House / Flat No, Street, Sector / Area, City (e.g. Karachi / Islamabad / Lahore)"
                    className={`w-full px-4 py-3 rounded-xl bg-[#04160E] border text-white placeholder-white/40 text-sm outline-none transition-all resize-none ${
                      formErrors.address
                        ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                        : 'border-[#00FF66]/30 focus:border-[#00FF66] focus:ring-1 focus:ring-[#00FF66]'
                    }`}
                  />
                  {formErrors.address && (
                    <p className="text-xs text-red-400 mt-1">{formErrors.address}</p>
                  )}
                </div>

                {/* 4. Preferred Date (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                      4. Preferred Date <span className="text-white/40 font-normal normal-case">(optional)</span>
                    </label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#04160E] border border-[#00FF66]/30 focus:border-[#00FF66] text-white text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 5. Additional Instructions (Optional) */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5">
                      5. Instructions <span className="text-white/40 font-normal normal-case">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={formData.additionalInstructions}
                      onChange={(e) => handleInputChange('additionalInstructions', e.target.value)}
                      placeholder="e.g. Fasting sample, morning visit"
                      className="w-full px-4 py-3 rounded-xl bg-[#04160E] border border-[#00FF66]/30 focus:border-[#00FF66] text-white placeholder-white/40 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Confirmation Checkbox */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={formData.confirmed}
                      onChange={(e) => handleInputChange('confirmed', e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-[#00FF66]/40 bg-[#04160E] text-[#00FF66] focus:ring-[#00FF66] accent-[#00FF66] cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm text-white/90 group-hover:text-white leading-snug">
                      I confirm that my selected laboratory tests are correct.
                    </span>
                  </label>
                  {formErrors.confirmed && (
                    <p className="text-xs text-red-400 mt-1 pl-7">{formErrors.confirmed}</p>
                  )}
                </div>

                {/* Submit Action Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#00FF66] hover:bg-white text-black font-saira-italic font-black text-base sm:text-lg uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(0,255,102,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
                  >
                    <span>Review Order & Place on WhatsApp</span>
                    <svg className="w-5 h-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>

          </div>
        )}
      </div>
    </section>
  );
};

export default MySelectedTestsSection;
