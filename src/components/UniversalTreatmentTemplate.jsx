import React, { useState, useEffect } from 'react';
import { CheckCircle2, Calendar } from 'lucide-react';

const UniversalTreatmentTemplate = ({ data }) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 550);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!data) return <div className="text-center py-20 font-bold">Loading Treatment...</div>;

  return (
    <div className="bg-white font-sans overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[550px] md:h-[650px] flex items-center bg-[#1e2939] text-white">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img src={data.heroImg} className="absolute right-0 top-0 w-full md:w-1/2 h-full object-cover opacity-60" alt={data.title} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1e2939] via-[#1e2939]/90 to-transparent"></div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 w-full">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">{data.title}</h1>
            <p className="text-gray-300 text-sm md:text-lg font-medium leading-relaxed">{data.heroSubtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {data.specs?.map((s, i) => (
                <div key={i} className="flex items-center gap-3 text-[11px] md:text-xs font-bold uppercase tracking-widest">
                  <CheckCircle2 className="text-[#65d383]" size={18} /> {s.label}
                </div>
              ))}
            </div>
            <button className="flex items-center gap-3 bg-[#65d383] text-[#1e2939] px-10 py-4 rounded-full font-black uppercase shadow-2xl hover:bg-white transition-all transform hover:-translate-y-1">
              <Calendar size={18} /> Book Appointment
            </button>
          </div>
        </div>
      </section>


    </div>
  );
};

export default UniversalTreatmentTemplate;