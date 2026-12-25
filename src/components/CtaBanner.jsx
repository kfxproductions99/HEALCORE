import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CtaBanner = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  return (
    <section className="relative w-full bg-[#020A07] text-white py-12 sm:py-16 px-4 sm:px-6 md:px-12 select-none border-t border-[#00FF66]/20 overflow-hidden">
      <div
        ref={containerRef}
        className="max-w-5xl mx-auto p-6 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl bg-[#04160E]/95 backdrop-blur-2xl border border-[#00FF66]/40 shadow-[0_20px_50px_rgba(0,255,102,0.15)] text-center space-y-4 sm:space-y-6 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 sm:h-1.5 bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00FF66]"></div>

        <h2 className="font-saira-italic text-2xl sm:text-4xl md:text-6xl font-black text-white uppercase tracking-tight leading-tight">
          NEED HEALTHCARE AT HOME?
        </h2>

        <p className="text-sm sm:text-lg md:text-xl text-white/85 font-normal max-w-2xl mx-auto leading-relaxed">
          Let HealCore bring professional care closer to you.
        </p>

        <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          <a
            href="#contact"
            className="font-saira-italic w-full sm:w-auto px-6 sm:px-10 py-3.5 sm:py-4 rounded-xl bg-[#00FF66] hover:bg-white text-black font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(0,255,102,0.6)] hover:scale-105 active:scale-95 cursor-pointer text-center"
          >
            Book Home Service
          </a>

          <a
            href="https://wa.me/923128323800"
            target="_blank"
            rel="noopener noreferrer"
            className="font-saira-italic w-full sm:w-auto px-6 sm:px-10 py-3.5 sm:py-4 rounded-xl bg-[#020A07] border border-[#00FF66]/40 text-[#00FF66] font-bold text-sm sm:text-base uppercase tracking-wider hover:bg-[#062417] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer text-center"
          >
            Contact HealCore
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
