import React, { useState } from 'react';
import { NURSING_SERVICES } from '../data/nursingServices';
import { buildWhatsAppNursingOrderUrl, HEALCORE_DISPLAY_PHONE } from '../config/whatsappConfig';

const HomeNursingBooking = () => {
  const [selectedServices, setSelectedServices] = useState([]);
  const [formData, setFormData] = useState({
    patientName: '',
    mobileNumber: '',
    area: '',
    address: ''
  });
  const [errors, setErrors] = useState({});

  const toggleService = (service) => {
    setSelectedServices((prev) => {
      const exists = prev.some((s) => s.id === service.id);
      if (exists) {
        return prev.filter((s) => s.id !== service.id);
      }
      return [...prev, service];
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: null }));
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleBooking = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (selectedServices.length === 0) {
      newErrors.services = 'Please select at least one nursing service.';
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

    const url = buildWhatsAppNursingOrderUrl({
      patientName: formData.patientName,
      mobileNumber: formData.mobileNumber,
      area: formData.area,
      address: formData.address,
      selectedServices
    });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Section Header */}
      <div className="text-center space-y-1.5 pb-2">
        <h2 className="font-saira-italic text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
          Home Nursing Services
        </h2>
        <p className="text-xs sm:text-sm text-white/70 font-sans-clean max-w-md mx-auto">
          Select one or more services from the list below and enter your details to book on WhatsApp.
        </p>
      </div>

      {/* Services Error */}
      {errors.services && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-400 text-xs sm:text-sm text-center font-sans-clean">
          {errors.services}
        </div>
      )}

      {/* Compact Services List */}
      <div className="space-y-2">
        {NURSING_SERVICES.map((service) => {
          const isSelected = selectedServices.some((s) => s.id === service.id);

          return (
            <div
              key={service.id}
              onClick={() => toggleService(service)}
              className={`p-3 sm:p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-[#042416] border-[#00FF66] shadow-[0_0_15px_rgba(0,255,102,0.2)]'
                  : 'bg-[#04160E]/90 border-white/10 hover:border-[#00FF66]/40 hover:bg-[#062417]'
              }`}
            >
              <div className="min-w-0 pr-2">
                <h3 className={`font-saira-italic text-base sm:text-lg font-bold uppercase tracking-wide leading-tight ${
                  isSelected ? 'text-[#00FF66]' : 'text-white'
                }`}>
                  {service.title}
                </h3>
                <p className="text-xs text-white/60 line-clamp-1 font-sans-clean mt-0.5">
                  {service.desc}
                </p>
              </div>

              {/* Small Checkbox / Tick Mark */}
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#00FF66] text-black shadow-[0_0_10px_#00FF66]'
                    : 'bg-[#020A07] border border-white/20 text-transparent'
                }`}
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Counter */}
      <div className="flex items-center justify-between text-xs text-white/70 font-sans-clean px-1">
        <span>
          Selected:{' '}
          <strong className="text-[#00FF66] font-bold">
            {selectedServices.length} {selectedServices.length === 1 ? 'service' : 'services'}
          </strong>
        </span>
        {selectedServices.length > 0 && (
          <button
            type="button"
            onClick={() => setSelectedServices([])}
            className="text-xs text-red-400 hover:text-red-300 underline font-semibold"
          >
            Clear selection
          </button>
        )}
      </div>

      {/* Simple Patient Information Form */}
      <form onSubmit={handleBooking} className="p-4 sm:p-6 rounded-2xl bg-[#04160E] border border-[#00FF66]/30 space-y-4 font-sans-clean shadow-lg">
        <h3 className="font-saira-italic text-lg sm:text-xl font-bold uppercase tracking-tight text-white border-b border-white/10 pb-2">
          Patient & Booking Details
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
              placeholder="e.g. Muhammad Ali"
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
              placeholder="e.g. Gulshan / DHA / F-10"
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
            <span>Book Home Service on WhatsApp</span>
          </button>
          <p className="text-[11px] text-white/50 text-center mt-2">
            Direct dispatch to official HealCore WhatsApp ({HEALCORE_DISPLAY_PHONE})
          </p>
        </div>
      </form>
    </div>
  );
};

export default HomeNursingBooking;
