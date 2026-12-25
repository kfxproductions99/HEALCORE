import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    title: "HealCore Medical Portal",
    category: "Medical Study System",
    description: "Consolidates medical study notes, exam past-papers, and practical guides for Dispenser, Nursing, and Lab students.",
    tags: ["Study Portal", "Past Papers", "Notes Hub"],
    match: "100%"
  },
  {
    title: "Dispenser Technique Module",
    category: "Pharmaceutical Education",
    description: "Interactive drug dispensing guidelines, dosage calculation practice, and prescription interpretation.",
    tags: ["Drug Dispensing", "Dosage Math", "Rx Reading"],
    match: "98%"
  },
  {
    title: "BS Nursing Protocols",
    category: "BS Nursing Education",
    description: "Step-by-step clinical nursing procedures, patient vital monitoring guides, and care planning tutorials.",
    tags: ["BS Nursing", "Vitals", "Wound Care"],
    match: "97%"
  },
  {
    title: "Lab Technology Assistant",
    category: "Diagnostic Testing",
    description: "Comprehensive laboratory diagnostic procedures, hematology charts, and microbiology test revision.",
    tags: ["Hematology", "Microbiology", "Lab Testing"],
    match: "99%"
  },
  {
    title: "Radiology Imaging Guide",
    category: "X-Ray Technology",
    description: "High-yield X-Ray positioning guidelines, radiation safety protocols, and radiographic anatomy revision.",
    tags: ["Radiography", "Radiation Safety", "X-Ray Guide"],
    match: "96%"
  },
  {
    title: "OT Technology Module",
    category: "Operating Theatre Care",
    description: "Operating theatre setup, surgical instrument handling, sterilization, infection control, and patient positioning.",
    tags: ["OT Tech", "Sterilization", "Theatre Safety"],
    match: "99%"
  },
  {
    title: "Clinical Revision Vault",
    category: "Revision Tools",
    description: "Digital revision system designed for quick memorization of medical terms, drug names, and anatomical structures.",
    tags: ["Revision", "Quick Review", "Memory Tools"],
    match: "100%"
  },
  {
    title: "Home Healthcare Dispatch",
    category: "Patient Services",
    description: "Seamless online booking system for home nursing support, blood collection, and doctor consultations.",
    tags: ["Home Nurse", "Blood Test", "Telehealth"],
    match: "98%"
  }
];

