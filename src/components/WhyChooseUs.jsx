import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Exactly 4 essential, distinct healthcare benefits (removed the redundant 5th box)
const whyChooseData = [
  {
    title: "Care Without Travel",
    desc: "Get professional healthcare support from the comfort of your home without hospital stress.",
    cta: "Book Home Visit",
    link: "#contact",
    icon: (
      <svg className="w-4 h-4 text-[#00FF66]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )
  },
  {
    title: "Support for Families",
    desc: "Helping families manage elderly, post-op, and chronic medical needs at home with peace of mind.",
    cta: "Request Support",
    link: "#contact",
    icon: (
      <svg className="w-4 h-4 text-[#00FF66]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  {
    title: "Patient Comfort First",
    desc: "Compassionate clinical attention focused on making patients feel safe, dignified, and respected.",
    cta: "Contact Team",
    link: "#contact",
    icon: (
      <svg className="w-4 h-4 text-[#00FF66]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  },
  {
    title: "Simple & Easy Booking",
    desc: "Contact HealCore via WhatsApp to coordinate the doorstep service you need in minutes.",
    cta: "Arrange Care",
    link: "#contact",
    icon: (
      <svg className="w-4 h-4 text-[#00FF66]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="relative w-full bg-[#020A07] text-white py-14 sm:py-18 md:py-20 px-4 sm:px-6 md:px-12 select-none overflow-hidden border-t border-[#00FF66]/20"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#00FF66]/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-2 sm:space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#03140C]/90 backdrop-blur-2xl border border-[#00FF66]/40 text-xs uppercase tracking-widest text-white shadow-xl font-saira-italic max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping shrink-0"></span>
            <span className="text-[#00FF66] font-bold">WHY HEALCORE</span>
            <span className="text-white/40 hidden sm:inline">|</span>
            <span className="hidden sm:inline">HOME HEALTHCARE</span>
          </div>
          <h2 className="font-saira-italic text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
            WHY CHOOSE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00B344] drop-shadow-[0_0_30px_rgba(0,255,102,0.4)]">
              HEALCORE?
            </span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/85 font-normal leading-relaxed">
            HealCore brings reliable, compassionate healthcare support directly to your doorstep so you and your loved ones receive quality care at home.
          </p>
        </div>

        {/* 4 Compact Cards: Clean 2x2 Grid on Mobile, 4 Columns on Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
          {whyChooseData.map((item, index) => (
            <div
              key={index}
              ref={addToRefs}
              className="p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl bg-[#04160E]/95 backdrop-blur-2xl border border-[#00FF66]/20 shadow-xl flex flex-col justify-between group hover:border-[#00FF66]/65 hover:bg-[#062417] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden h-full"
            >
              <div className="space-y-2 sm:space-y-2.5 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-black/50 border border-[#00FF66]/30 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <span className="font-saira-italic text-[9px] sm:text-[10px] text-[#00FF66] uppercase tracking-wider font-bold">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-saira-italic text-sm sm:text-base md:text-lg font-bold text-white group-hover:text-[#00FF66] transition-colors leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs md:text-sm text-white/75 leading-relaxed font-normal line-clamp-3">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 sm:pt-4 relative z-10 mt-auto">
                <a
                  href={item.link}
                  className="font-saira-italic w-full py-1.5 sm:py-2 px-2 rounded-lg bg-[#00FF66]/10 hover:bg-[#00FF66] border border-[#00FF66]/30 text-[#00FF66] hover:text-black font-bold text-[10px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 text-center"
                >
                  <span>{item.cta}</span>
                  <svg className="w-3 h-3 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Conversion Strip */}
        <div className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-[#04160E]/95 backdrop-blur-2xl border border-[#00FF66]/35 shadow-[0_20px_50px_rgba(0,255,102,0.12)] flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00FF66]"></div>
          
          <div className="space-y-1.5 text-left w-full">
            <span className="font-saira-italic text-[10px] sm:text-xs font-bold text-[#00FF66] bg-[#00FF66]/10 px-2.5 py-0.5 rounded border border-[#00FF66]/30 uppercase">
              FOR PATIENTS & FAMILIES
            </span>
            <h3 className="font-saira-italic text-xl sm:text-2xl md:text-3xl font-black text-white uppercase leading-tight">
              Need Healthcare Support at Home?
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
              Choose the service you need and send your request directly to HealCore on WhatsApp.
            </p>
          </div>

          <a
            href="#contact"
            className="font-saira-italic w-full md:w-auto shrink-0 px-6 sm:px-8 py-3 rounded-xl bg-[#00FF66] hover:bg-white text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(0,255,102,0.5)] hover:scale-105 cursor-pointer text-center"
          >
            <span>Request Home Service</span>
            <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* Small Trust Strip */}
        <div className="py-3 px-3 rounded-xl bg-[#03140C] border border-[#00FF66]/25 text-center font-saira-italic max-w-full">
          <p className="text-[10px] sm:text-xs text-[#00FF66] font-bold tracking-wider uppercase break-words">
            DIRECT WHATSAPP SUPPORT &bull; HOME HEALTHCARE REQUESTS &bull; PROFESSIONAL & COMPASSIONATE CARE
          </p>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
