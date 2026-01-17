import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const SurgeryBanner = () => {
  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
  const lightBg = "#f8fcfc";

  const benefits = [
    "Easy EMI & Loan Assistance",
    "Post Procedure Assistance",
    "Best Doctors In The City",
    "Free Consultation",
    "Pick-Up & Drop",
    "Go Cashless"
  ];

  return (
    <section className="w-full py-16 md:py-24 overflow-hidden" style={{ backgroundColor: "#ffffff" }}>
      {/* Container: Max-width 1750px for wide look, reducing side gaps */}
      <div className="max-w-[1750px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* 1. LEFT CONTENT: Text, List & Form (Takes 7 columns on XL) */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-10">
            <div className="space-y-4 text-center lg:text-left">
              <h2 
                className="text-4xl md:text-6xl xl:text-7xl font-black uppercase tracking-tighter leading-[1.1]"
                style={{ color: darkNavy }}
              >
                One Right Surgery <br />
                <span style={{ color: brandTeal }}>Can Change Your Life</span>
              </h2>
              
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

            {/* Inline Consultation Form: Compact & Wide */}
            <div className="bg-white p-6 md:p-10 rounded-[40px] shadow-[0_50px_100px_-20px_rgba(30,58,97,0.15)] border border-[#04ac9a]">
              <div className="mb-6">
                 <h4 className="text-xl font-black uppercase tracking-widest mb-1" style={{ color: darkNavy }}>Instant Consultation</h4>
                 <div className="w-12 h-1 rounded-full" style={{ backgroundColor: brandTeal }}></div>
              </div>
              <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-end">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest ml-2" style={{ color: brandTeal }}>Your Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter Name" 
                    className="w-full p-4 rounded-2xl outline-none font-bold text-sm border-2 border-transparent focus:bg-white transition-all" 
                    style={{ backgroundColor: "#f3f4f6", color: darkNavy }}
                    onFocus={(e) => e.target.style.borderColor = brandTeal}
                    onBlur={(e) => e.target.style.borderColor = "transparent"}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest ml-2" style={{ color: brandTeal }}>Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="Mobile No." 
                    className="w-full p-4 rounded-2xl outline-none font-bold text-sm border-2 border-transparent focus:bg-white transition-all" 
                    style={{ backgroundColor: "#f3f4f6", color: darkNavy }}
                    onFocus={(e) => e.target.style.borderColor = brandTeal}
                    onBlur={(e) => e.target.style.borderColor = "transparent"}
                  />
                </div>
                <button 
                  className="w-full py-4 rounded-2xl font-black text-sm text-white uppercase tracking-widest shadow-xl transition-all hover:opacity-90 active:scale-95 flex items-center justify-center gap-2"
                  style={{ backgroundColor: darkNavy }}
                >
                  Submit Request <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>

          {/* 2. RIGHT IMAGE: Surgery Illustration (Takes 5 columns) */}
          <div className="lg:col-span-5 xl:col-span-5 relative group flex justify-center lg:justify-end">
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