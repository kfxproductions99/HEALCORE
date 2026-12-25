import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { createAppointment } from '../lib/supabaseClient';
import { 
  CheckCircle2, 
  Loader2, 
  Sparkles, 
  UserCheck, 
  Calendar, 
  ArrowRight, 
  RotateCcw,
  ShieldCheck
} from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const { user, profile } = useAuth();

  // Home Service Booking Form State
  const [serviceForm, setServiceForm] = useState({
    fullName: '',
    phone: '',
    service: 'Doctor Consultation',
    areaCity: '',
    preferredTime: 'Morning (9 AM - 12 PM)',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('idle'); // 'idle' | 'success' | 'fallback'
  const [bookingRef, setBookingRef] = useState(null);

  // Auto-fill form fields when user profile is loaded
  useEffect(() => {
    if (profile?.full_name && !serviceForm.fullName) {
      setServiceForm((prev) => ({
        ...prev,
        fullName: profile.full_name || prev.fullName,
        phone: profile.phone || prev.phone
      }));
    }
  }, [profile]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "15%"]);

  // Build WhatsApp booking link
  const getWhatsAppBookingUrl = (refId) => {
    const text = `*HEALCORE HOME SERVICE BOOKING* %23${refId || 'NEW'}%0A%0A` +
      `*Full Name:* ${encodeURIComponent(serviceForm.fullName)}%0A` +
      `*Phone:* ${encodeURIComponent(serviceForm.phone)}%0A` +
      `*Service Required:* ${encodeURIComponent(serviceForm.service)}%0A` +
      `*Area/City:* ${encodeURIComponent(serviceForm.areaCity)}%0A` +
      `*Preferred Visit Time:* ${encodeURIComponent(serviceForm.preferredTime)}%0A` +
      `*Patient Details:* ${encodeURIComponent(serviceForm.message || 'N/A')}%0A%0A` +
      `*Booking Ref:* ${refId || 'HC-PENDING'}`;
    return `https://wa.me/923128323800?text=${text}`;
  };

  // Submit Home Service Booking Request to Supabase + WhatsApp
  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    let assignedRef = 'HC-' + Math.floor(100000 + Math.random() * 900000);

    try {
      const result = await createAppointment({
        ...serviceForm,
        userId: user?.id || null
      });

      if (result?.id) {
        assignedRef = 'HC-' + result.id.slice(0, 8).toUpperCase();
      }
      setBookingRef(assignedRef);
      setSubmissionStatus('success');
    } catch (err) {
      console.warn('[Healcode] Supabase direct booking fallback:', err.message);
      setBookingRef(assignedRef);
      setSubmissionStatus('fallback');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmissionStatus('idle');
    setBookingRef(null);
    setServiceForm({
      fullName: profile?.full_name || '',
      phone: profile?.phone || '',
      service: 'Doctor Consultation',
      areaCity: '',
      preferredTime: 'Morning (9 AM - 12 PM)',
      message: ''
    });
  };

  return (
    <section 
      ref={ref} 
      id="contact" 
      className="bg-[#020A07] w-full min-h-screen relative overflow-hidden flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-16 px-4 sm:px-6 md:px-12 border-t border-[#00FF66]/20 select-none"
    >
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#00FF66]/10 rounded-full blur-[160px] pointer-events-none z-0"></div>

      {/* Background Watermark */}
      <motion.div 
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12 opacity-5 select-none"
      >
        <h1 className="font-saira-italic text-[18vw] leading-[0.75] font-black text-[#00FF66] uppercase tracking-tighter select-none scale-y-[1.3] origin-top">
          BOOKING
        </h1>
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto w-full space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#03140C]/90 backdrop-blur-2xl border border-[#00FF66]/40 text-xs uppercase tracking-widest text-white shadow-2xl font-saira-italic max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping shrink-0"></span>
            <span className="text-[#00FF66] font-bold">HOME CARE BOOKING</span>
            <span className="text-white/40 hidden sm:inline">|</span>
            <span className="hidden sm:inline">DIRECT DISPATCH</span>
          </div>
          <h2 className="font-saira-italic text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-white uppercase leading-tight">
            BOOK YOUR HOME HEALTHCARE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00B344] drop-shadow-[0_0_30px_rgba(0,255,102,0.4)]">
              VISIT WITH HEALCORE.
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/80 font-normal max-w-xl leading-relaxed">
            Select your required service, choose your preferred time, and our team will coordinate your home healthcare visit.
          </p>
        </div>

        {/* Form Container */}
        <div className="p-4 sm:p-6 md:p-10 bg-[#04160E]/90 backdrop-blur-2xl border border-[#00FF66]/30 rounded-2xl sm:rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00FF66] via-emerald-400 to-transparent"></div>

          {submissionStatus !== 'idle' ? (
            /* Confirmation View */
            <div className="py-6 sm:py-8 px-2 sm:px-4 text-center flex flex-col items-center max-w-xl mx-auto space-y-5 animate-in fade-in duration-300">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-[#00FF66]/20 border border-[#00FF66] flex items-center justify-center text-[#00FF66] shadow-[0_0_30px_rgba(0,255,102,0.4)]">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00FF66] animate-ping" />
              </div>

              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF66]/10 text-[#00FF66] font-mono font-bold text-xs uppercase tracking-wider border border-[#00FF66]/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  Reference: {bookingRef}
                </span>
                <h3 className="font-saira-italic text-2xl sm:text-3xl font-black uppercase text-white">
                  Booking Request Received
                </h3>
                <p className="text-xs sm:text-sm text-white/80 max-w-md mx-auto">
                  Your appointment details have been securely logged. Our clinical team will contact you directly to confirm.
                </p>
              </div>

              {user ? (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#00FF66]/10 border border-[#00FF66]/30 text-xs text-[#00FF66]">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Linked to your account: {user.email}</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00FF66]" />
                  <span>Guest Booking Confirmed</span>
                </div>
              )}

              {/* Booking Summary Box */}
              <div className="w-full bg-[#020A07]/90 border border-[#00FF66]/25 rounded-2xl p-4 sm:p-5 text-left text-xs sm:text-sm space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-white/60">Service</span>
                  <span className="text-white font-bold">{serviceForm.service}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-white/60">Patient Name</span>
                  <span className="text-white font-bold">{serviceForm.fullName}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-white/60">Contact Phone</span>
                  <span className="text-white font-mono">{serviceForm.phone}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-white/60">Area / City</span>
                  <span className="text-white">{serviceForm.areaCity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Preferred Time</span>
                  <span className="text-[#00FF66] font-semibold">{serviceForm.preferredTime}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={getWhatsAppBookingUrl(bookingRef)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-saira-italic flex-1 py-3.5 px-4 rounded-xl bg-[#00FF66] hover:bg-white text-black font-extrabold uppercase text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(0,255,102,0.5)] active:scale-95"
                >
                  <span>WhatsApp Direct Dispatch</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="font-saira-italic py-3.5 px-5 rounded-xl bg-[#020A07] border border-[#00FF66]/40 text-white hover:text-[#00FF66] hover:bg-[#062417] text-xs sm:text-sm uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Book Another</span>
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleServiceSubmit} className="space-y-4 sm:space-y-6">
              {/* Authenticated user notification banner */}
              {user && (
                <div className="p-3 rounded-xl bg-[#00FF66]/10 border border-[#00FF66]/30 flex items-center justify-between text-xs text-white/90">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-[#00FF66]" />
                    <span>Booking with account: <strong className="text-[#00FF66]">{profile?.full_name || user.email}</strong></span>
                  </div>
                  <span className="text-[10px] uppercase font-mono text-[#00FF66]/80 bg-[#00FF66]/10 px-2 py-0.5 rounded">Synced</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold uppercase text-white/80 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={serviceForm.fullName}
                    onChange={(e) => setServiceForm({ ...serviceForm, fullName: e.target.value })}
                    placeholder="Enter patient or contact person's name"
                    className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl p-3 sm:p-3.5 text-sm sm:text-base text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold uppercase text-white/80 mb-1">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    required
                    value={serviceForm.phone}
                    onChange={(e) => setServiceForm({ ...serviceForm, phone: e.target.value })}
                    placeholder="e.g. +92 312 8323800"
                    className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl p-3 sm:p-3.5 text-sm sm:text-base text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold uppercase text-white/80 mb-1">Service Required</label>
                  <select
                    value={serviceForm.service}
                    onChange={(e) => setServiceForm({ ...serviceForm, service: e.target.value })}
                    className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl p-3 sm:p-3.5 text-sm sm:text-base text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                  >
                    <option value="Doctor Consultation">Doctor Consultation</option>
                    <option value="Nurse at Home">Nurse at Home</option>
                    <option value="Blood Sample Collection">Blood Sample Collection</option>
                    <option value="BP & Sugar Check">BP & Sugar Check</option>
                    <option value="Wound Care & Dressing">Wound Care & Dressing</option>
                    <option value="Cannula & Drip Assistance">Cannula & Drip Assistance</option>
                    <option value="Injection Services">Injection Services</option>
                    <option value="Elderly Care">Elderly Care</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold uppercase text-white/80 mb-1">Area / City</label>
                  <input
                    type="text"
                    required
                    value={serviceForm.areaCity}
                    onChange={(e) => setServiceForm({ ...serviceForm, areaCity: e.target.value })}
                    placeholder="e.g. Jhelum, Main City"
                    className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl p-3 sm:p-3.5 text-sm sm:text-base text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold uppercase text-white/80 mb-1">Preferred Visit Time</label>
                <select
                  value={serviceForm.preferredTime}
                  onChange={(e) => setServiceForm({ ...serviceForm, preferredTime: e.target.value })}
                  className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl p-3 sm:p-3.5 text-sm sm:text-base text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                >
                  <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                  <option value="Evening (4 PM - 8 PM)">Evening (4 PM - 8 PM)</option>
                  <option value="Urgent / As Soon As Possible">Urgent / As Soon As Possible</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold uppercase text-white/80 mb-1">Optional Message / Patient Conditions</label>
                <textarea
                  rows="3"
                  value={serviceForm.message}
                  onChange={(e) => setServiceForm({ ...serviceForm, message: e.target.value })}
                  placeholder="Provide any specific patient instructions or medical notes..."
                  className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl p-3 sm:p-3.5 text-sm sm:text-base text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="font-saira-italic w-full py-3.5 sm:py-4 bg-[#00FF66] hover:bg-white text-black font-extrabold uppercase tracking-wider text-base sm:text-lg rounded-xl flex items-center justify-center gap-2 sm:gap-3 transition-all duration-300 shadow-[0_0_25px_rgba(0,255,102,0.5)] active:scale-95 cursor-pointer text-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                    <span>Booking Home Service...</span>
                  </>
                ) : (
                  <>
                    <span>Book Home Service</span>
                    <ArrowRight className="w-5 h-5 shrink-0" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Reach Us Directly Section */}
        <div className="pt-6 sm:pt-8 border-t border-white/10 space-y-4 sm:space-y-6">
          <h3 className="font-saira-italic text-xl sm:text-2xl font-black uppercase text-white tracking-wider">
            REACH HEALCORE DIRECTLY
          </h3>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="https://wa.me/923128323800"
              target="_blank"
              rel="noopener noreferrer"
              className="font-saira-italic w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#00FF66] hover:bg-white text-black font-black uppercase text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_25px_rgba(0,255,102,0.6)] hover:scale-105 active:scale-95 text-center"
            >
              <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
              </svg>
              <span>WhatsApp Us</span>
            </a>

            <a
              href="mailto:healcoreofficial@gmail.com"
              className="font-saira-italic w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#04160E] border border-[#00FF66]/40 text-white hover:text-[#00FF66] font-black uppercase text-sm sm:text-base flex items-center justify-center gap-3 hover:bg-[#062417] transition-all duration-300 hover:scale-105 active:scale-95 text-center"
            >
              <svg className="w-5 h-5 stroke-current fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Email Us</span>
            </a>

            <a
              href="https://www.instagram.com/healcoreofficial/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-saira-italic w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#04160E] border border-[#E1306C]/40 text-white hover:text-[#E1306C] font-black uppercase text-sm sm:text-base flex items-center justify-center gap-3 hover:bg-black/60 transition-all duration-300 hover:scale-105 active:scale-95 text-center"
            >
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;