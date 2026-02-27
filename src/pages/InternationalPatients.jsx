import React from 'react';
import { Globe, Plane, Building2, ShieldCheck, ArrowRight } from 'lucide-react';
import { useModal } from '../components/ModalContext';
import heart from '../assets/heart.png';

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
      <div className="max-w-[1850px] mx-auto px-4 md:px-10 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          
          {/* 1. LEFT CONTENT: Heading & Specialized Badge */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f9f9] text-[#04ac9a] border border-[#04ac9a]/20 mb-2">
              <Globe size={16} className="animate-spin-slow" />
              <span className="text-[11px] font-black uppercase tracking-widest">Global Medical Tourism</span>
            </div>

       <h3 
  className="text-3xl md:text-5xl lg:text-6xl text-left font-black leading-[1.1] uppercase tracking-tighter"
  style={{ color: darkNavy }}
>
  World-Class Surgery, <br />
  <span style={{ color: brandTeal }}>Simplified & Transparent</span> <br />
  <span className="text-gray-400">Global Care, Local Expertise</span>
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
        {/* 2. CENTER CONTENT: Description with Premium Concierge Tone */}
<div className="lg:col-span-4 text-center lg:text-left border-l-0 lg:border-l-4 lg:pl-10" style={{ borderLeftColor: `${brandTeal}33` }}>
  <div className="space-y-6">
    <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-black italic uppercase tracking-tight text-left">
      "Your Gateway to Elite Medical Care in India. We don’t just facilitate treatment; we manage your entire recovery journey with global excellence."
    </p>
    
    <div className="space-y-4 text-gray-500 text-base md:text-lg leading-relaxed font-medium text-left">
      <p>
        At <span className="font-black" style={{ color: darkNavy }}>CosmoCure</span>, we specialize in providing international patients with <b>end-to-end medical concierge services</b>—from priority surgical appointments and Visa invitation assistance to luxury recovery stays.
      </p>
      <p>
        Experience a seamless blend of cutting-edge technology, veteran specialists, and personalized hospitality that makes India your preferred destination for affordable healing.
      </p>
    </div>
    
    {/* <button 
      onClick={openModal}
      className="flex items-center gap-3 font-black uppercase text-sm tracking-widest transition-all hover:gap-5 group"
      style={{ color: brandTeal }}
    >
      Request International Concierge <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
    </button> */}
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
                src={heart}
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