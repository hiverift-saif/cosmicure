import React from 'react';
import { X, User, CheckCircle2 } from 'lucide-react';
import { useModal } from './ModalContext'; 

const ConsultationModal = () => {
  const { isModalOpen, closeModal } = useModal();

  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-all duration-300">
      <div className="absolute inset-0" onClick={closeModal} />
      
      <div className="relative bg-white w-full max-w-4xl rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in duration-300 max-h-[95vh] overflow-y-auto custom-scrollbar">
        
        {/* Header Section */}
        <div className="px-6 py-4 md:px-8 md:py-5 flex justify-between items-center sticky top-0 z-20 border-b border-gray-100 bg-white">
          <div className="flex flex-col">
             <h2 className="text-lg md:text-2xl font-black uppercase tracking-tighter" style={{ color: darkNavy }}>
                Book Your <span style={{ color: brandTeal }}>Consultation</span>
             </h2>
             <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Get Expert Medical Advice Today</span>
          </div>
          <button onClick={closeModal} className="p-2 rounded-xl bg-gray-100 hover:bg-red-50 hover:text-red-500 transition-all">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row">
          
          {/* LEFT SIDE: Information (Mobile par hidden hai) */}
          <div className="hidden md:flex md:w-[40%] p-10 flex-col justify-between" style={{ backgroundColor: "#f8fcfc" }}>
            <div className="space-y-8">
                <h3 className="font-black text-2xl leading-tight uppercase tracking-tighter" style={{ color: darkNavy }}>
                    Healthcare <br /> At Your <span style={{ color: brandTeal }}>Fingertips</span>
                </h3>
                
                <div className="space-y-4">
                  {['Free Consultation', 'Pick-Up & Drop', 'EMI Options'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 size={18} style={{ color: brandTeal }} />
                      <span className="text-sm font-black text-gray-700 uppercase">{item}</span>
                    </div>
                  ))}
                </div>
            </div>

            <a href="tel:+919958178494" className="w-full py-4 flex flex-col items-center justify-center rounded-2xl text-white transition-all hover:brightness-110" style={{ backgroundColor: brandTeal }}>
              <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Emergency Call</span>
              <span className="font-black text-lg">+91 9958178494</span>
            </a>
          </div>

          {/* RIGHT SIDE: Form (Mobile par sirf ye dikhega) */}
          <div className="w-full md:w-[60%] p-6 md:p-12 bg-white">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              
              {/* Input Fields with Border */}
              {[
                { label: "Full Name", type: "text", placeholder: "Enter your name" },
                { label: "Phone Number", type: "tel", placeholder: "Enter mobile number" },
                { label: "Email Address", type: "email", placeholder: "Enter email (optional)" },
              ].map((field, idx) => (
                <div key={idx} className="space-y-1.5">
                  <label className="text-[11px] font-black uppercase tracking-widest ml-1" style={{ color: darkNavy }}>{field.label}</label>
                  <input 
                    type={field.type} 
                    placeholder={field.placeholder}
                    className="w-full p-4 rounded-xl md:rounded-2xl outline-none font-bold text-sm border-2 transition-all focus:bg-white" 
                    style={{ 
                      backgroundColor: "#f9fafb", 
                      color: darkNavy,
                      borderColor: "#e5e7eb" // Default Light Border
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = brandTeal; // Teal Border on Focus
                      e.target.style.backgroundColor = "#fff";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#e5e7eb";
                      e.target.style.backgroundColor = "#f9fafb";
                    }}
                  />
                </div>
              ))}

              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-widest ml-1" style={{ color: darkNavy }}>Your Concern</label>
                <textarea 
                  placeholder="Tell us about your health concern..." 
                  rows="3" 
                  className="w-full p-4 rounded-xl md:rounded-2xl outline-none font-bold text-sm border-2 transition-all focus:bg-white resize-none" 
                  style={{ backgroundColor: "#f9fafb", color: darkNavy, borderColor: "#e5e7eb" }}
                  onFocus={(e) => { e.target.style.borderColor = brandTeal; e.target.style.backgroundColor = "#fff"; }}
                  onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; e.target.style.backgroundColor = "#f9fafb"; }}
                />
              </div>
              
              <button 
                type="submit" 
                className="w-full py-4 md:py-5 rounded-2xl font-black uppercase tracking-widest text-lg text-white shadow-xl transition-all mt-4 active:scale-95"
                style={{ backgroundColor: brandTeal }}
              >
                Submit Now
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConsultationModal;