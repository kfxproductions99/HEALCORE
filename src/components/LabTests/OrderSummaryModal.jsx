import React, { useState } from 'react';
import { buildWhatsAppLabOrderUrl, HEALCORE_DISPLAY_PHONE } from '../../config/whatsappConfig';

const OrderSummaryModal = ({
  isOpen,
  onClose,
  formData,
  selectedTests,
  onOrderCompleted
}) => {
  const [hasLaunchedWhatsApp, setHasLaunchedWhatsApp] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  if (!isOpen) return null;

  const handlePlaceOrder = () => {
    const url = buildWhatsAppLabOrderUrl({
      patientName: formData.patientName,
      mobileNumber: formData.mobileNumber,
      address: formData.address,
      preferredDate: formData.preferredDate,
      additionalInstructions: formData.additionalInstructions,
      selectedTests
    });

    setWhatsappUrl(url);
    setHasLaunchedWhatsApp(true);

    // Open WhatsApp in a new tab/window for both mobile and desktop
    window.open(url, '_blank', 'noopener,noreferrer');

    if (onOrderCompleted) {
      onOrderCompleted();
    }
  };

  const handleReset = () => {
    setHasLaunchedWhatsApp(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#04160E] border border-[#00FF66]/40 rounded-2xl sm:rounded-3xl shadow-[0_20px_60px_rgba(0,255,102,0.25)] overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Gradient Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00FF66]" />

        {/* Modal Header */}
        <div className="px-5 sm:px-8 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00FF66]/15 border border-[#00FF66]/40 flex items-center justify-center text-[#00FF66]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h2 className="font-saira-italic text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                Laboratory Test Order Summary
              </h2>
              <p className="text-xs text-white/60 font-sans-clean">
                Review your details before opening WhatsApp dispatch
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close summary"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="px-5 sm:px-8 py-6 space-y-6 overflow-y-auto font-sans-clean">
          {hasLaunchedWhatsApp ? (
            /* Post-Launch State */
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#00FF66]/20 border border-[#00FF66] flex items-center justify-center mx-auto text-[#00FF66] shadow-[0_0_30px_rgba(0,255,102,0.4)]">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>

              <h3 className="font-saira-italic text-2xl font-bold uppercase text-white">
                Order Sent to WhatsApp
              </h3>

              <p className="text-white/80 text-sm max-w-md mx-auto">
                WhatsApp has been launched with your complete test order pre-filled. Simply press <strong className="text-[#00FF66]">Send</strong> in WhatsApp to confirm with our HealCore team.
              </p>

              {whatsappUrl && (
                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-[#00FF66] underline hover:text-white"
                  >
                    <span>Click here if WhatsApp did not open automatically</span>
                    <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              )}

              <div className="pt-6 flex justify-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm tracking-wider uppercase transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Pre-Launch Review Summary */
            <>
              {/* Patient Details Card */}
              <div className="rounded-2xl bg-[#020A07] border border-[#00FF66]/20 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="font-saira-italic text-sm uppercase text-[#00FF66] tracking-wider font-bold">
                    Patient Information
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs text-[#00FF66] hover:underline font-semibold"
                  >
                    Edit Information
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div>
                    <span className="text-white/50 block text-[11px] uppercase tracking-wider">Patient Name</span>
                    <span className="text-white font-semibold">{formData.patientName || '—'}</span>
                  </div>

                  <div>
                    <span className="text-white/50 block text-[11px] uppercase tracking-wider">Mobile Number</span>
                    <span className="text-white font-semibold">{formData.mobileNumber || '—'}</span>
                  </div>

                  <div className="sm:col-span-2">
                    <span className="text-white/50 block text-[11px] uppercase tracking-wider">Complete Address</span>
                    <span className="text-white font-semibold">{formData.address || '—'}</span>
                  </div>

                  <div>
                    <span className="text-white/50 block text-[11px] uppercase tracking-wider">Preferred Date</span>
                    <span className="text-white font-semibold">
                      {formData.preferredDate || 'As soon as possible (Flexible)'}
                    </span>
                  </div>

                  <div>
                    <span className="text-white/50 block text-[11px] uppercase tracking-wider">Additional Instructions</span>
                    <span className="text-white font-semibold">
                      {formData.additionalInstructions || 'None'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Selected Tests List Card */}
              <div className="rounded-2xl bg-[#020A07] border border-[#00FF66]/20 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="font-saira-italic text-sm uppercase text-[#00FF66] tracking-wider font-bold">
                      Selected Laboratory Tests
                    </span>
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-[#00FF66] text-black">
                      {selectedTests.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs text-[#00FF66] hover:underline font-semibold"
                  >
                    Edit Tests
                  </button>
                </div>

                <div className="max-h-56 overflow-y-auto space-y-2 pr-1 no-scrollbar">
                  {selectedTests.map((test, idx) => (
                    <div
                      key={test.id}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#04160E] border border-white/5 text-xs sm:text-sm"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-xs font-bold text-[#00FF66] shrink-0">
                          {idx + 1}.
                        </span>
                        <span className="font-semibold text-white truncate">
                          {test.name}
                        </span>
                      </div>
                      <span className="text-[11px] text-white/50 uppercase tracking-wider shrink-0 bg-white/5 px-2 py-0.5 rounded">
                        {test.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official HealCore WhatsApp Note */}
              <div className="p-3.5 rounded-xl bg-[#00FF66]/10 border border-[#00FF66]/30 flex items-center gap-3 text-xs text-white/90">
                <div className="w-8 h-8 rounded-full bg-[#00FF66] text-black flex items-center justify-center shrink-0 font-bold">
                  ✓
                </div>
                <div>
                  <p className="font-semibold text-white">Direct Doorstep Dispatch</p>
                  <p className="text-white/70">
                    Your request will be routed directly to the official HealCore WhatsApp ({HEALCORE_DISPLAY_PHONE}) for scheduling sample collection.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer Actions */}
        {!hasLaunchedWhatsApp && (
          <div className="px-5 sm:px-8 py-4 bg-[#020A07] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors order-2 sm:order-1"
            >
              ← Edit Selection
            </button>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#00FF66] hover:bg-white text-black font-saira-italic font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(0,255,102,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer order-1 sm:order-2"
            >
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>Confirm & Place Order on WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderSummaryModal;
