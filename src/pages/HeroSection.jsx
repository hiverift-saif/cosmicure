import React from 'react';
import { 
  User, ShieldCheck, Wallet, Stethoscope, 
  ArrowRightCircle 
} from 'lucide-react';
import { useModal } from '../components/ModalContext';

const CosmoCureHero = () => {
  const { openModal } = useModal();

  // Primary Theme Colors
  const brandColor = "#04ac9a"; 
  const darkBlue = "#1e3a61";
  const lightBg = "#f8fcfc"; 

  return (
    <section 
      className="relative w-full overflow-hidden min-h-[500px] lg:min-h-[650px] flex items-center border-b border-gray-100"
      style={{ backgroundColor: lightBg }}
    >
      
      {/* Container with wide layout */}
      <div className="max-w-[1800px] mx-auto px-4 md:px-6 py-10 lg:py-0 relative z-10 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          
          {/* 1. LEFT CONTENT */}
          <div className="lg:col-span-4 xl:col-span-5 space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="space-y-2">
              <h1 
                className="text-4xl md:text-6xl xl:text-7xl font-black leading-[1.05] uppercase tracking-tighter"
                style={{ color: darkBlue }}
              >
                Standardised <br />
                <span style={{ color: brandColor }}>Healthcare For All</span>
              </h1>
            </div>

            <ul className="space-y-4 md:space-y-5 inline-block text-left">
              {[
                { icon: <User size={22} />, text: "No More Middle Man" },
                { icon: <ShieldCheck size={22} />, text: "Highly Qualified Medical Practitioners" },
                { icon: <Wallet size={22} />, text: "Cashless Payment & Loan Assistance" },
                { icon: <Stethoscope size={22} />, text: "Right Treatment & Precise Diagnosis" },
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 md:gap-4 font-extrabold">
                  <span 
                    className="bg-white shadow-lg p-2.5 rounded-2xl flex-shrink-0 border border-opacity-30 transition-all hover:scale-110"
                    style={{ borderColor: brandColor, color: brandColor }}
                  >
                    {item.icon}
                  </span>
                  <span className="text-sm md:text-base lg:text-lg leading-tight uppercase tracking-tight text-gray-700">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex justify-center lg:justify-start">
              <button 
                onClick={openModal}
className="flex items-center gap-2 md:gap-4 text-white 
                           px-6 py-3 md:px-10 md:py-4 
                           rounded-full font-black 
                           text-sm md:text-lg lg:text-xl 
                           transition-all hover:opacity-90 hover:-translate-y-2 
                           hover:shadow-[0_20px_40px_rgba(30,58,97,0.3)] 
                           uppercase active:scale-95"                style={{ backgroundColor: darkBlue }}
              >
                Book Your Consultation
                <ArrowRightCircle className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* 2. CENTER DOCTOR IMAGE (Pinterest Image with Height Fix) */}
          <div className="hidden lg:flex lg:col-span-4 justify-center self-end relative h-[500px] lg:h-[600px]">
            {/* Soft Glow */}
            <div 
              className="absolute inset-x-0 bottom-0 blur-[100px] rounded-full -z-10 h-[50%] w-[70%] mx-auto"
              style={{ backgroundColor: brandColor, opacity: 0.1 }}
            ></div>
            <img 
              src="https://i.pinimg.com/736x/a5/52/d2/a552d2085c07fdbe19783360c5eb8c2c.jpg" 
              alt="CosmoCure Specialist" 
              // Height ko control karne ke liye h-full aur object-contain lagaya hai
              className="h-full w-auto object-contain translate-y-4 scale-95 xl:scale-105 origin-bottom mix-blend-multiply opacity-95 transition-transform duration-1000"
            />
          </div>

          {/* 3. RIGHT QUOTE FORM */}
          <div className="lg:col-span-4 xl:col-span-3 w-full flex justify-end">
            <div className="bg-white p-6 md:p-8 rounded-[40px] shadow-[0_40px_80px_-20px_rgba(30,58,97,0.12)] border border-white/50 w-full max-w-[400px]">
              <div className="mb-6 text-center">
                <h4 className="text-xl md:text-2xl font-black uppercase tracking-tighter" style={{ color: darkBlue }}>
                  Request A <span style={{ color: brandColor }}>Quote</span>
                </h4>
                <div className="w-10 h-1.5 mx-auto mt-1 rounded-full" style={{ backgroundColor: brandColor }}></div>
              </div>

              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Name" className="w-full p-3.5 border-2 border-transparent rounded-2xl outline-none font-bold" style={{ backgroundColor: "#f3f4f6", color: darkBlue }} onFocus={(e) => e.target.style.borderColor = brandColor} onBlur={(e) => e.target.style.borderColor = "transparent"} />
                <input type="tel" placeholder="Phone" className="w-full p-3.5 border-2 border-transparent rounded-2xl outline-none font-bold" style={{ backgroundColor: "#f3f4f6", color: darkBlue }} onFocus={(e) => e.target.style.borderColor = brandColor} onBlur={(e) => e.target.style.borderColor = "transparent"} />
                <input type="email" placeholder="Email" className="w-full p-3.5 border-2 border-transparent rounded-2xl outline-none font-bold" style={{ backgroundColor: "#f3f4f6", color: darkBlue }} onFocus={(e) => e.target.style.borderColor = brandColor} onBlur={(e) => e.target.style.borderColor = "transparent"} />
                <textarea placeholder="Concern" rows="2" className="w-full p-3.5 border-2 border-transparent rounded-2xl outline-none font-bold resize-none" style={{ backgroundColor: "#f3f4f6", color: darkBlue }} onFocus={(e) => e.target.style.borderColor = brandColor} onBlur={(e) => e.target.style.borderColor = "transparent"} />
                <button className="w-full py-4 rounded-2xl font-black text-lg text-white uppercase shadow-xl transition-all" style={{ backgroundColor: brandColor }}>
                  Submit
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CosmoCureHero;