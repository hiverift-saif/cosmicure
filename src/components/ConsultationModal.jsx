import React, { useState } from 'react';
import { X, CheckCircle2, ChevronDown } from 'lucide-react';
import { useModal } from './ModalContext';

const ConsultationModal = () => {
  const { isModalOpen, closeModal } = useModal();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  
  // Treatment Data
  const medicalServices = [
    { title: "Cosmetic", items: ["Cyst removal surgery", "Breast Implant", "Breast reduction", "Hair Transplant", "Abdominoplasty", "Lipoma", "Blepharoplasty", "Gynecomastia", "Facelift", "Liposuction", "Rhinoplasty"] },
    { title: "Oncology", items: ["Breast Cancer", "Oral Cancer", "Cervical Cancer"] },
    { title: "Weight Loss", items: ["Spatz Intragastric Balloon", "Bariatric Surgery"] },
    { title: "Gynaecology", items: ["Normal Delivery", "LAVH", "C Section"] },
    { title: "Orthopedics", items: ["ACL Reconstruction", "Total Knee Replacement", "Total Hip Replacement"] },
    { title: "ENT", items: ["Cochlear Implant", "Tympanoplasty", "FESS", "Septoplasty"] },
    { title: "Fertility", items: ["Male Infertility", "IVF Treatment", "IUI Treatment", "Embryo Transfer", "Female Infertility", "Egg Freezing"] },
    { title: "Neuro & Spine", items: ["Spine Surgery", "Block Injections", "Spine Injections"] },
    { title: "Laparoscopy", items: ["Hernia Surgery", "Lap Chole"] },
    { title: "Urology", items: ["Prostate Surgery", "Kidney Stone Treatment", "Cystoscopy"] },
    { title: "Proctology", items: ["Rectal Prolapse", "Piles", "Anal Fissure", "Anal Fistula", "Pilonidal Sinus"] },
    { title: "Urogynaecology", items: ["Pelvic Floor Surgery", "Incontinence Treatment"] }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone || !selectedCategory || !selectedTreatment) {
      setMessage("Please fill all required fields.");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }
    setIsSubmitting(true);
    setMessage("");
    try {
      const response = await fetch('https://cosmocurehealth.com/api/sendmail.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          phone,
          department: selectedCategory,
          treatment: selectedTreatment,
          concern,
        }),
      });
      if (response.ok) {
        setMessage("Request submitted successfully!");
        // Reset form
        setName("");
        setPhone("");
        setConcern("");
        setSelectedCategory("");
        setSelectedTreatment("");
      } else {
        setMessage("Failed to submit request. Please try again.");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
    }
    setIsSubmitting(false);
  };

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
          
          {/* LEFT SIDE: Information */}
          <div className="hidden md:flex md:w-[35%] p-10 flex-col justify-between" style={{ backgroundColor: "#f8fcfc" }}>
            <div className="space-y-8">
                <h3 className="font-black text-2xl leading-tight uppercase tracking-tighter" style={{ color: darkNavy }}>
                    Healthcare <br /> At Your <span style={{ color: brandTeal }}>Fingertips</span>
                </h3>
                
                <div className="space-y-4">
                  {['Free Consultation', 'Pick-Up & Drop', 'EMI Options', 'Cashless Treatment'].map((item) => (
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

          {/* RIGHT SIDE: Form */}
          <div className="w-full md:w-[65%] p-6 md:p-10 bg-white">
            <form className="space-y-4" onSubmit={handleSubmit}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase tracking-widest ml-1" style={{ color: darkNavy }}>Full Name</label>
                    <input name="fullName" type="text" placeholder="Enter your name" className="form-input-style" value={name} onChange={(e) => setName(e.target.value)} />
                </div>  
                <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase tracking-widest ml-1" style={{ color: darkNavy }}>Phone Number</label>
                    <input name="phone" type="tel" placeholder="Enter mobile number" className="form-input-style" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
                </div>
              </div>

              {/* TREATMENT CATEGORY SELECT */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-widest ml-1" style={{ color: darkNavy }}>Select Department</label>
                <div className="relative">
                    <select name="department"
                        className="form-input-style appearance-none"
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        value={selectedCategory}
                    >
                        <option value="">-- Choose Department --</option>
                        {medicalServices.map((service, idx) => (
                            <option key={idx} value={service.title}>{service.title}</option>
                        ))}
                    </select>
                    <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
                </div>
              </div>

              {/* DYNAMIC TREATMENT SELECT */}
              {selectedCategory && (
                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-[11px] font-black uppercase tracking-widest ml-1" style={{ color: darkNavy }}>Select Treatment</label>
                    <div className="relative">
                        <select name="treatment" className="form-input-style appearance-none" value={selectedTreatment} onChange={(e) => setSelectedTreatment(e.target.value)}>
                            <option value="">-- Select Specific Treatment --</option>
                            {medicalServices.find(s => s.title === selectedCategory)?.items.map((item, idx) => (
                                <option key={idx} value={item}>{item}</option>
                            ))}
                        </select>
                        <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
                    </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-widest ml-1" style={{ color: darkNavy }}>Your Message</label>
                <textarea 
                name="message"
                  placeholder="Tell us about your health concern..." 
                  rows="2" 
                  className="form-input-style resize-none"
                  value={concern}
                  onChange={(e) => setConcern(e.target.value)}
                />
              </div>
              
    <button 
  type="submit" 
  className="w-full py-3 md:py-4 rounded-xl md:rounded-2xl font-black uppercase tracking-tight md:tracking-widest text-base md:text-lg text-white shadow-xl transition-all mt-4 active:scale-95 flex items-center justify-center gap-2"
  style={{ backgroundColor: brandTeal }}
  disabled={isSubmitting}
>
  {isSubmitting ? "Submitting..." : "Submit Request"}
</button>
            {message && <p className="text-center mt-4 text-sm font-bold" style={{ color: message.includes("success") ? brandTeal : "red" }}>{message}</p>}
            </form>
          </div>

        </div>
      </div>

      <style jsx>{`
        .form-input-style {
            width: 100%;
            padding: 1rem;
            border-radius: 1rem;
            outline: none;
            font-weight: 700;
            font-size: 0.875rem;
            border: 2px solid #e5e7eb;
            background-color: #f9fafb;
            color: #1e3a61;
            transition: all 0.3s;
        }
        .form-input-style:focus {
            border-color: #04ac9a;
            background-color: #fff;
        }
        .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #04ac9a;
            border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default ConsultationModal;