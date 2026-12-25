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

    // --- Cinematic Stagger Entrance on Scroll ---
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

    // --- Interactive Magnetic Mouse Spotlight per Bento Card ---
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
      className="relative w-full min-h-screen bg-[#050505] text-white py-32 px-6 md:px-12 flex flex-col justify-center select-none overflow-hidden"
    >
      {/* Background Cinematic Red Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
            <span className="text-red-500 font-bold">EPISODE 01</span>
            <span className="text-white/40">|</span>
            <span>THE FOUNDER</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
            THE IDEA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700 drop-shadow-[0_0_30px_rgba(229,9,20,0.4)]">
              HEALCORE.
            </span>
          </h2>
        </div>

        {/* Bento Grid Layout with Interactive Mouse Light Tracking */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Founder Story (Span 7) */}
          <div
            ref={addToRefs}
            className="md:col-span-7 p-8 md:p-12 bg-[#141414]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl flex flex-col justify-between relative group hover:border-red-600/60 transition-all duration-500 overflow-hidden"
          >
            {/* Real-time mouse hover spotlight highlight */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.15), transparent 70%)'
              }}
            ></div>

            <div className="absolute top-0 right-0 p-8 text-white/5 font-mono text-7xl font-black pointer-events-none">
              01
            </div>
            
            <div className="space-y-5 relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold">Background — From Student To Builder</h3>
              <p className="text-lg md:text-xl font-medium text-white/90 leading-relaxed">
                "I SAW A PROBLEM: MEDICAL STUDENTS HAVE TO SEARCH THROUGH BOOKS, NOTES, PDFs AND RANDOM SOURCES JUST TO PREPARE FOR THEIR EXAMS. HEALCORE IS MY ATTEMPT TO PUT THE RIGHT MATERIAL IN ONE SIMPLE PLACE."
              </p>
              <p className="text-sm md:text-base text-white/60 font-light leading-relaxed">
                MY BACKGROUND IS ROOTED IN EDUCATION, HEALTHCARE AND TECHNOLOGY. INSTEAD OF BUILDING ANOTHER GENERIC APP, I WANTED TO BUILD SOMETHING THAT SOLVES A REAL PROBLEM FOR STUDENTS.
              </p>
              <p className="text-xs font-mono text-white/40 uppercase tracking-widest pt-2">
                BUILDING FOR STUDENTS. DESIGNED AROUND REAL PROBLEMS.
              </p>
            </div>
            
            <div className="pt-8 flex flex-wrap gap-2 relative z-10">
              {[
                { label: 'ORIGIN', value: 'JHELUM, PAKISTAN' },
                { label: 'ROLE', value: 'FOUNDER & CEO' },
                { label: 'PROJECT', value: 'HEALCORE' },
              ].map((item, i) => (
                <div key={i} className="px-3.5 py-2 rounded bg-white/5 border border-white/10 text-xs font-mono text-white/80 flex flex-col gap-0.5">
                  <span className="text-red-500 text-[10px] tracking-widest">{item.label}</span>
                  <span className="text-white font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: HealCore Milestones (Span 5) */}
          <div
            ref={addToRefs}
            className="md:col-span-5 p-8 md:p-12 bg-[#141414]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl flex flex-col justify-between relative group hover:border-red-600/60 transition-all duration-500 overflow-hidden"
          >
            {/* Real-time mouse hover spotlight highlight */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.15), transparent 70%)'
              }}
            ></div>

            <div className="absolute top-0 right-0 p-8 text-white/5 font-mono text-7xl font-black pointer-events-none">
              02
            </div>
            
            <div className="space-y-5 relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold">Milestones & Accolades</h3>
              <ul className="space-y-4 text-sm text-white/80 font-light">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold font-mono text-[10px] mt-0.5 shrink-0">01 —</span>
                  <span><strong className="text-white">THE IDEA</strong> — Identified the need for better organised medical study material.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold font-mono text-[10px] mt-0.5 shrink-0">02 —</span>
                  <span><strong className="text-white">HEALCORE</strong> — Turned the idea into a student-focused education platform.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold font-mono text-[10px] mt-0.5 shrink-0">03 —</span>
                  <span><strong className="text-white">STUDENT-FIRST</strong> — Designed the experience around simplicity, accessibility and exam preparation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 font-bold font-mono text-[10px] mt-0.5 shrink-0">04 —</span>
                  <span><strong className="text-white">2026</strong> — Building HealCore into a modern digital learning platform.</span>
                </li>
              </ul>
            </div>
            
            <div className="pt-6 space-y-0.5 font-mono text-xs text-white/40 relative z-10">
              <div>MISSION — SIMPLIFY MEDICAL EDUCATION</div>
              <div>FOCUS — STUDENT LEARNING</div>
            </div>
          </div>

          {/* Card 3: HealCore System (Span 12) */}
          <div
            ref={addToRefs}
            className="md:col-span-12 p-8 md:p-12 bg-[#141414]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 hover:border-red-600/60 transition-all duration-500 overflow-hidden relative group"
          >
            {/* Real-time mouse hover spotlight highlight */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'radial-gradient(500px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.15), transparent 70%)'
              }}
            ></div>

            <div className="space-y-2 text-left relative z-10 shrink-0">
              <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold">HealCore System</h3>
              <p className="text-base md:text-lg font-semibold text-white">The building blocks of HealCore.</p>
              <p className="text-xs font-mono text-white/30 uppercase tracking-widest pt-1">THE VISION — MAKE MEDICAL EDUCATION FEEL LESS COMPLICATED.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 relative z-10">
              {[
                { tag: 'MEDICAL EDUCATION', sub: 'DISPENSER • NURSING • LAB • X-RAY • OT' },
                { tag: 'STUDY MATERIAL', sub: 'ORGANISED • EXAM-FOCUSED • EASY TO UNDERSTAND' },
                { tag: 'STUDENT EXPERIENCE', sub: 'SIMPLE • FAST • MOBILE-FRIENDLY' },
                { tag: 'DIGITAL LEARNING', sub: 'COURSES • NOTES • REVISION' },
                { tag: 'CORE PRINCIPLE', sub: 'LESS SEARCHING. MORE LEARNING.' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2.5 rounded bg-white/[0.04] border border-white/10 text-xs font-mono uppercase tracking-wider text-white shadow-inner hover:bg-red-600/20 hover:border-red-600/40 hover:scale-105 transition-all flex flex-col gap-1"
                >
                  <span className="text-red-500 font-bold">{item.tag}</span>
                  <span className="text-white/50 normal-case tracking-normal font-light text-[10px]">{item.sub}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Vision Statement */}
        <div className="flex flex-col items-center text-center space-y-4 py-8 border-t border-white/5">
          <span className="text-xs font-mono uppercase tracking-widest text-red-500">The Vision</span>
          <p className="text-2xl md:text-3xl font-black tracking-tight text-white max-w-2xl leading-tight">
            "MAKE MEDICAL EDUCATION FEEL LESS COMPLICATED."
          </p>
          <p className="text-sm text-white/50 font-light max-w-lg leading-relaxed">
            HEALCORE IS BEING BUILT TO GIVE STUDENTS A CLEANER WAY TO LEARN, REVISE AND PREPARE.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;