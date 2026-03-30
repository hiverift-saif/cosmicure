import React, { useState } from 'react';
import { 
  User, ShieldCheck, Wallet, Stethoscope, 
  ArrowRightCircle, ChevronDown 
} from 'lucide-react';
import { useModal } from '../components/ModalContext';

const CosmoCureHero = () => {
  const { openModal } = useModal();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState("");
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  // Treatment Data for Dropdowns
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

  const brandColor = "#04ac9a"; 
  const darkBlue = "#1e3a61";
  const lightBg = "#f8fcfc"; 

  const inputStyle = {
    backgroundColor: "#f3f4f6",
    color: darkBlue,
    border: "2px solid transparent",
    outline: "none",
    transition: "all 0.3s"
  };

  return (
    <section 
      className="relative w-full overflow-hidden min-h-[500px] lg:min-h-[650px] flex items-center border-b border-gray-100"
      style={{ backgroundColor: lightBg }}
    >
      <div className="max-w-[1800px] mx-auto px-4 md:px-6 py-10 lg:py-0 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          
          {/* 1. LEFT CONTENT */}
          <div className="lg:col-span-4 xl:col-span-5 space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="space-y-2">
              <h1 className="text-2xl md:text-4xl xl:text-5xl font-black leading-[1.05] uppercase tracking-tighter" style={{ color: darkBlue }}>
                Standardised <br />
                <span style={{ color: brandColor }}>Healthcare One Stop Solution For All Type Of Surgery </span>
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
                  <span className="bg-white shadow-lg p-2.5 rounded-2xl flex-shrink-0 border border-opacity-30 transition-all hover:scale-110" style={{ borderColor: brandColor, color: brandColor }}>
                    {item.icon}
                  </span>
                  <span className="text-sm md:text-base lg:text-lg leading-tight uppercase tracking-tight text-gray-700">{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex justify-center lg:justify-start">
              <button onClick={openModal} className="flex items-center gap-2 md:gap-4 text-white px-6 py-3 md:px-10 md:py-4 rounded-full font-black text-sm md:text-lg lg:text-xl transition-all hover:opacity-90 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(30,58,97,0.3)] uppercase active:scale-95" style={{ backgroundColor: darkBlue }}>
                Book Your Consultation
                <ArrowRightCircle className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* 2. CENTER DOCTOR IMAGE */}
          <div className="hidden lg:flex lg:col-span-4 justify-center self-end relative h-[500px] lg:h-[600px]">
            <div className="absolute inset-x-0 bottom-0 blur-[100px] rounded-full -z-10 h-[50%] w-[70%] mx-auto" style={{ backgroundColor: brandColor, opacity: 0.1 }}></div>
            <img 
              src="https://i.pinimg.com/736x/a5/52/d2/a552d2085c07fdbe19783360c5eb8c2c.jpg" 
              alt="CosmoCure Specialist" 
              className="h-full w-auto object-contain translate-y-4 scale-95 xl:scale-105 origin-bottom mix-blend-multiply opacity-95 transition-transform duration-1000"
            />
          </div>

          {/* 3. RIGHT QUOTE FORM (Updated with Dropdowns) */}
          <div className="lg:col-span-4 xl:col-span-3 w-full flex justify-end">
            <div className="bg-white p-6 md:p-8 rounded-[40px] shadow-[0_40px_80px_-20px_rgba(30,58,97,0.12)] border border-white/50 w-full max-w-[400px]">
              <div className="mb-6 text-center">
                <h4 className="text-xl md:text-2xl font-black uppercase tracking-tighter" style={{ color: darkBlue }}>
                  Request A <span style={{ color: brandColor }}>Quote</span>
                </h4>
                <div className="w-10 h-1.5 mx-auto mt-1 rounded-full" style={{ backgroundColor: brandColor }}></div>
              </div>

              <form className="space-y-3" onSubmit={handleSubmit}>
                <input type="text" name="fullName" placeholder="Name" className="w-full p-3.5 rounded-2xl font-bold" style={inputStyle} onFocus={(e) => e.target.style.borderColor = brandColor} onBlur={(e) => e.target.style.borderColor = "transparent"} value={name} onChange={(e) => setName(e.target.value)} />
                <input type="tel" name="phone" placeholder="Phone" className="w-full p-3.5 rounded-2xl font-bold" style={inputStyle} onFocus={(e) => e.target.style.borderColor = brandColor} onBlur={(e) => e.target.style.borderColor = "transparent"} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
                
                {/* Department Dropdown */}
                <div className="relative">
                  <select name="department"
                    className="w-full p-3.5 rounded-2xl font-bold appearance-none cursor-pointer" 
                    style={inputStyle}
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    onFocus={(e) => e.target.style.borderColor = brandColor}
                    onBlur={(e) => e.target.style.borderColor = "transparent"}
                  >
                    <option value="">Select Department</option>
                    {medicalServices.map((service, idx) => (
                      <option key={idx} value={service.title}>{service.title}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" size={18} />
                </div>

                {/* Dynamic Treatment Dropdown */}
                {selectedCategory && (
                  <div className="relative animate-in fade-in slide-in-from-top-1 duration-300">
                    <select name="treatment"
                      className="w-full p-3.5 rounded-2xl font-bold appearance-none cursor-pointer" 
                      style={inputStyle}
                      value={selectedTreatment}
                      onChange={(e) => setSelectedTreatment(e.target.value)}
                      onFocus={(e) => e.target.style.borderColor = brandColor}
                      onBlur={(e) => e.target.style.borderColor = "transparent"}
                    >
                      <option value="">Select Treatment</option>
                      {medicalServices.find(s => s.title === selectedCategory)?.items.map((item, idx) => (
                        <option key={idx} value={item}>{item}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" size={18} />
                  </div>
                )}

                <textarea name="concern" placeholder="Your Concern" rows="2" className="w-full p-3.5 rounded-2xl font-bold resize-none" style={inputStyle} onFocus={(e) => e.target.style.borderColor = brandColor} onBlur={(e) => e.target.style.borderColor = "transparent"} value={concern} onChange={(e) => setConcern(e.target.value)} />
                
                <button className="w-full py-4 rounded-2xl font-black text-lg text-white uppercase shadow-xl transition-all active:scale-95 hover:opacity-90" style={{ backgroundColor: brandColor }} disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
                {message && <p className="text-center mt-4 text-sm font-bold" style={{ color: message.includes("success") ? brandColor : "red" }}>{message}</p>}
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CosmoCureHero;