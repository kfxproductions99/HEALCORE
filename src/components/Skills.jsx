import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  { 
    title: 'Dispenser Technique', 
    desc: 'Master professional dispensing methods, pharmaceutical preparation standards, and medication administration with precision.', 
    tag: 'EXAM READY',
    benefits: [
      'Safe medicine dispensing and prescription reading',
      'Knowledge of dosage forms and medicine storage',
      'Medication-safety awareness',
      'Hospital and clinic pharmacy-support skills',
      'Medicine stock and inventory handling'
    ],
    careers: [
      'Hospital dispensary assistant',
      'Clinic dispensing technician',
      'Pharmacy or medical-store support staff',
      'Medicine inventory and stock-control assistant',
      'Pharmaceutical distribution and warehouse support'
    ],
    skills: ['Drug Dispensing', 'Pharmaceutical Care', 'Dosage Forms', 'Prescription Reading', 'Medication Safety'] 
  },
  { 
    title: 'BS Nursing', 
    desc: 'Comprehensive nursing skills covering patient assessment, clinical procedures, care planning, and evidence-based healthcare delivery.', 
    tag: 'EASY NOTES',
    benefits: [
      'Patient assessment and clinical care skills',
      'Medication administration and safe patient handling',
      'Wound care and vital-sign monitoring',
      'Hospital, community, and home-healthcare experience',
      'Foundation for advanced nursing specializations'
    ],
    careers: [
      'Registered Nurse',
      'Staff Nurse',
      'Ward, ICU, emergency, theatre, or paediatric nursing roles',
      'Home healthcare and community-health nursing',
      'Nursing education, supervision, and administration roles'
    ],
    skills: ['Patient Care', 'Clinical Assessment', 'Wound Care', 'IV Therapy', 'Health Monitoring'] 
  },
  { 
    title: 'Lab Technology', 
    desc: 'In-depth training in laboratory diagnostics, specimen analysis, quality control, and modern medical testing methodologies.', 
    tag: 'SMART LEARNING',
    benefits: [
      'Specimen collection, handling, and lab-safety skills',
      'Hematology, microbiology, clinical chemistry, and urinalysis knowledge',
      'Quality-control and reporting skills',
      'Practical diagnostic-support experience',
      'Preparation for modern laboratory environments'
    ],
    careers: [
      'Medical Laboratory Technician',
      'Hospital laboratory assistant',
      'Diagnostic-centre technician',
      'Blood-bank or sample-collection support staff',
      'Research-lab or quality-control assistant'
    ],
    skills: ['Hematology', 'Microbiology', 'Clinical Chemistry', 'Urinalysis', 'Blood Banking'] 
  },
  { 
    title: 'X-Ray Technology', 
    desc: 'Hands-on radiographic imaging techniques, radiation safety protocols, image interpretation, and diagnostic imaging procedures.', 
    tag: 'EXAM READY',
    benefits: [
      'Patient positioning for diagnostic imaging',
      'Radiography and image-quality skills',
      'Radiation protection and patient-safety knowledge',
      'Imaging-department workflow experience',
      'Foundation for further diagnostic-imaging learning'
    ],
    careers: [
      'Radiography and Imaging Technician',
      'Hospital radiology-department technician',
      'Diagnostic imaging-centre staff member',
      'Clinic imaging assistant',
      'Portable or mobile imaging support technician'
    ],
    skills: ['Radiography', 'Image Acquisition', 'Radiation Safety', 'CT Scanning', 'MRI Basics'] 
  },
  { 
    title: 'OT Technology', 
    desc: 'In-depth training in operating theatre education, surgical procedures, sterilization, patient preparation, and theatre safety.', 
    tag: 'SMART LEARNING',
    benefits: [
      'Surgical instrument handling',
      'Sterilization and infection control',
      'Operating-theatre setup',
      'Patient preparation and positioning',
      'Theatre safety and clinical teamwork'
    ],
    careers: [
      'Operation Theatre Technician',
      'Surgical-suite assistant',
      'Hospital OT support staff',
      'Sterilization and surgical-instrument support roles',
      'Endoscopy or surgical-services assistant'
    ],
    skills: ['Theatre Setup', 'Sterilization', 'Surgical Tools', 'Patient Positioning', 'Clinical Safety'] 
  },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const bgRefs = useRef([]);
  const textRefs = useRef([]);

  const handleScroll = (e) => {
    if (window.innerWidth >= 769) return;
    const container = e.target;
    const center = container.scrollLeft + container.offsetWidth / 2;
    
    let activeIdx = 0;
    let minDiff = Infinity;
    
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        activeIdx = i;
      }
    });

    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.to(card, { scale: i === activeIdx ? 1 : 0.9, duration: 0.4, ease: "power2.out", overwrite: "auto" });
      }
    });

    bgRefs.current.forEach((bg, i) => {
      if (bg) gsap.to(bg, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: "auto" });
    });
    
    textRefs.current.forEach((txt, i) => {
      if (txt) gsap.to(txt, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: "auto" });
    });
  };

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const updateCards = (p) => {
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const offset = i - p;
            
            const radius = 1800; 
            const angleSpread = 18; 
            
            const angle = offset * angleSpread;
            const rad = angle * Math.PI / 180;
            
            const x = Math.sin(rad) * radius;
            const y = radius - (Math.cos(rad) * radius); 
            const z = -Math.abs(offset) * 50; 
            
            const scale = Math.max(0.4, 1 - Math.abs(offset) * 0.15);
            const rotateZ = angle; 
            
            const opacity = Math.max(0.1, 1 - Math.abs(offset) * 0.3);
            const zIndex = Math.round(100 - Math.abs(offset) * 10);

            gsap.set(card, {
              x: x,
              y: y,
              z: z,
              scale: scale,
              rotationZ: rotateZ,
              rotationY: 0, 
              opacity: opacity,
              zIndex: zIndex,
            });
          });

          bgRefs.current.forEach((bg, i) => {
              if (!bg) return;
              const itemOpacity = Math.max(0, 1 - Math.abs(i - p));
              gsap.set(bg, { opacity: itemOpacity });
              
              if (textRefs.current[i]) {
                  gsap.set(textRefs.current[i], { opacity: itemOpacity });
              }
          });
        };

        updateCards(0);

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400%", 
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress * (skillCategories.length - 1);
            updateCards(p);
          }
        });
      });

      mm.add("(max-width: 768px)", () => {
        cardsRef.current.forEach((card, i) => {
           if (card) {
             gsap.set(card, { clearProps: "x,y,z,rotation,scale,opacity,position" });
             gsap.set(card, { scale: i === 0 ? 1 : 0.9 });
           }
        });
        
        bgRefs.current.forEach((bg, i) => {
           if (bg) gsap.set(bg, { clearProps: "all", opacity: i === 0 ? 1 : 0 });
        });
        
        textRefs.current.forEach((txt, i) => {
           if (txt) gsap.set(txt, { clearProps: "all", opacity: i === 0 ? 1 : 0 });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="courses"
      ref={sectionRef} 
      className="relative w-full h-screen bg-[#020A07] text-white overflow-hidden flex items-center justify-center md:[perspective:1000px] select-none"
    >
      {/* Background Vignettes */}
      {skillCategories.map((_, i) => (
        <div 
          key={i}
          ref={el => bgRefs.current[i] = el}
          className="absolute inset-0 z-0 pointer-events-none opacity-0 bg-gradient-to-tr from-[#020906] via-[#041E12] to-[#020906]"
        />
      ))}

      {/* Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
        {skillCategories.map((_, i) => (
          <h1 
            key={`text-${i}`}
            ref={el => textRefs.current[i] = el}
            className="font-saira-italic absolute text-[22vw] md:text-[18vw] uppercase text-transparent leading-none tracking-tighter mix-blend-overlay"
            style={{ 
               WebkitTextStroke: `2px ${i % 2 === 0 ? 'rgba(0,255,102,0.3)' : 'rgba(255,255,255,0.15)'}`,
               opacity: 0 
            }}
          >
            COURSES
          </h1>
        ))}
      </div>

      {/* Carousel Container */}
      <div 
        className="relative w-full h-full flex md:items-center md:justify-center z-10 md:[transform-style:preserve-3d] overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] items-center px-[10vw] md:px-0 gap-4 md:gap-0 touch-pan-x"
        onScroll={handleScroll}
      >
        {skillCategories.map((category, i) => (
          <div 
            key={i}
            ref={el => cardsRef.current[i] = el}
            className="md:absolute relative shrink-0 snap-center w-[85vw] sm:w-[380px] md:w-[480px] h-[520px] md:h-[620px] rounded-[32px] p-6 md:p-8 bg-[#04160E]/95 backdrop-blur-2xl border border-[#00FF66]/20 flex flex-col justify-between overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.9)] hover:border-[#00FF66]/80 transition-colors duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00FF66]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />
            
            {/* Top Card Tag */}
            <div className="flex items-center justify-between relative z-10">
              <span className="font-saira-italic text-xs font-bold uppercase text-[#00FF66] bg-[#00FF66]/10 px-3 py-1 rounded border border-[#00FF66]/25">
                {category.tag}
              </span>
              <span className="font-saira-italic text-xs text-[#00FF66]">
                HEALCORE COURSE
              </span>
            </div>

            {/* Middle Content Area (Scrollable if needed) */}
            <div className="space-y-3 relative z-10 my-auto overflow-y-auto max-h-[380px] md:max-h-[460px] pr-1 scrollbar-hide">
              <h3 className="font-saira-italic text-2xl md:text-4xl font-black text-white tracking-tight group-hover:text-[#00FF66] transition-colors duration-300 uppercase">
                {category.title}
              </h3>
              <p className="font-saira-italic text-xs md:text-sm text-white/90 leading-relaxed">
                {category.desc}
              </p>

              {/* Benefits Section */}
              {category.benefits && (
                <div className="pt-2 border-t border-[#00FF66]/20 space-y-1">
                  <h4 className="font-saira-italic text-xs text-[#00FF66] uppercase font-bold tracking-wider">
                    Benefits
                  </h4>
                  <ul className="space-y-0.5 text-xs text-white/80 font-saira-italic">
                    {category.benefits.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-1.5 leading-snug">
                        <span className="text-[#00FF66] font-bold shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Career Pathways Section */}
              {category.careers && (
                <div className="pt-2 border-t border-[#00FF66]/20 space-y-1">
                  <h4 className="font-saira-italic text-xs text-[#00FF66] uppercase font-bold tracking-wider">
                    Career Pathways
                  </h4>
                  <ul className="space-y-0.5 text-xs text-white/80 font-saira-italic">
                    {category.careers.map((c, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-1.5 leading-snug">
                        <span className="text-[#00FF66] font-bold shrink-0">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Bottom Skill Badges */}
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10 relative z-10">
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="font-saira-italic text-[11px] text-white/90 bg-white/5 border border-[#00FF66]/20 px-2.5 py-0.5 rounded group-hover:border-[#00FF66]/40 transition-colors uppercase"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-[#00FF66] group-hover:shadow-[0_0_15px_#00FF66] transition-all" />
          </div>
        ))}
      </div>

    </section>
  );
};

export default Skills;