const Projects = () => {
  const containerRef = useRef(null);
  const folderBackRef = useRef(null);
  const folderFrontRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileCardsRef = useRef([]);
  const mobileCarouselRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.set([folderBackRef.current, folderFrontRef.current], { 
        xPercent: -50, 
        yPercent: -50 
      });
      gsap.set(folderFrontRef.current, { transformOrigin: "bottom center" });
      
      const getGridPos = (index) => {
        let row, col;
        if (index < 3) { row = 0; col = index; }
        else if (index === 3) { row = 1; col = 0; }
        else if (index === 4) { row = 1; col = 2; }
        else { row = 2; col = index - 5; }
        return { row, col };
      };

      cardsRef.current.forEach((card) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          rotation: gsap.utils.random(-6, 6),
          scale: 0.85,
          x: 0,
          y: 0,
        });
      });

      let mm = gsap.matchMedia();

      mm.add({
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)"
      }, (context) => {
        let { isDesktop, isMobile } = context.conditions;

        if (isDesktop) {
          let floatTween;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 50%", 
              end: "bottom 50%",
              toggleActions: "play reverse play reverse",
              onEnter: () => { if (floatTween) floatTween.kill(); },
              onEnterBack: () => { if (floatTween) floatTween.kill(); },
              onLeave: () => { if (floatTween) floatTween.kill(); },
              onLeaveBack: () => { if (floatTween) floatTween.kill(); }
            },
            onComplete: () => {
              floatTween = gsap.to(cardsRef.current, {
                y: "+=12",
                rotation: "+=1",
                duration: 3.5,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
                stagger: { amount: 1.5, from: "random" }
              });
            }
          });

          tl.to(folderFrontRef.current, {
            rotationX: -130,
            duration: 1.2,
            ease: "power3.inOut"
          });

          tl.to(cardsRef.current, {
            y: -140,
            scale: 0.9,
            zIndex: 70,
            duration: 0.6,
            stagger: 0.04,
            ease: "back.out(1.2)"
          }, "-=0.6");

          tl.to(cardsRef.current, {
            x: (i) => {
              const w = Math.max(...cardsRef.current.map(c => c?.offsetWidth || 0)) || 360;
              const gap = 40;
              const { col } = getGridPos(i);
              return (col - 1) * (w + gap);
            },
            y: (i) => {
              const h = Math.max(...cardsRef.current.map(c => c?.offsetHeight || 0)) || 240;
              const gap = 40;
              const { row } = getGridPos(i);
              return (row - 1) * (h + gap);
            },
            rotation: () => gsap.utils.random(-3, 3),
            scale: 1,
            duration: 1.4,
            stagger: { amount: 0.4, from: "center" },
            ease: "expo.out"
          }, "-=0.2");
        }

        if (isMobile) {
          const cardW = window.innerWidth * 0.8;
          const gap = 20;
          
          mobileCardsRef.current.forEach((card, i) => {
            gsap.set(card, {
              x: -(i * (cardW + gap)), 
              y: 0,
              scale: 0.4,
              opacity: 0,
              rotation: gsap.utils.random(-15, 15)
            });
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
            }
          });

          tl.to(folderFrontRef.current, {
            rotationX: -130,
            duration: 0.8,
            ease: "power3.inOut"
          });

          tl.to(mobileCardsRef.current, {
            y: -100,
            opacity: 1,
            scale: 0.85,
            duration: 0.6,
            stagger: 0.05,
            ease: "back.out(1.2)"
          }, "-=0.4");

          tl.to(mobileCardsRef.current, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: (i) => i === 0 ? 1 : 0.92,
            opacity: (i) => i === 0 ? 1 : 0.5,
            duration: 0.8,
            stagger: 0.08,
            ease: "expo.out",
            onComplete: () => {
              if (mobileCarouselRef.current) {
                mobileCarouselRef.current.style.overflowX = 'auto';
                mobileCarouselRef.current.style.pointerEvents = 'auto';
              }
            }
          }, "-=0.2");
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="bg-[#020A07] min-h-[100svh] md:min-h-[170vh] relative font-sans overflow-x-clip text-white w-full flex items-center justify-center py-24 md:py-40 select-none">
      
      {/* Background Watermark */}
      <div className="absolute top-10 left-0 w-full flex items-start justify-center pointer-events-none z-0">
        <h1 className="font-saira-italic text-[14vw] sm:text-[17vw] md:text-[20vw] font-black text-[#00FF66]/[0.03] tracking-tighter leading-none whitespace-nowrap uppercase">
          HEALCORE
        </h1>
      </div>

      {/* Ambient Green Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] bg-[#00FF66]/15 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Main Perspective Container */}
      <div className="mt-12 relative w-full max-w-7xl h-full flex items-center justify-center perspective-[2000px] z-10">
        
        {/* Origin Container */}
        <div className="relative w-0 h-0 transform-style-3d">
          
          {/* Folder Back */}
          <div 
            ref={folderBackRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video bg-[#04160E] rounded-[24px] border border-[#00FF66]/40 shadow-[0_20px_50px_rgba(0,255,102,0.2)] flex items-center justify-center"
            style={{ zIndex: 5 }}
          >
            <div className="absolute -top-6 left-6 w-32 h-8 bg-[#062015] rounded-t-xl border-t border-[#00FF66]/30" />
            <div className="font-saira-italic relative z-10 text-[#00FF66] font-black text-2xl tracking-wider uppercase opacity-70">
              LEARNING VAULT
            </div>
          </div>

          {/* Desktop Project Cards */}
          {projectsData.map((project, i) => (
            <div 
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="hidden md:block absolute w-[80vw] md:w-[33vw] max-w-[380px] aspect-[16/10] will-change-transform"
              style={{ zIndex: 10 + i }}
            >
              <div className="w-full h-full rounded-[24px] overflow-hidden border border-[#00FF66]/20 bg-[#04160E]/95 backdrop-blur-2xl shadow-[0_25px_50px_rgba(0,0,0,0.9)] transition-all duration-500 group hover:scale-[1.04] hover:border-[#00FF66] hover:shadow-[0_35px_80px_rgba(0,255,102,0.35)] hover:-translate-y-2 cursor-pointer relative z-10 p-7 flex flex-col justify-between">
                
                {/* Top Card Header */}
                <div className="flex items-center justify-between">
                  <span className="font-saira-italic text-xs font-bold tracking-wider uppercase text-[#00FF66] bg-[#00FF66]/10 px-2.5 py-1 rounded border border-[#00FF66]/25">
                    HEALCORE
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-saira-italic text-xs text-[#00FF66] font-bold">{project.match} Match</span>
                    <span className="font-saira-italic text-xs border border-white/30 px-1 text-white/80">VERIFIED</span>
                  </div>
                </div>

                {/* Middle Title & Description */}
                <div className="space-y-2 my-auto">
                  <div className="font-saira-italic text-xs uppercase text-[#00FF66]">
                    {project.category}
                  </div>
                  <h3 className="font-saira-italic text-2xl md:text-3xl font-black text-white tracking-tight group-hover:text-[#00FF66] transition-colors duration-300 uppercase">
                    {project.title}
                  </h3>
                  <p className="font-saira-italic text-sm text-white/80 font-light leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="font-saira-italic text-xs text-white/90 bg-white/5 border border-[#00FF66]/20 px-2.5 py-0.5 rounded group-hover:border-[#00FF66]/40 transition-colors uppercase">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-[#00FF66] group-hover:shadow-[0_0_15px_#00FF66] transition-all" />
              </div>
            </div>
          ))}

          {/* Folder Front Flap */}
          <div 
            ref={folderFrontRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video pointer-events-none will-change-transform"
            style={{ zIndex: 60 }}
          >
            <div className="absolute bottom-0 w-full h-[85%] bg-[#062418] rounded-b-[24px] rounded-t-md shadow-[0_-5px_20px_rgba(0,0,0,0.8)] flex flex-col justify-end p-6 border-t border-[#00FF66]/40">
              <div className="w-20 h-1.5 bg-[#00FF66]/40 rounded-full mx-auto mb-2" />
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Swipeable Carousel */}
      <div 
        ref={mobileCarouselRef}
        className="md:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-auto py-12 flex items-center gap-6 px-[12.5vw] pointer-events-none z-[100] snap-x snap-mandatory overflow-x-hidden hide-scrollbar"
      >
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
        {projectsData.map((project, i) => (
          <div 
            key={`mob-${i}`}
            ref={el => mobileCardsRef.current[i] = el}
            className="shrink-0 w-[78vw] aspect-[16/11] snap-center will-change-transform relative z-10"
          >
            <div className="w-full h-full rounded-[24px] overflow-hidden border border-[#00FF66]/20 bg-[#04160E] p-6 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.9)] font-saira-italic">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#00FF66] bg-[#00FF66]/10 px-2 py-0.5 rounded uppercase">
                  HEALCORE
                </span>
                <span className="text-xs text-[#00FF66] font-bold">{project.match} Match</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white uppercase">{project.title}</h3>
                <p className="text-sm text-white/80 line-clamp-2">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                {project.tags.slice(0, 3).map((tag, tIdx) => (
                  <span key={tIdx} className="text-xs text-white/70 bg-white/5 px-2 py-0.5 rounded uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;