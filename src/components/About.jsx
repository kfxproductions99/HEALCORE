import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(
      cardRefs.current,
      { y: 80, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    );

    const cards = cardRefs.current;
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
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#020906] text-white py-32 px-6 md:px-12 flex flex-col justify-center select-none overflow-hidden"
    >
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-[#00FF66]/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-950/20 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-[#03140C]/90 backdrop-blur-2xl border border-[#00FF66]/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping"></span>
            <span className="font-saira-italic text-[#00FF66] font-bold text-sm">ABOUT HEALCORE</span>
          </div>
          <h2 className="font-saira-italic text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
            BRINGING QUALITY HEALTHCARE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00B344] drop-shadow-[0_0_30px_rgba(0,255,102,0.4)]">
              DIRECTLY TO YOUR HOME.
            </span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Our Mission */}
          <div
            ref={addToRefs}
            className="md:col-span-7 p-8 md:p-12 bg-[#04160E]/90 backdrop-blur-2xl border border-[#00FF66]/20 rounded-[2.5rem] shadow-2xl flex flex-col justify-between relative group hover:border-[#00FF66]/60 transition-all duration-500 overflow-hidden"
          >
            <div 
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(0,255,102,0.15), transparent 70%)'
              }}
            ></div>
            
            <div className="space-y-5 relative z-10">
              <h3 className="font-saira-italic text-sm uppercase tracking-wider text-[#00FF66] font-bold">Our Patient-Centered Mission</h3>
              <p className="font-saira-italic text-xl md:text-2xl font-bold text-white/95 leading-relaxed">
                "HEALTHCARE SHOULD BE CONVENIENT, COMFORTABLE, AND ACCESSIBLE. GETTING PROFESSIONAL MEDICAL SUPPORT SHOULDN'T ALWAYS MEAN TRAVELLING OR WAITING IN LONG HOSPITAL QUEUES."
              </p>
              <p className="font-saira-italic text-base md:text-lg text-white/80 leading-relaxed">
                HealCore was founded to give families a reliable, compassionate way to manage healthcare needs at home. From elderly care and blood sample collection to nurse visits and routine BP/sugar checks, we deliver care with dignity.
              </p>
            </div>
            
            <div className="pt-8 flex flex-wrap gap-2 relative z-10">
              {[
                { label: 'LOCATION', value: 'JHELUM, PAKISTAN' },
                { label: 'FOUNDER & CEO', value: 'KHURRAM' },
                { label: 'FOCUS', value: 'HOME HEALTHCARE' },
              ].map((item, i) => (
                <div key={i} className="px-4 py-2 rounded bg-white/5 border border-[#00FF66]/20 text-xs text-white/90 flex flex-col gap-0.5 font-saira-italic">
                  <span className="text-[#00FF66] text-[11px] tracking-wider uppercase">{item.label}</span>
                  <span className="text-white font-bold text-sm uppercase">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Who We Serve */}
          <div
            ref={addToRefs}
            className="md:col-span-5 p-8 md:p-12 bg-[#04160E]/90 backdrop-blur-2xl border border-[#00FF66]/20 rounded-[2.5rem] shadow-2xl flex flex-col justify-between relative group hover:border-[#00FF66]/60 transition-all duration-500 overflow-hidden"
          >
            <div 
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(0,255,102,0.15), transparent 70%)'
              }}
            ></div>
            
            <div className="space-y-5 relative z-10">
              <h3 className="font-saira-italic text-sm uppercase tracking-wider text-[#00FF66] font-bold">Who We Help</h3>
              <ul className="space-y-4 text-base text-white/90 font-saira-italic">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#00FF66] font-bold shrink-0">•</span>
                  <span><strong className="text-white">ELDERLY PATIENTS</strong> — Ongoing compassionate care, vitals tracking, and assistance at home.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#00FF66] font-bold shrink-0">•</span>
                  <span><strong className="text-white">RECOVERING INDIVIDUALS</strong> — Post-procedure nursing support, wound dressing, and IV fluid care.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#00FF66] font-bold shrink-0">•</span>
                  <span><strong className="text-white">BUSY FAMILIES</strong> — Convenient home blood sampling and doctor consultations without travel.</span>
                </li>
              </ul>
            </div>
            
            <div className="pt-6 space-y-1 font-saira-italic text-sm text-white/60 uppercase relative z-10">
              <div>PRINCIPLE — COMFORTABLE & SAFE HEALTHCARE</div>
              <div>RELIABILITY — VERIFIED HEALTHCARE STAFF</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;