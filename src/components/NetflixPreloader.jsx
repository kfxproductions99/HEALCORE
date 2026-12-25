import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import logoImg from '../assets/logo.png';

const MinimalPreloader = ({ onComplete }) => {
  const preloaderRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    tl.set(preloaderRef.current, { autoAlpha: 1 })
      .fromTo(
        contentRef.current,
        { scale: 0.95, opacity: 0, filter: "blur(8px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }
      )
      .to(contentRef.current, {
        scale: 1.05,
        opacity: 0,
        filter: "blur(10px)",
        duration: 0.4,
        ease: "power2.in",
        delay: 0.6
      })
      .to(preloaderRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut"
      });
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] bg-[#020906] flex items-center justify-center select-none overflow-hidden"
    >
      <div ref={contentRef} className="flex flex-col items-center gap-4">
        {/* Neon Green Pulsing Medical Indicator */}
        <div className="w-3 h-3 rounded-full bg-[#00FF66] shadow-[0_0_20px_#00FF66] animate-ping"></div>

        {/* HealCore Logo */}
        <img 
          src={logoImg} 
          alt="HealCore Logo" 
          className="h-12 sm:h-16 md:h-20 w-auto object-contain drop-shadow-[0_0_25px_rgba(0,255,102,0.6)]" 
        />
        <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] sm:tracking-[0.35em] text-[#00FF66]/80 text-center px-4">
          HEALCORE HOME HEALTHCARE
        </span>
      </div>
    </div>
  );
};

export default MinimalPreloader;