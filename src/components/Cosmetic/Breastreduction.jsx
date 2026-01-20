import React, { useRef } from "react";
import {
  Calendar, MessageSquare, ShieldCheck, CreditCard, Clock, Truck, Wallet,
  CheckCircle, Receipt, ArrowRightCircle, ChevronLeft, ChevronRight,
} from "lucide-react";
import { useModal } from '../ModalContext';
import pro from "../../assets/pro.png"; // Make sure path is correct

const BreastReduction = () => {
  const brandColor = "#04ac9a";
  const darkBlue = "#1e3a61";
  const lightBg = "#f8fcfc";

  const scrollRef = useRef(null);
  const { openModal } = useModal();

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const card = current.querySelector(".snap-center");
      if (card) {
        const cardWidth = card.offsetWidth + 40;
        current.scrollBy({
          left: direction === "left" ? -cardWidth : cardWidth,
          behavior: "smooth",
        });
      }
    }
  };

  const heroFeatures = [
    { icon: <MessageSquare size={26} />, text: "Free Expert Consultation" },
    { icon: <Clock size={26} />, text: "Precise Surgical Care" },
    { icon: <ShieldCheck size={26} />, text: "Insurance Approval Support" },
    { icon: <Truck size={26} />, text: "Free Patient Pick-up" },
    { icon: <CreditCard size={26} />, text: "Flexible EMI Options" },
    { icon: <Wallet size={26} />, text: "Full Cashless Journey" },
  ];

  const whyConsider = [
    {
      id: "01",
      title: "Relieve Physical Pain",
      desc: "Excessively large breasts can cause chronic back, neck, and shoulder pain. Breast reduction removes weight to alleviate these physical burdens.",
    },
    {
      id: "02",
      title: "Improve Body Proportions",
      desc: "Reduction mammoplasty helps achieve a breast size that is in proportion with your body frame, creating a more balanced and aesthetic silhouette.",
    },
    {
      id: "03",
      title: "Ease Physical Activity",
      desc: "Large breast volume often restricts movement and makes exercise uncomfortable. This procedure enables a more active and healthy lifestyle.",
    },
    {
      id: "04",
      title: "Enhance Posture",
      desc: "By shifting the center of gravity and removing excess tissue, patients often find it much easier to maintain a natural, upright posture.",
    },
  ];

  return (
    <div className="w-full bg-white font-sans text-[#1e3a61] selection:bg-[#04ac9a] selection:text-white overflow-x-hidden">
      
      {/* --- SECTION 1: HERO --- */}
      <section className="relative w-full max-w-[1880px] mx-auto min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[55%] z-0 pointer-events-none">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-white via-white/40 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-white/20 lg:to-white"></div>
          <img
            src="https://i.pinimg.com/1200x/0a/fe/bf/0afebfb451d376fe52fa4bbb999ee940.jpg" 
            alt="Breast Reduction"
            className="w-full h-full object-cover object-center opacity-60 lg:opacity-100"
          />
        </div>

        <div className="w-full px-6 lg:px-20 relative z-10">
          <div className="max-w-3xl text-left bg-white/70 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none p-6 md:p-12 lg:p-0 rounded-3xl lg:rounded-none">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f9f9] text-[#04ac9a] font-bold text-sm mb-6 border border-[#04ac9a]/20 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#04ac9a] animate-pulse"></span>
              Corrective Aesthetic Care
            </div>

            <h1 className="text-4xl lg:text-7xl font-extrabold mb-6 leading-tight text-[#1e3a61] tracking-tight">
              Breast <span style={{ color: "#04ac9a" }}>Reduction</span>
            </h1>

            <p className="text-gray-700 lg:text-gray-600 text-lg lg:text-xl mb-10 max-w-lg leading-relaxed font-medium">
              Achieve comfort and confidence. Breast reduction surgery removes excess breast fat, glandular tissue, and skin to provide a size proportional to your body.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 lg:gap-y-8 mb-12">
              {heroFeatures.map((item, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div style={{ color: "#04ac9a" }} className="bg-[#f0f9f9] p-2.5 rounded-xl flex-shrink-0 shadow-sm border border-[#04ac9a]/10 group-hover:bg-[#04ac9a] group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <span className="font-bold text-base lg:text-lg text-[#1e3a61]">{item.text}</span>
                </div>
              ))}
            </div>

            <button onClick={openModal} className="flex items-center justify-center gap-4 text-white px-12 py-6 rounded-2xl shadow-[0_20px_50px_rgba(30,58,97,0.3)] transition-all hover:scale-105 active:scale-95 text-xl font-bold w-full sm:w-auto" style={{ backgroundColor: "#1e3a61" }}>
              <Calendar size={24} />
              <span>Book Consultation</span>
            </button>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: INFO --- */}
      <section className="py-20 px-6 lg:px-16 bg-white">
        <div className="max-w-[1480px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-left">
            <h2 className="text-4xl font-bold mb-8">What is Breast Reduction?</h2>
            <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed">
              <p>
                Breast reduction, also known as <strong>reduction mammoplasty</strong>, is a procedure used to remove excess breast fat, glandular tissue, and skin to achieve a breast size more in proportion with your body.
              </p>
              
              <p>
                This procedure is often performed for both functional and aesthetic reasons. It relieves the physical discomfort associated with large breasts while enhancing the patient's physical appearance and self-image.
              </p>
              <p>
                At <span style={{ color: brandColor }} className="font-bold underline decoration-2 underline-offset-4">CosmoCure Health</span>, our surgeons focus on safety, symmetry, and life-changing results.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center">
            <img
              src="https://i.pinimg.com/1200x/82/7c/e6/827ce6da00af6702ddaf46e331fe4509.jpg"
              className="w-full max-w-[600px] rounded-[40px] shadow-2xl border-[12px] border-white"
              alt="Breast Reduction Info"
            />
          </div>
        </div>
      </section>

      {/* --- SECTION 3: FINANCIALS --- */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: lightBg }}>
        <div className="max-w-[1480px] mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-4">Financial Transparency</h2>
          <div className="w-24 h-1.5 mx-auto mb-16 rounded-full" style={{ backgroundColor: brandColor }}></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Cost Estimate", icon: <Receipt size={50} />, items: ["₹ 90,000 - 1,40,000", "Free Initial Assessment", "Complimentary Travel"] },
              { title: "Insurance", icon: <ShieldCheck size={50} />, items: ["Covered Under Medical Necessity", "Direct Hospital Tie-ups", "Seamless Claiming Process"] },
              { title: "Smart EMI", icon: <CreditCard size={50} />, items: ["0% Interest Rate", "Custom Installment Plans", "Minimal Documentation"] },
            ].map((card, i) => (
              <div key={i} className="bg-white p-10 rounded-[40px] shadow-xl transition-all hover:-translate-y-2 border-b-[10px] border-transparent hover:border-[#04ac9a] text-left">
                <div className="mb-6 flex justify-center" style={{ color: brandColor }}>{card.icon}</div>
                <h3 className="text-2xl font-bold mb-8 text-center text-[#1e3a61]">{card.title}</h3>
                <ul className="space-y-5">
                  {card.items.map((text, j) => (
                    <li key={j} className="flex items-center gap-4 text-lg font-bold">
                      <CheckCircle size={22} style={{ color: brandColor }} /> {text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <button className="group flex items-center justify-center gap-4 text-white px-10 py-6 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 text-xl font-bold mx-auto" style={{ backgroundColor: darkBlue }}>
              <span>Secure Your Cashless Treatment Today</span>
              <ArrowRightCircle size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* --- SECTION 4: WHY CONSIDER --- */}
      <section className="py-20 lg:py-32 bg-gray-50 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex flex-col lg:flex-row gap-20">
          <div className="lg:w-2/5 text-left lg:sticky lg:top-32 self-start">
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#f0f9f9] text-[#04ac9a] font-bold text-sm tracking-widest border border-[#04ac9a]/20">CLINICAL BENEFITS</div>
            <h2 className="text-4xl lg:text-6xl font-extrabold mb-8 text-[#1e3a61] leading-[1.1]">
              Why Opt for <br />
              <span style={{ color: brandColor }}>Breast Reduction?</span>
            </h2>
            <p className="text-gray-500 text-lg lg:text-xl font-medium max-w-md leading-relaxed">
              Experience a new level of physical comfort and aesthetic freedom. This procedure transforms more than just your size—it restores your quality of life.
            </p>
          </div>

          <div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyConsider.map((item) => (
              <div key={item.id} className="group bg-white p-10 rounded-[40px] shadow-sm border-2 border-transparent transition-all duration-500 hover:border-[#04ac9a]/30 hover:shadow-2xl hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black mb-8 bg-[#f0f9f9] group-hover:bg-[#04ac9a] group-hover:text-white transition-all duration-500" style={{ color: brandColor }}>{item.id}</div>
                <h3 className="text-xl lg:text-2xl font-bold mb-4 text-[#1e3a61] group-hover:text-[#04ac9a] transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 5: THE PROCEDURE IMAGE --- */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <h2 className="text-4xl font-bold">The Surgical Procedure</h2>
          <div className="w-24 h-1.5 mx-auto mt-4 rounded-full" style={{ backgroundColor: brandColor }}></div>
        </div>
        <div className="w-full bg-gray-50 py-16">
          <img src={pro} alt="Breast Reduction Procedure" className="w-full max-w-screen-2xl mx-auto h-auto px-6 lg:px-20 object-contain" />
        </div>
      </section>

      {/* --- SECTION 6: RISKS AND COMPLICATIONS --- */}
      <section className="py-20 lg:py-28 bg-white overflow-hidden w-full">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-16 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-[#1e3a61]">Potential Risks and Safety</h2>
          <div className="w-24 h-1.5 mx-auto rounded-full mb-16" style={{ backgroundColor: brandColor }}></div>

          <div className="relative group">
            <div className="flex absolute top-1/2 -translate-y-1/2 -left-4 -right-4 justify-between z-20 pointer-events-none">
              <button onClick={() => scroll("left")} className="bg-[#1e3a61] text-white p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 active:scale-95 transition-all"><ChevronLeft size={32} /></button>
              <button onClick={() => scroll("right")} className="bg-[#1e3a61] text-white p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 active:scale-95 transition-all"><ChevronRight size={32} /></button>
            </div>

        <div 
  ref={scrollRef} 
  className="flex overflow-x-auto gap-8 pb-12 no-scrollbar snap-x snap-mandatory scroll-smooth" 
  style={{ scrollbarWidth: "none", scrollPadding: "0 24px" }}
>
  {[
    { 
      title: "Temporary Bruising", 
      src: "https://i.pinimg.com/736x/aa/fa/f2/aafaf26d4a2be970bd816809b6b2f5a2.jpg", 
      desc: "Swelling and bruising are common after breast reduction and usually subside within 3-4 weeks as the tissue heals." 
    },
    { 
      title: "Nipple Sensation", 
      src: "https://i.pinimg.com/736x/12/3b/7c/123b7cc779afd300a959616abd4f39bb.jpg", 
      desc: "Temporary numbness or hypersensitivity in the nipple area may occur, which typically returns to normal over time." 
    },
    { 
      title: "Surgical Scarring", 
      src: "https://i.pinimg.com/736x/aa/fa/f2/aafaf26d4a2be970bd816809b6b2f5a2.jpg", 
      desc: "Incisions are placed strategically to be hidden by bras. Scars fade significantly from red to thin white lines over 6-12 months." 
    },
    { 
      title: "Infection Control", 
      src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Infection.jpg", 
      desc: "While rare, infection risk is minimized through our sterile surgical environment and post-op antibiotic protocols." 
    },
    { 
      title: "Symmetry Adjustment", 
      src: "https://i.pinimg.com/1200x/77/aa/62/77aa625b975de8f22f29be8e9276097f.jpg", // Yahan breast symmetry image change kar sakte hain future mein
      desc: "Our surgeons use precision mapping to ensure both breasts are reduced and repositioned to be as symmetrical as possible." 
    }
  ].map((item, idx) => (
    <div 
      key={idx} 
      className="min-w-[320px] lg:min-w-[450px] snap-center group/card bg-[#f0f9f9] rounded-[40px] overflow-hidden shadow-xl hover:shadow-2xl transition-all border-b-[10px] border-transparent hover:border-[#04ac9a] text-left"
    >
      <div className="h-64 lg:h-80 overflow-hidden">
        <img 
          src={item.src} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-110" 
        />
      </div>
      <div className="p-10">
        <h3 className="text-2xl font-bold mb-4 text-[#1e3a61]">{item.title}</h3>
        <p className="text-gray-600 text-lg leading-relaxed font-medium">
          {item.desc}
        </p>
      </div>
    </div>
  ))}
</div>
          </div>
        </div>
      </section>

      {/* --- SECTION: 7 CANDIDATE --- */}
      <section className="py-20 bg-white px-6 lg:px-20 w-full">
        <div className="max-w-[1600px] mx-auto">
          <p className="text-center text-[#1e3a61] mb-20 font-bold max-w-5xl mx-auto text-xl lg:text-2xl leading-relaxed p-10 rounded-3xl bg-[#f0f9f9] border-2 border-dashed border-[#04ac9a]/40 italic shadow-sm">
            "We prioritize patient safety above all. At CosmoCure, every breast reduction plan is tailored to the individual's anatomy and medical history."
          </p>

          <div className="flex flex-col lg:flex-row items-stretch gap-16">
            <div className="lg:w-1/2 flex">
              <div className="relative group w-full h-full">
                <div className="absolute -inset-2 rounded-[40px] opacity-10 group-hover:opacity-25 transition-opacity" style={{ backgroundColor: "#04ac9a" }}></div>
                <img src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/2.jpg" className="relative w-full h-full object-cover rounded-[30px] shadow-2xl border-4 border-white" alt="Consultation" />
              </div>
            </div>

            <div className="lg:w-1/2 flex flex-col justify-between py-2 text-left">
              <div>
                <h2 className="text-4xl font-bold mb-6">Are You a Good Candidate?</h2>
                <div className="w-20 h-1.5 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
                <div className="space-y-4">
                  {[
                    "Experiencing chronic physical pain in back, neck, or shoulders.",
                    "Restricted from physical activities or sports due to breast weight.",
                    "Facing skin irritation or rashes under the breast crease.",
                    "Bothered by the aesthetic appearance or lack of proportion.",
                    "Non-smokers and in good overall medical health."
                  ].map((text, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border-l-[6px] transition-all hover:translate-x-3" style={{ borderLeftColor: "#04ac9a" }}>
                      <p className="text-gray-700 font-bold text-lg leading-snug">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 p-6 rounded-2xl bg-[#f8fcfc] border-2 border-dashed border-[#04ac9a]/30">
                <p className="text-gray-600 leading-relaxed italic text-lg">Our specialists at CosmoCure will conduct a clinical exam to discuss the most effective technique for your body type.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION: 8 RECOVERY --- */}
      <section className="py-20 lg:py-32 bg-gray-50 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">The Recovery Roadmap</h2>
            <div className="w-20 h-1.5 mx-auto rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              { id: "01", title: "Hospital Stay", desc: "Typically a 1-day stay is required for monitoring. Dressings and a surgical bra will be applied immediately." },
              { id: "02", title: "First 2 Weeks", desc: "Avoid lifting heavy objects and arm elevation. Most patients can return to office work within 10-14 days." },
              { id: "03", title: "Exercise", desc: "Light walking is encouraged early. Strenuous sports and gym activities can resume after 6-8 weeks." },
              { id: "04", title: "Final Results", desc: "Residual swelling fades over 3-6 months, revealing the final, lighter breast shape." }
            ].map((item, idx) => (
              <div key={idx} className="group p-10 rounded-[40px] bg-white border-2 border-gray-100 flex items-center gap-10 hover:bg-[#04ac9a] hover:text-white transition-all duration-300 text-left">
                <div className="flex-shrink-0 w-20 h-20 rounded-full border-4 border-[#04ac9a] text-[#04ac9a] flex items-center justify-center text-3xl font-black group-hover:border-white transition-all">{item.id}</div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 transition-colors">{item.title}</h3>
                  <p className="text-lg opacity-80">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default BreastReduction;