import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HealthFirst = () => {
  const containerRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !cardRef.current) return;

    gsap.fromTo(
      cardRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  return (
    <section
      id="health-first"
      ref={containerRef}
      className="relative w-full bg-[#020A07] text-white py-14 sm:py-20 px-4 sm:px-6 md:px-12 select-none overflow-hidden border-t border-[#00FF66]/20"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#00FF66]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div
          ref={cardRef}
          className="p-5 sm:p-8 md:p-14 rounded-2xl sm:rounded-3xl bg-[#04160E]/95 backdrop-blur-2xl border border-[#00FF66]/30 shadow-[0_20px_50px_rgba(0,255,102,0.1)] space-y-4 sm:space-y-6 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 sm:h-1.5 bg-gradient-to-r from-[#00FF66] via-emerald-400 to-transparent"></div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#00FF66]/10 border border-[#00FF66]/30 text-xs text-[#00FF66] font-bold uppercase tracking-wider font-saira-italic max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping shrink-0"></span>
            <span>HEALTH & WELLBEING AWARENESS</span>
          </div>

          <h2 className="font-saira-italic text-2xl sm:text-3xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight">
            YOUR HEALTH SHOULDN’T WAIT UNTIL IT BECOMES <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00B344] drop-shadow-[0_0_25px_rgba(0,255,102,0.4)]">
              AN EMERGENCY.
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-white/85 leading-relaxed font-normal">
            Regular attention to your health can help you identify problems earlier, manage existing conditions, and make everyday care easier. HealCore brings professional healthcare support closer to you.
          </p>

          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href="#contact"
              className="font-saira-italic w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-xl bg-[#00FF66] hover:bg-white text-black font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(0,255,102,0.5)] flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <span>Schedule Health Check</span>
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href="https://wa.me/923128323800"
              target="_blank"
              rel="noopener noreferrer"
              className="font-saira-italic w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-xl bg-[#020A07] border border-[#00FF66]/40 text-[#00FF66] font-bold text-sm sm:text-base uppercase tracking-wider hover:bg-[#062417] transition-all duration-300 flex items-center justify-center gap-2 text-center"
            >
              Speak to Healthcare Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthFirst;
