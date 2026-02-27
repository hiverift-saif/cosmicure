import React from 'react';
import { CheckCircle2, Star, Users, ShieldCheck, Award } from 'lucide-react';

const SurgeryBanner = () => {
  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
  const lightBg = "#f8fcfc";

  const benefits = [
    "Post Procedure Assistance",
    "Free Consultation",
    "Go Cashless",
    "Easy EMI & Loan Assistance",
    "Best Doctors In The City",
    "Pick-Up & Drop",
  ];

  return (
    <section className="w-full py-16 md:py-24 overflow-hidden" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-[1750px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* 1. LEFT CONTENT */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6 text-center lg:text-left">
              <h2 
                className="text-4xl md:text-6xl xl:text-7xl font-black uppercase tracking-tighter leading-[1.1]"
                style={{ color: darkNavy }}
              >
                One Right Surgery <br />
                <span style={{ color: brandTeal }}>Can Change Your Life</span>
              </h2>
              
              <p className="text-gray-500 font-medium text-lg md:text-xl max-w-2xl mx-auto lg:mx-0">
                At <span className="font-black text-[#1e3a61]">CosmoCure Health</span>, we combine world-class medical expertise with personalized care to ensure your recovery is smooth and successful.
              </p>

              {/* Premium List Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
                {benefits.map((item, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-4 rounded-2xl border-l-4 transition-all duration-300 group cursor-default shadow-sm hover:shadow-md hover:-translate-y-1"
                    style={{ 
                      backgroundColor: lightBg, 
                      borderLeftColor: brandTeal 
                    }}
                  >
                    <span 
                      className="font-black text-[11px] md:text-xs uppercase tracking-tight group-hover:text-teal-700"
                      style={{ color: darkNavy }}
                    >
                      {item}
                    </span>
                    <CheckCircle2 style={{ color: brandTeal }} size={18} />
                  </div>
                ))}
              </div>
            </div>

            {/* --- REPLACED FORM WITH TRUST & STATS CONTENT --- */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-white p-8 md:p-10 rounded-[40px] shadow-[0_40px_80px_-15px_rgba(30,58,97,0.1)] border border-gray-50 relative overflow-hidden">
              {/* Subtle Watermark BG Icon */}
              <ShieldCheck className="absolute -right-4 -bottom-4 text-gray-50 rotate-12" size={150} />

              {/* Stat 1 */}
              <div className="relative z-10 space-y-2 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-[#04ac9a]">
                  <Users size={24} />
                  <span className="text-3xl font-black uppercase tracking-tighter" style={{ color: darkNavy }}>4000+</span>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Happy Patients</p>
                <p className="text-xs text-gray-500 font-medium">Successfully treated with zero compromise on quality.</p>
              </div>

              {/* Stat 2 */}
              <div className="relative z-10 space-y-2 text-center sm:text-left border-y sm:border-y-0 sm:border-x border-gray-100 py-6 sm:py-0 sm:px-6">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-[#04ac9a]">
                  <Star size={24} fill="#04ac9a" />
                  <span className="text-3xl font-black uppercase tracking-tighter" style={{ color: darkNavy }}>4.9/5</span>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Google Rating</p>
                <p className="text-xs text-gray-500 font-medium">Verified reviews reflecting our surgical excellence.</p>
              </div>

              {/* Stat 3 */}
              <div className="relative z-10 space-y-2 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-[#04ac9a]">
                  <Award size={24} />
                  <span className="text-3xl font-black uppercase tracking-tighter" style={{ color: darkNavy }}>100%</span>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Safe Surgery</p>
                <p className="text-xs text-gray-500 font-medium">International safety protocols for every procedure.</p>
              </div>
            </div>
            
            {/* CTA Button under the stats */}
            {/* <div className="flex justify-center lg:justify-start pt-4">
               <a href="tel:+919958178494" className="bg-[#1e3a61] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#04ac9a] transition-all shadow-2xl active:scale-95">
                  Book Your Free Consultation Now
               </a>
            </div> */}
          </div>

          {/* 2. RIGHT IMAGE */}
          <div className="lg:col-span-5 relative group flex justify-center lg:justify-end">
            <div 
              className="absolute -inset-6 rounded-[50px] blur-3xl -z-10 opacity-20"
              style={{ backgroundColor: brandTeal }}
            ></div>
            <div className="rounded-[50px] overflow-hidden shadow-2xl border-[12px] border-white max-w-[500px] xl:max-w-full">
              <img 
                src="https://i.pinimg.com/736x/0f/75/62/0f756233118f3c85f314282675b20d18.jpg" 
                alt="Medical Success" 
                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SurgeryBanner;