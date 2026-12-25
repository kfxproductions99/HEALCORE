import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const homeServicesData = [
  {
    title: "Doctor Consultation",
    desc: "Chat or speak with a doctor remotely for medical guidance, diagnosis, and prescription support.",
    tag: "TELEHEALTH",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    )
  },
  {
    title: "Nurse at Home",
    desc: "Professional nursing support at the patient’s home for post-op care, monitoring, and daily assistance.",
    tag: "HOME NURSING",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  },
  {
    title: "Blood Sample Collection",
    desc: "Convenient sample collection from the comfort of home by trained lab technicians with fast reports.",
    tag: "LAB SAMPLING",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.605 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  },
  {
    title: "BP & Sugar Check",
    desc: "Basic health monitoring, vital signs checked and clearly explained at home by trained personnel.",
    tag: "VITALS",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
  {
    title: "Wound Care & Dressing",
    desc: "Home assistance for cleaning, surgical dressing, burn care, and antiseptic wound management.",
    tag: "DRESSING",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    )
  },
  {
    title: "Cannula & Drip Assistance",
    desc: "Professional assistance with cannula insertion, IV drip setup, and fluid administration at home.",
    tag: "IV DRIP",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    title: "Injection Services",
    desc: "Home injection administration (IM/IV/SC) by qualified medical staff where appropriate and permitted.",
    tag: "INJECTIONS",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    )
  },
  {
    title: "Elderly Care",
    desc: "Ongoing compassionate support, mobility help, and medicine tracking for elderly patients needing care at home.",
    tag: "ELDERLY CARE",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[#00FF66]" fill="none" viewBox="0 0 24 24" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    )
  }
];

const Expertise = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const cards = cardRefs.current;
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    const handleMouseMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    };

    cards.forEach((card) => {
      if (!card) return;
      const listener = (e) => handleMouseMove(e, card);
      card.addEventListener('mousemove', listener);
      return () => card.removeEventListener('mousemove', listener);
    });

  }, []);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative w-full bg-[#020A07] text-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 select-none overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/4 w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] bg-[#00FF66]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-8 sm:space-y-12 md:space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#03140C]/90 backdrop-blur-xl border border-[#00FF66]/40 text-xs uppercase tracking-widest text-white shadow-xl max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66] animate-ping shrink-0"></span>
              <span className="font-saira-italic text-[#00FF66] font-bold text-xs sm:text-sm">VERIFIED HEALTHCARE AT HOME</span>
            </div>
            <h2 className="font-saira-italic text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-tight">
              SERVICES YOU CAN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00B344] drop-shadow-[0_0_25px_rgba(0,255,102,0.35)]">
                REQUEST FROM HOME.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-md leading-relaxed font-normal">
            Professional nursing care, blood testing, doctor guidance, and vital monitoring delivered straight to your doorstep.
          </p>
        </div>

        {/* 8 Home Service Cards: 2 Columns on Mobile, 2 on Tablet, 4 on Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">
          {homeServicesData.map((item, index) => (
            <div
              key={index}
              ref={addToRefs}
              className="p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl bg-[#04160E]/95 backdrop-blur-2xl border border-[#00FF66]/20 shadow-xl flex flex-col justify-between group hover:border-[#00FF66]/70 hover:bg-[#062417] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden h-full"
            >
              <div 
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                style={{
                  background: 'radial-gradient(250px circle at var(--mouse-x) var(--mouse-y), rgba(0,255,102,0.15), transparent 70%)'
                }}
              ></div>

              <div className="space-y-2 sm:space-y-3 relative z-10">
                {/* Icon & Tag Row */}
                <div className="flex items-center justify-between gap-1">
                  <div className="p-1.5 sm:p-2 md:p-2.5 rounded-lg bg-black/40 border border-[#00FF66]/30 shrink-0">
                    {item.icon}
                  </div>
                  <span className="font-saira-italic text-[9px] sm:text-[10px] md:text-xs text-[#00FF66] px-1.5 sm:px-2 py-0.5 rounded bg-[#00FF66]/10 border border-[#00FF66]/30 uppercase font-bold shrink-0 truncate max-w-[65%] text-right">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-saira-italic text-sm sm:text-base md:text-xl lg:text-2xl font-bold text-white group-hover:text-[#00FF66] transition-colors leading-tight line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs md:text-sm text-white/75 leading-relaxed font-normal line-clamp-3 sm:line-clamp-none">
                  {item.desc}
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-auto pt-2.5 sm:pt-4 relative z-10">
                <a
                  href="#contact"
                  className="font-saira-italic w-full py-1.5 sm:py-2 md:py-2.5 px-2 rounded-lg bg-[#00FF66]/10 hover:bg-[#00FF66] border border-[#00FF66]/40 text-[#00FF66] hover:text-black font-bold text-[10px] sm:text-xs md:text-sm uppercase tracking-wider flex items-center justify-center gap-1 sm:gap-1.5 transition-all duration-200 active:scale-95 text-center"
                >
                  <span className="hidden sm:inline">Request Service</span>
                  <span className="sm:hidden">Request</span>
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Expertise;