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
      icon: <ShieldCheck className="w-5 h-5 lg:w-6 lg:h-6" />,
      text: "Safe & Secured",
      subText: "Verified Clinics",
      onClick: null, // Trust badge only
      isBadge: true
    },
    {
      icon: <Clock className="w-5 h-5 lg:w-6 lg:h-6" />,
      text: "Instant Booking",
      subText: "Zero Waiting Time",
      onClick: openModal,
      isBadge: false
    },
    {
      icon: <Calendar className="w-5 h-5 lg:w-6 lg:h-6" />,
      text: "Book Surgery",
      subText: "Guaranteed Dates",
      onClick: openModal,
      isBadge: false
    },
    {
      icon: <UserRound className="w-5 h-5 lg:w-6 lg:h-6" />,
      text: "Expert Consultation",
      subText: "Video/In-Clinic",
      onClick: openModal,
      isBadge: false
    },
    {
      icon: <MessageSquare className="w-5 h-5 lg:w-6 lg:h-6" />,
      text: "WhatsApp Support",
      subText: "24/7 Availability",
      onClick: () => window.open('https://wa.me/919958178494', '_blank'),
      isBadge: false
    }
  ];

  return (
    <section className="w-full relative z-30 overflow-hidden">
      {/* --- Main Gradient Bar --- */}
      <div 
        className="w-full py-8 md:py-10 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border-t border-white/20"
        style={{ 
          background: `linear-gradient(135deg, ${brandTeal} 0%, #038c7a 100%)` 
        }}
      >
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-64 h-full bg-white/5 skew-x-[45deg] -translate-x-32 pointer-events-none"></div>
        
        <div className="max-w-[1900px] mx-auto px-4 md:px-10">
          {/* Main Items Grid: Responsive columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-y-10 gap-x-6">
            {ctaItems.map((item, idx) => (
              <div 
                key={idx}
                onClick={item.onClick}
                className={`flex items-center gap-4 group transition-all ${item.onClick ? 'cursor-pointer active:scale-95' : 'cursor-default'}`}
              >
                {/* Icon Box - Standardized for all 5 items */}
                <div className="bg-white p-3 md:p-4 rounded-2xl shadow-lg shadow-black/10 group-hover:bg-[#1e3a61] group-hover:text-white transition-all duration-300 flex-shrink-0">
                  <div style={{ color: brandTeal }} className="group-hover:text-white">
                    {item.icon}
                  </div>
                </div>
                
                {/* Text Info */}
                <div className="flex flex-col text-left">
                  <span className="text-white font-black uppercase tracking-tighter text-[13px] md:text-[16px] lg:text-lg leading-tight group-hover:translate-x-1 transition-transform">
                    {item.text}
                  </span>
                  <span className="text-white/70 font-bold text-[9px] md:text-[11px] uppercase mt-1 tracking-wider">
                    {item.subText}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Sub-Bar (Extra Value) --- */}
      <div className="w-full bg-[#1e3a61] py-3 px-4 hidden md:block">
        <div className="max-w-[1700px] mx-auto flex justify-center items-center gap-10">
          <p className="text-white/50 text-[10px] font-black uppercase tracking-[0.3em]">
            Free Transportation Included • 0% EMI Options Available • Pan India Presence • Cashless Facility
          </p>
        </div>
      </div>
    </section>
  );
};

export default ActionCTABar;