import React from 'react';
import { 
  Calendar, 
  UserRound, 
  MessageSquare, 
  ShieldCheck, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { useModal } from '../components/ModalContext';

const ActionCTABar = () => {
  const { openModal } = useModal();

  // Color Theme Constants
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";

  const ctaItems = [
    {
      icon: <Calendar className="w-5 h-5 lg:w-6 lg:h-6" />,
      text: "Book Your Surgery",
      subText: "Guaranteed Dates",
      onClick: openModal
    },
    {
      icon: <UserRound className="w-5 h-5 lg:w-6 lg:h-6" />,
      text: "Expert Consultation",
      subText: "Video/In-Clinic",
      onClick: openModal
    },
    {
      icon: <MessageSquare className="w-5 h-5 lg:w-6 lg:h-6" />,
      text: "WhatsApp Support",
      subText: "24/7 Availability",
      onClick: () => window.open('https://wa.me/919355522776', '_blank')
    }
  ];

  return (
    <section className="w-full relative z-30 overflow-hidden">
      {/* --- Main Gradient Bar --- */}
      <div 
        className="w-full py-6 md:py-8 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border-t border-white/20"
        style={{ 
          background: `linear-gradient(135deg, ${brandTeal} 0%, #038c7a 100%)` 
        }}
      >
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-64 h-full bg-white/5 skew-x-[45deg] -translate-x-32 pointer-events-none"></div>
        
        <div className="max-w-[1700px] mx-auto px-4 md:px-10">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
            
            {/* Left Side: Trust Badges (Extra Content) */}
            <div className="hidden lg:flex items-center gap-8">
              <div className="flex items-center gap-2 text-white/90">
                <ShieldCheck className="w-5 h-5 text-white" />
                <span className="text-[11px] font-black uppercase tracking-widest">Safe & Secured</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-[11px] font-black uppercase tracking-widest">Instant Booking</span>
              </div>
            </div>

            {/* Middle: Action Items */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-10 lg:gap-16">
              {ctaItems.map((item, idx) => (
                <React.Fragment key={idx}>
                  <div 
                    onClick={item.onClick}
                    className="flex items-center gap-4 group cursor-pointer transition-all active:scale-95"
                  >
                    <div className="bg-white p-3 rounded-2xl shadow-lg shadow-black/10 group-hover:bg-[#1e3a61] group-hover:text-white transition-all duration-300">
                      <div style={{ color: idx === 1 ? '#04ac9a' : 'inherit' }} className="group-hover:text-white">
                        {item.icon}
                      </div>
                    </div>
                    
                    <div className="flex flex-col text-left">
                      <span className="text-white font-black uppercase tracking-tighter text-[14px] md:text-lg leading-none group-hover:translate-x-1 transition-transform">
                        {item.text}
                      </span>
                      <span className="text-white/70 font-bold text-[10px] md:text-[12px] uppercase mt-1">
                        {item.subText}
                      </span>
                    </div>
                  </div>
                  
                  {/* Divider */}
                  {idx < ctaItems.length - 1 && (
                    <div className="hidden md:block h-10 w-px bg-white/20"></div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Right Side: Quick Action Button */}
            <div className="flex items-center gap-4">
               <button 
                onClick={openModal}
                className="bg-[#1e3a61] text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-white hover:text-[#04ac9a] transition-all shadow-xl group"
               >
                 Get Quotes
                 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>

          </div>
        </div>
      </div>

      {/* --- Sub-Bar (Extra Value) --- */}
      <div className="w-full bg-[#1e3a61] py-2 px-4 hidden md:block">
        <div className="max-w-[1700px] mx-auto flex justify-center items-center gap-10">
          <p className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em]">
            Free Transportation Included • 0% EMI Options Available • Pan India Presence
          </p>
        </div>
      </div>
    </section>
  );
};

export default ActionCTABar;