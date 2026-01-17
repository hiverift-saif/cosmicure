import React, { useState, useEffect } from 'react';
import { CheckCircle2, Clock, ShieldCheck, Truck, Wallet, Activity, AlertTriangle, Calendar } from 'lucide-react';

const UniversalTreatmentTemplate = ({ data }) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 550);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!data) return <div className="text-center py-20">Loading Treatment...</div>;

  return (
    <div className="bg-white font-sans overflow-x-hidden">
      
      {/* --- 1. HERO SECTION (Dynamic Branding) --- */}
      <section className="relative w-full min-h-[550px] md:h-[650px] flex items-center bg-[#1e2939] text-white">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img src={data.heroImg} className="absolute right-0 top-0 w-full md:w-1/2 h-full object-cover opacity-60" alt={data.title} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1e2939] via-[#1e2939]/90 to-transparent"></div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 w-full">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              {data.title}
            </h1>
            <p className="text-gray-300 text-sm md:text-lg font-medium leading-relaxed">
              {data.heroSubtitle}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {data.specs.map((s, i) => (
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

      {/* --- 2. STICKY NAV (Automatic Tabs) --- */}
      <nav className={`${isSticky ? 'fixed top-0 shadow-2xl py-3' : 'relative py-5'} w-full z-[100] bg-[#1e2939] border-b border-[#65d383]/20 transition-all duration-300`}>
        <div className="max-w-[1440px] mx-auto px-6 overflow-x-auto no-scrollbar">
          <ul className="flex justify-start md:justify-center gap-6 md:gap-12 whitespace-nowrap">
            {data.tabs.map((tab) => (
              <li key={tab.id}>
                <a href={`#${tab.id}`} className="text-white text-[11px] md:text-[13px] font-black uppercase tracking-widest hover:text-[#65d383] transition-colors">
                  {tab.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* --- 3. WHAT IS SECTION --- */}
      <section id="what-is" className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-black text-[#1e2939] uppercase tracking-tighter">{data.whatIs.title}</h2>
          <div className="w-20 h-2 bg-[#65d383] rounded-full"></div>
          <p className="text-gray-600 font-medium leading-loose text-lg">{data.whatIs.desc}</p>
        </div>
        <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
          <img src={data.whatIs.image} className="w-full h-full object-cover" alt="Introduction" />
        </div>
      </section>

      {/* --- 4. FINANCIALS (Grid Layout) --- */}
      <section id="financials" className="py-24 bg-[#f4fcf7]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-[#1e2939] uppercase mb-16 tracking-tighter">Financials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.financials.map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-[40px] shadow-xl border-b-8 border-transparent hover:border-[#65d383] transition-all group">
                <h3 className="text-xl font-black text-[#1e2939] uppercase mb-4 tracking-widest">{f.title}</h3>
                <div className="text-2xl md:text-3xl font-black text-[#65d383] mb-6">{f.value}</div>
                <ul className="space-y-3 text-gray-400 font-bold text-[10px] uppercase tracking-widest text-left">
                  {f.perks.map((p, j) => <li key={j} className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#65d383]" /> {p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ... Add other dynamic sections (Procedure, Recovery etc) here ... */}
    </div>
  );
};

export default UniversalTreatmentTemplate;