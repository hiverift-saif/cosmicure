import React from 'react';
import { Globe, Plane, Building2, ShieldCheck, ArrowRight } from 'lucide-react';
import { useModal } from '../components/ModalContext';

const InternationalPatients = () => {
  const { openModal } = useModal();

  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";

  const services = [
    { icon: <Plane size={18} />, text: "Visa & Travel Support" },
    { icon: <Building2 size={18} />, text: "Luxury Accommodation" },
    { icon: <ShieldCheck size={18} />, text: "Post-Surgery Care" }
  ];

  return (
    <section className="relative w-full bg-white py-12 lg:py-20 overflow-hidden border-t border-gray-50">
      
      {/* Container: Max-width badha di hai aur padding minimum rakhi hai */}
      <div className="max-w-[1750px] mx-auto px-4 md:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          
          {/* 1. LEFT CONTENT: Heading & Specialized Badge */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f9f9] text-[#04ac9a] border border-[#04ac9a]/20 mb-2">
              <Globe size={16} className="animate-spin-slow" />
              <span className="text-[11px] font-black uppercase tracking-widest">Global Medical Tourism</span>
            </div>

            <h3 
              className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] uppercase tracking-tighter"
              style={{ color: darkNavy }}
            >
              Standardised Healthcare, <br />
              <span style={{ color: brandTeal }}>Reimagined & Tailored</span> <br />
              <span className="text-gray-400">For International Patients</span>
            </h3>

            {/* Support Points instead of Learn More */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              {services.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                  <span style={{ color: brandTeal }}>{item.icon}</span>
                  <span className="text-[12px] font-bold text-gray-600 uppercase">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. CENTER CONTENT: Description with Quote Style */}
          <div className="lg:col-span-4 text-center lg:text-left border-l-0 lg:border-l-4 lg:pl-10" style={{ borderLeftColor: `${brandTeal}33` }}>
            <div className="space-y-6">
              <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-bold italic">
                "CosmoCure Healthcare supports international patients seeking treatment in India by offering complete assistance with hospital selection, specialist consultations, and travel arrangements."
              </p>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed font-medium">
                We ensure world-class medical care, personalized services, and compassionate support, making your treatment journey in India safe, affordable, and stress-free.
              </p>
              
              <button 
                onClick={openModal}
                className="flex items-center gap-3 font-black uppercase text-sm tracking-widest transition-all hover:gap-5"
                style={{ color: brandTeal }}
              >
                Plan Your Medical Trip <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* 3. RIGHT IMAGE: Scaled for Wide Screen */}
          <div className="lg:col-span-3 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Decorative Circle */}
              <div 
                className="absolute inset-0 blur-3xl rounded-full -z-10 scale-125"
                style={{ backgroundColor: `${brandTeal}15` }}
              ></div>
              
              <img 
                src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/about-right.png" 
                alt="International Patient Care" 
                className="w-full h-auto max-w-[350px] md:max-w-[450px] object-contain drop-shadow-2xl transition-all duration-700 group-hover:scale-105 group-hover:rotate-2" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InternationalPatients;