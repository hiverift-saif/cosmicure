import React, { useRef } from 'react';
import { 
  Calendar, MessageSquare, ShieldCheck, CreditCard, Clock, Truck, Wallet, 
  CheckCircle, Receipt, ArrowRightCircle, Calculator, ChevronLeft, ChevronRight 
} from 'lucide-react';

const CosmoCureFullPage = () => {
  const brandColor = "#04ac9a"; 
  const darkBlue = "#1e3a61";
  const lightBg = "#f8fcfc"; 

  const scrollRef = useRef(null);

  // --- FUNCTION: EK CLICK PAR EXACTLY EK CARD SLIDE HOGA ---
  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const card = current.querySelector('.snap-center');
      if (card) {
        // Card width + Gap (40px) calculate karke scroll
        const cardWidth = card.offsetWidth + 40; 
        current.scrollBy({ 
          left: direction === 'left' ? -cardWidth : cardWidth, 
          behavior: 'smooth' 
        });
      }
    }
  };

  const heroFeatures = [
    { icon: <MessageSquare size={26} />, text: "Free Consultation" },
    { icon: <Clock size={26} />, text: "120 Minute Procedure" },
    { icon: <ShieldCheck size={26} />, text: "Complete Insurance Assistance" },
    { icon: <Truck size={26} />, text: "Free Pick Up & Drop" },
    { icon: <CreditCard size={26} />, text: "No Cost EMI" },
    { icon: <Wallet size={26} />, text: "Cashless Treatment Journey" },
  ];

  const whyConsider = [
    { id: "01", title: "To enhance breast size", desc: "Breast augmentation can help increase the size of naturally small breasts or those that have lost volume due to weight loss or pregnancy." },
    { id: "02", title: "Restore breast shape", desc: "Pregnancy, breastfeeding, and weight fluctuations can cause breasts to lose firmness and volume. Augmentation can restore youthful contours." },
    { id: "03", title: "Correct asymmetry", desc: "Many women have uneven breasts, and augmentation allows for better symmetry." },
    { id: "04", title: "Boost confidence", desc: "For some women, enhancing their breast size and shape can significantly improve body image and self-esteem." },
  ];

  return (
    <div className="w-full bg-white font-sans text-[#1e3a61] selection:bg-[#04ac9a] selection:text-white overflow-x-hidden">
      
      {/* --- SECTION 1: HERO --- */}
      <section className="relative w-full min-h-[650px] flex items-center overflow-hidden bg-white">
        <div className="absolute right-0 top-0 w-full lg:w-[55%] h-full z-0 pointer-events-none"
             style={{ maskImage: 'linear-gradient(to left, black 70%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to left, black 70%, transparent 100%)' }}>
          <img src="https://i.pinimg.com/1200x/c5/10/83/c510835dde33d869853b5d8b0d666c3b.jpg" alt="Hero" className="w-full h-full object-cover object-right" />
        </div>
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-16 relative z-10">
          <div className="max-w-2xl text-left">
            <h1 className="text-3xl lg:text-6xl font-extrabold mb-6 leading-tight">Breast Augmentation</h1>
            <p className="text-gray-600 text-lg lg:text-xl mb-10 max-w-lg leading-relaxed">
              Breast Augmentation, also known as breast implant surgery, is a popular cosmetic procedure that enhances the size, shape, and fullness of a woman's breasts.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 mb-12">
              {heroFeatures.map((item, index) => (
                <div key={index} className="flex items-center gap-5">
                  <div style={{ color: brandColor }} className="bg-[#f0f9f9] p-2 rounded-lg">{item.icon}</div>
                  <span className="font-bold text-lg">{item.text}</span>
                </div>
              ))}
            </div>
           {/* --- UPDATED RESPONSIVE BUTTON --- */}
<button 
  className="flex items-center justify-center gap-3 lg:gap-4 text-white 
             px-3 py-2 md:px-8 md:py-4 lg:px-10 lg:py-5 
             rounded-full shadow-2xl transition-all 
             hover:scale-105 active:scale-95 
             text-base md:text-lg font-bold w-full sm:w-auto mb-5" 
  style={{ backgroundColor: darkBlue }}
>
  <Calendar size={20} className="lg:w-6 lg:h-6" /> 
  <span>Book Appointment</span>
</button>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: INFO --- */}
      <section className="py-2 md:py-5 px-6 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-left">
            <h2 className="text-4xl font-bold mb-8">What is Breast Augmentation?</h2>
            <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed">
              <p>Breast augmentation is a procedure designed to improve the shape and size of the breasts by using implants.</p>
              <p><strong className="text-[#1e3a61]">Silicone Implants:</strong> Widely preferred due to their realistic texture and appearance.</p>
              <p><strong className="text-[#1e3a61]">Saline Implants:</strong> Requires a smaller incision compared to silicone implants.</p>
              <p>Patients can choose the type of implant that best meets their goals with <span style={{ color: brandColor }} className="font-bold underline decoration-2 underline-offset-4">CosmoCure</span> expert surgeons.</p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center">
            <img src="https://i.pinimg.com/1200x/c5/10/83/c510835dde33d869853b5d8b0d666c3b.jpg" className="w-full max-w-[600px] rounded-2xl shadow-2xl border-[12px] border-white" alt="Procedure" />
          </div>
        </div>
      </section>

      {/* --- SECTION 3: FINANCIALS --- */}
      <section className="py-5 md:py-10 px-6 lg:px-16" style={{ backgroundColor: lightBg }}>
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Financials</h2>
          <div className="w-24 h-1.5 mx-auto  rounded-full" style={{ backgroundColor: brandColor }}></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16 text-left">
            {[
              { title: "Cost Estimate", icon: <Receipt size={50} />, items: ["1,30,000 - 1,50,000", "Consultation Free", "Transportation Free"] },
              { title: "Insurance", icon: <ShieldCheck size={50} />, items: ["All Insurances Accepted", "Hassle-free Approval", "Complete Paperwork Assistance"] },
              { title: "EMI", icon: <CreditCard size={50} />, items: ["Zero Cost EMI", "Pay in Installments", "Easy Approval"] }
            ].map((card, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-xl transition-all hover:-translate-y-2 border-b-8 border-transparent hover:border-[#04ac9a]">
                <div className="mb-6 flex justify-center text-center" style={{ color: brandColor }}>{card.icon}</div>
                <h3 className="text-2xl font-bold mb-8 text-center">{card.title}</h3>
                <ul className="space-y-5">
                  {card.items.map((text, j) => (
                    <li key={j} className="flex items-center gap-4 text-lg font-semibold tracking-tight">
                      <CheckCircle size={22} style={{ color: brandColor }} /> {text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
       {/* --- UPDATED CASHLESS JOURNEY BUTTON --- */}
<div className="flex justify-center mt-12 px-4">
  <button 
    className="group flex items-center justify-center gap-3 lg:gap-4 text-white 
               px-1 py-1 md:px-10 md:py-5 
               rounded-full shadow-2xl transition-all duration-300 
               hover:scale-105 active:scale-95 hover:shadow-brand-teal/20
               text-base md:text-xl font-bold w-full sm:w-auto" 
    style={{ backgroundColor: darkBlue }}
  >
    <span className="tracking-tight lg:tracking-normal">
      Now Cashless Treatment Journey Possible
    </span>
    <ArrowRightCircle 
      size={24} 
      className="transition-transform duration-300 group-hover:translate-x-1 lg:w-7 lg:h-7" 
    />
  </button>
</div>
        </div>
      </section>
{/* --- SECTION 4: WHY CONSIDER (Fixed & Mobile Optimized) --- */}
<section className="py-12 lg:py-24 bg-gray-50 px-4 lg:px-16 w-full">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Consider?</h2>
    <div className="w-24 h-1.5 mx-auto mb-10 lg:mb-16 rounded-full" style={{ backgroundColor: brandColor }}></div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
      {/* YAHAN 'data.whyConsider' ki jagah sirf 'whyConsider' use karein */}
      {whyConsider.map((item) => (
        <div key={item.id} className="group bg-white p-6 lg:p-10 rounded-2xl shadow-lg border-2 border-transparent transition-all duration-300 hover:border-[#04ac9a] hover:shadow-2xl w-full">
          
          {/* Mobile par vertical stack aur desktop par horizontal flex */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 lg:gap-8">
            
            {/* ID Circle - Mobile par center rahega */}
            <div className="flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center text-3xl lg:text-4xl font-black transition-all duration-300 group-hover:bg-[#04ac9a] group-hover:text-white group-hover:rotate-6 shadow-sm" 
                 style={{ border: `4px solid ${brandColor}`, color: brandColor }}>
              {item.id}
            </div>

            {/* Content - Mobile par poori width lega */}
            <div className="text-center md:text-left w-full">
              <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4">{item.title}</h3>
              <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
                {item.desc}
              </p>
            </div>

          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* --- SECTION 5: THE PROCEDURE --- */}
      <section className="md:py-5 py-2 bg-white text-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <h2 className="text-4xl font-bold mb-4">The Procedure</h2>
          <div className="w-24 h-1.5 mx-auto mb-1 rounded-full" style={{ backgroundColor: brandColor }}></div>
        </div>
        <div className="w-full bg-gray-50 flex justify-center py-16">
          <img src="https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Breast-Augmentation-Procedure.png" 
               alt="Procedure" className="w-full max-w-screen-2xl mx-auto h-auto px-4 lg:px-20 object-contain" />
        </div>
      </section>



{/* --- SECTION 6: RISKS AND COMPLICATIONS (Mobile Buttons + Zoom + No Jerk) --- */}
<section className="py-12 lg:py-24 bg-white overflow-hidden w-full">
  <div className="max-w-[1600px] mx-auto px-4 lg:px-16">
    <div className="text-center mb-10 lg:mb-16">
      <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Risks and Complications</h2>
      <div className="w-24 h-1.5 mx-auto rounded-full" style={{ backgroundColor: brandColor }}></div>
    </div>

    <div className="relative group">
      {/* Navigation Buttons - Ab Mobile par bhi dikhenge */}
      <div className="flex absolute top-1/2 -translate-y-1/2 -left-2 -right-2 lg:-left-6 lg:-right-6 justify-between z-20 pointer-events-none">
        <button 
          onClick={() => scroll('left')} 
          className="bg-[#1e3a61] text-white p-3 lg:p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 active:scale-95 transition-all opacity-80 lg:opacity-100"
        >
          <ChevronLeft size={24} className="lg:hidden" />
          <ChevronLeft size={32} className="hidden lg:block" />
        </button>
        <button 
          onClick={() => scroll('right')} 
          className="bg-[#1e3a61] text-white p-3 lg:p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 active:scale-95 transition-all opacity-80 lg:opacity-100"
        >
          <ChevronRight size={24} className="lg:hidden" />
          <ChevronRight size={32} className="hidden lg:block" />
        </button>
      </div>

      {/* Scrollable Container with Snap-Padding to remove Jerk */}
      <div 
        ref={scrollRef} 
        className="flex overflow-x-auto gap-6 lg:gap-10 pb-8 no-scrollbar snap-x snap-mandatory scroll-smooth"
        style={{ 
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none',
          scrollPadding: '0 24px' // Jerk fix karne ke liye
        }}
      >
        {[
          { title: "Scarring", src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Scaring.jpg", desc: "While surgeons aim to minimise visible scars, some scarring is inevitable." },
          { title: "Implant Rupture", src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Implant-Rupture.jpg", desc: "Both saline and silicone implants can rupture over time." },
          { title: "Capsular Contracture", src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/capsular-contracture.jpg", desc: "Occurs when scar tissue forms tightly around the implant." },
          { title: "Infection", src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Infection.jpg", desc: "Infection is rare but can occur post-surgery." },
          { title: "Changes in Sensation", src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Change-In-Nipple-Sensation.jpg", desc: "Temporary or permanent changes in nipple sensitivity." }
        ].map((item, idx) => (
          <div 
            key={idx} 
            className="min-w-[280px] lg:min-w-[400px] snap-center group/card bg-[#f0f9f9] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border-b-[10px] border-transparent hover:border-[#04ac9a]"
          >
            {/* Image with smooth Zoom Property */}
            <div className="h-48 lg:h-72 overflow-hidden">
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover/card:scale-125" 
              />
            </div>
            
            {/* Content optimized for all screens */}
            <div className="p-6 lg:p-10 text-left">
              <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-5">{item.title}</h3>
              <p className="text-gray-600 text-sm lg:text-lg leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

{/* --- SECTION: 7 WHO IS A GOOD CANDIDATE? --- */}
<section className="py-5 md:py-8 bg-white px-6 lg:px-20 w-full">
  <div className="max-w-[1600px] mx-auto">
    {/* Intro Note */}
    <p className="text-center text-gray-500 mb-12 italic max-w-4xl mx-auto text-lg">
      At <span style={{ color: "#04ac9a", fontWeight: 'bold' }}>CosmoCure</span>, we take every precaution to minimise these risks by employing the latest surgical techniques and providing personalised care for each patient.
    </p>

    <div className="flex flex-col lg:flex-row items-center gap-16">
      {/* Left Side: Image with Brand Accent */}
      <div className="lg:w-1/2 w-full flex justify-center">
        <div className="relative group">
          <div 
            className="absolute -inset-4 rounded-[40px] opacity-10 group-hover:opacity-25 transition-opacity duration-500" 
            style={{ backgroundColor: "#04ac9a" }}
          ></div>
          <img 
            src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/2.jpg" 
            className="relative w-full max-w-[600px] rounded-[30px] shadow-2xl z-10 border-4 border-white" 
            alt="Candidate Consultation" 
          />
        </div>
      </div>

      {/* Right Side: Candidate Requirements */}
      <div className="lg:w-1/2 w-full">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
          Who is a Good Candidate for Breast Augmentation?
        </h2>
        <div className="w-20 h-1.5 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>

        <div className="space-y-4">
          {[
            "Physically healthy and have realistic expectations about the outcomes.",
            "Bothered by the feeling that their breasts are too small or have lost shape due to ageing, pregnancy, or weight loss.",
            "Have asymmetrical breasts or misshapen breasts due to congenital issues.",
            "Interested in improving their body proportions for a more balanced figure."
          ].map((text, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 rounded-xl shadow-sm border-l-[6px] transition-all duration-300 hover:translate-x-3 hover:shadow-md" 
              style={{ borderLeftColor: "#04ac9a" }}
            >
              <p className="text-gray-700 font-semibold text-lg leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Closing Consultation Note */}
        <div className="mt-10 p-8 rounded-2xl bg-[#f8fcfc] border-2 border-dashed border-[#04ac9a]/30">
          <p className="text-gray-600 leading-relaxed italic text-lg text-left">
            During the consultation at <span style={{ color: "#04ac9a", fontWeight: 'bold' }}>CosmoCure</span>, our specialists evaluate each patient's goals, health history, and body type to determine whether breast augmentation is the right choice.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>


{/* --- SECTION: RECOVERY AFTER BREAST AUGMENTATION (Mobile Centered) --- */}
<section className="py-12 lg:py-24 bg-white px-4 lg:px-20 w-full">
  <div className="max-w-7xl mx-auto">
    {/* Section Header */}
    <div className="text-center mb-12 lg:mb-16">
      <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Recovery After Breast Augmentation</h2>
      <div className="w-20 h-1.5 mx-auto rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      {[
        { 
          id: "01", 
          title: "First Few Days", 
          desc: "You may experience some swelling, bruising, and discomfort. Pain medication will be prescribed to manage discomfort, and a support bra should be worn to minimise swelling and support healing." 
        },
        { 
          id: "02", 
          title: "First Week", 
          desc: "Light activities can be resumed within a week, strenuous activities, particularly heavy lifting, should be avoided for at least 4-5 weeks." 
        },
        { 
          id: "03", 
          title: "Follow-up", 
          desc: "Regular follow-up appointments are necessary to ensure the implants are settling well, and that the recovery is progressing as expected." 
        },
        { 
          id: "04", 
          title: "Full Recovery", 
          desc: "Most patients can return to work in a week or two, depending on their recovery; final results are usually visible within 6 weeks." 
        }
      ].map((item, idx) => (
        <div 
          key={idx} 
          className="group relative p-8 rounded-3xl border-2 border-gray-100 bg-white text-[#1e3a61] transition-all duration-300 cursor-pointer 
                     flex flex-col md:flex-row items-center gap-6 lg:gap-8 
                     hover:bg-[#04ac9a] hover:text-white hover:border-[#04ac9a] hover:-translate-y-1 hover:shadow-xl"
        >
          {/* Number Circle - Centered on mobile */}
          <div 
            className="flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-full border-4 border-[#04ac9a] text-[#04ac9a] 
                       flex items-center justify-center text-2xl lg:text-3xl font-black transition-all duration-300 
                       group-hover:border-white group-hover:text-white shadow-sm"
          >
            {item.id}
          </div>

          {/* Text Content - Centered on mobile */}
          <div className="text-center md:text-left">
            <h3 className="text-xl lg:text-2xl font-bold mb-3 transition-colors duration-300">
              {item.title}
            </h3>
            <p className="text-[15px] lg:text-base leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-white/90">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* --- SECTION: 9 LONG TERM CARE AND MAINTENANCE --- */}
<section className="py-5 md:py-8 bg-[#f8fcfc] px-6 lg:px-20 w-full">
  <div className="max-w-[1600px] mx-auto">
    <div className="flex flex-col lg:flex-row items-center gap-16">
      
      {/* Left Side: Image with shadow and soft rounded corners */}
      <div className="lg:w-1/2 w-full flex justify-center order-2 lg:order-1">
        <div className="relative group">
          <div 
            className="absolute -inset-4 rounded-[30px] opacity-10 group-hover:opacity-20 transition-opacity duration-500" 
            style={{ backgroundColor: "#04ac9a" }}
          ></div>
          <img 
            src="https://i.pinimg.com/1200x/3e/7a/a8/3e7aa87d8ece7bcbbffecd1454854dd6.jpg" 
            className="relative w-full max-w-[650px] rounded-2xl shadow-xl z-10 border-4 border-white" 
            alt="Long Term Care" 
          />
        </div>
      </div>

      {/* Right Side: Text Content */}
      <div className="lg:w-1/2 w-full order-1 lg:order-2">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
          Long Term Care and Maintenance
        </h2>
        <div className="w-20 h-1.5 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>

        <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed text-left">
          <p>
            While breast implants are designed to last for many years, they are not considered lifetime devices. Over time, factors like ageing, weight changes, and hormonal fluctuations can affect the appearance of the breasts. In some cases, women may opt for revision surgery to maintain their results or address any complications.
          </p>
          
          <p className="bg-white p-6 rounded-xl border-l-8 shadow-sm" style={{ borderLeftColor: "#04ac9a" }}>
            Regular follow up appointments are important to ensure that the implants are in good condition. Patients who choose breast augmentation at <span className="font-bold" style={{ color: "#04ac9a" }}>CosmoCure</span> are provided with comprehensive long-term care and guidance on how to maintain their results and overall breast health.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>

    </div>
  );
};

export default CosmoCureFullPage;