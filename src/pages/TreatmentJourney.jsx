import React from 'react';
import { Headset, ShieldCheck, Plane, Stethoscope, HeartPulse, Activity } from 'lucide-react';

const TreatmentJourney = () => {
  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
  const lightBg = "#f8fcfc";

  const steps = [
    { 
      title: "Talk With Our Experts", 
      icon: <Headset className="w-6 h-6 md:w-8 md:h-8" />, 
      bgColor: darkNavy, 
      borderColor: darkNavy 
    },
    { 
      title: "Insurance Assistance", 
      icon: <ShieldCheck className="w-6 h-6 md:w-8 md:h-8" />, 
      bgColor: brandTeal, 
      borderColor: brandTeal 
    },
    { 
      title: "Travel Assistance", 
      icon: <Plane className="w-6 h-6 md:w-8 md:h-8" />, 
      bgColor: darkNavy, 
      borderColor: darkNavy 
    },
    { 
      title: "Medical Procedure", 
      icon: <Stethoscope className="w-6 h-6 md:w-8 md:h-8" />, 
      bgColor: brandTeal, 
      borderColor: brandTeal 
    },
    { 
      title: "Post Procedure Care", 
      icon: <HeartPulse className="w-6 h-6 md:w-8 md:h-8" />, 
      bgColor: darkNavy, 
      borderColor: darkNavy 
    },
    { 
      title: "Recovery Monitoring", 
      icon: <Activity className="w-6 h-6 md:w-8 md:h-8" />, 
      bgColor: brandTeal, 
      borderColor: brandTeal 
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 overflow-hidden" style={{ backgroundColor: lightBg }}>
      <div className="max-w-[1900px] mx-auto px-4 md:px-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter relative inline-block"
            style={{ color: darkNavy }}
          >
            Your Treatment Journey
            <div 
              className="absolute -bottom-4 left-0 w-full h-1.5 rounded-full"
              style={{ background: `linear-gradient(to right, transparent, ${brandTeal}, transparent)` }}
            ></div>
          </h2>
        </div>

        {/* Journey Container */}
        <div className="flex flex-wrap lg:flex-nowrap justify-center items-center gap-y-12 lg:gap-0">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center w-1/2 md:w-1/3 lg:w-full group">
              
              {/* Outer Decorative Ring */}
              <div 
                className="relative p-2 rounded-full border-2 border-dashed transition-all duration-700 group-hover:rotate-180"
                style={{ borderColor: step.borderColor }}
              >
                
                {/* Main Icon Circle */}
                <div 
                  className="w-24 h-24 md:w-36 md:h-36 rounded-full flex flex-col items-center justify-center text-white shadow-2xl transition-all duration-500 group-hover:rotate-[-180deg] group-hover:scale-110"
                  style={{ backgroundColor: step.bgColor }}
                >
                  <div className="mb-2 group-hover:animate-bounce">{step.icon}</div>
                  <span className="text-[10px] md:text-[13px] font-black uppercase text-center px-3 leading-tight tracking-tighter">
                    {step.title}
                  </span>
                </div>

                {/* Connecting SVG Arrow (Desktop Only) */}
                {index !== steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-16 -translate-y-1/2 w-16 h-8 z-20">
                    <svg width="60" height="24" viewBox="0 0 50 24" fill="none" className="animate-pulse">
                      <path 
                        d="M1 12H48M48 12L37.5 1.5M48 12L37.5 22.5" 
                        stroke={index % 2 === 0 ? brandTeal : darkNavy} 
                        strokeWidth="4" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Step Counter */}
              <div className="mt-6 flex flex-col items-center">
                 <div 
                  className="h-8 w-px mb-2 hidden lg:block"
                  style={{ backgroundColor: step.borderColor }}
                 ></div>
                 <span 
                  className="font-black text-xs md:text-sm uppercase tracking-[0.2em]"
                  style={{ color: step.bgColor }}
                 >
                   Phase 0{index + 1}
                 </span>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TreatmentJourney;