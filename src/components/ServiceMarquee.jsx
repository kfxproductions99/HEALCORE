const ServiceMarquee = () => {
  const services = [
    'Doctor Consultation',
    'Nurse at Home',
    'Blood Sample Collection',
    'BP & Sugar Check',
    'Wound Dressing',
    'Cannula & Drip Assistance',
    'Injection Services',
    'Elderly Care'
  ];

  return (
    <div className="w-full max-w-full py-4 sm:py-6 bg-[#020D08] border-y border-[#00FF66]/25 overflow-hidden select-none relative z-20">
      <style>{`
        @keyframes marquee-fast {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-fast {
          display: flex;
          width: max-content;
          animation: marquee-fast 22s linear infinite;
        }
      `}</style>
      <div className="flex whitespace-nowrap animate-marquee-fast items-center">
        {[...services, ...services, ...services].map((item, index) => (
          <div key={index} className="flex items-center gap-3 sm:gap-5 mx-3 sm:mx-5 shrink-0">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#00FF66] shadow-[0_0_10px_#00FF66] shrink-0"></span>
            <span className="font-saira-italic text-sm sm:text-lg md:text-xl uppercase tracking-wider text-white hover:text-[#00FF66] transition-colors cursor-default">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceMarquee;
