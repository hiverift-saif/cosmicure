import React, { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';

const Testimonials = () => {
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[src="https://static.elfsight.com/platform/platform.js"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <section className="pt-10 relative overflow-hidden">
      {/* Container with extra large width for full-screen feel */}
      <div className="max-w-[1900px] mx-auto px-4 md:px-10 relative z-10">
        
   {/* --- Header Section (Centered & Refined) --- */}
<div className="flex flex-col items-center text-center mb-16 space-y-6">
  
  {/* Badges/Context Info */}
  <div className="flex flex-col items-center gap-3">
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#04ac9a]/10 border border-[#04ac9a]/20 text-[#04ac9a] font-black uppercase text-[10px] tracking-widest shadow-sm">
      <ShieldCheck size={16} /> Verified Google Business Feed
    </div>
    <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-[10px]">
      Udyog Vihar HQ • Real Patient Stories
    </p>
  </div>

  {/* Main Heading */}
  <div className="max-w-4xl">
    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[1.05]" style={{ color: darkNavy }}>
      What Our <span style={{ color: brandTeal }}>Patients Say</span>
    </h2>
  </div>

  {/* Sub-description */}
  <div className="max-w-2xl">
    <p className="text-gray-500 font-medium text-base md:text-lg leading-relaxed">
      Read real, unfiltered experiences from patients across the globe who chose <span className="font-bold" style={{ color: darkNavy }}>CosmoCure Health</span> for their surgical transformation and excellence.
    </p>
    <div className="w-20 h-1.5 mx-auto mt-6 rounded-full" style={{ backgroundColor: brandTeal }}></div>
  </div>
</div>

        {/* --- ELFSIGHT LIVE WIDGET (Full Width Card) --- */}
        <div className="bg-white p-2 md:p-6 rounded-[2.5rem] shadow-2xl shadow-black/5 min-h-[450px] border border-gray-50 w-full">
          <div 
            className="elfsight-app-396449e9-78f3-464d-b065-f8d2a29e1f06" 
            data-elfsight-app-lazy
          ></div>
        </div>
      </div>

      <style jsx global>{`
        /* Making the widget container fill the space */
        .elfsight-app-396449e9-78f3-464d-b065-f8d2a29e1f06 { 
          width: 100% !important; 
        }
        .e-google-reviews { 
          border-radius: 1.5rem !important; 
          overflow: hidden; 
        }
      `}</style>
    </section>
  );
};

export default Testimonials;