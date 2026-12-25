import React from 'react';
import logoImg from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#020906] text-white py-16 px-6 md:px-12 border-t border-[#00FF66]/20 select-none relative z-10 font-saira-italic">
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        
        {/* Top Section: Brand Logo & Company Description */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-white/10">
          <div className="space-y-3 max-w-md">
            <a href="#home" className="inline-block">
              <img 
                src={logoImg} 
                alt="HealCore Logo" 
                className="h-12 w-auto object-contain drop-shadow-[0_0_15px_rgba(0,255,102,0.5)]" 
              />
            </a>
            <p className="text-sm text-white/80 leading-relaxed font-light">
              Quality healthcare services delivered directly to your home — because getting the care you need shouldn’t always mean leaving home.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap gap-6 md:gap-8 text-base uppercase tracking-wider text-white/90">
            <a href="#home" className="hover:text-[#00FF66] transition-colors">Home</a>
            <a href="#services" className="hover:text-[#00FF66] transition-colors">Services</a>
            <a href="#about" className="hover:text-[#00FF66] transition-colors">About</a>
            <a href="#how-it-works" className="hover:text-[#00FF66] transition-colors">How It Works</a>
            <a href="#contact" className="hover:text-[#00FF66] transition-colors">Contact</a>
          </nav>
        </div>

        {/* Middle Section: Home Healthcare Services Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs uppercase tracking-wider text-white/60 pb-8 border-b border-white/10">
          <a href="#services" className="hover:text-[#00FF66] transition-colors">&bull; Doctor Consultation</a>
          <a href="#services" className="hover:text-[#00FF66] transition-colors">&bull; Nurse at Home</a>
          <a href="#services" className="hover:text-[#00FF66] transition-colors">&bull; Blood Sample Collection</a>
          <a href="#services" className="hover:text-[#00FF66] transition-colors">&bull; BP & Sugar Check</a>
          <a href="#services" className="hover:text-[#00FF66] transition-colors">&bull; Wound Care & Dressing</a>
          <a href="#services" className="hover:text-[#00FF66] transition-colors">&bull; Cannula & Drip Assistance</a>
          <a href="#services" className="hover:text-[#00FF66] transition-colors">&bull; Injection Services</a>
          <a href="#services" className="hover:text-[#00FF66] transition-colors">&bull; Elderly Care</a>
        </div>

        {/* Socials & Location */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm text-white/80">
          <div className="flex flex-wrap items-center gap-6">
            <a 
              href="https://wa.me/923128323800" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-[#00FF66] transition-colors uppercase tracking-wider flex items-center gap-1.5"
            >
              WhatsApp (+92 312 8323800) //
            </a>
            <a 
              href="mailto:healcoreofficial@gmail.com"
              className="hover:text-[#00FF66] transition-colors uppercase tracking-wider flex items-center gap-1.5"
            >
              Email (healcoreofficial@gmail.com) //
            </a>
            <a 
              href="https://www.instagram.com/healcoreofficial/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-[#00FF66] transition-colors uppercase tracking-wider flex items-center gap-1.5"
            >
              Instagram (@healcoreofficial) //
            </a>
          </div>

          <div className="text-white/60 tracking-wider uppercase">
            LOCATION: JHELUM, PAKISTAN
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/5 text-sm text-white/50 uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} HealCore Home Healthcare. All Rights Reserved.</p>
          <div className="flex items-center gap-6 text-white/60">
            <a href="#contact" className="hover:text-[#00FF66] transition-colors">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#contact" className="hover:text-[#00FF66] transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;