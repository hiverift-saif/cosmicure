import React, { useRef } from "react";
import {
  Calendar, MessageSquare, ShieldCheck, CreditCard, Clock, Truck, Wallet,
  CheckCircle, Receipt, ArrowRightCircle, ChevronLeft, ChevronRight,
} from "lucide-react";
import { useModal } from '../ModalContext';
import pro from "../../assets/pro.png";

const Abdominoplasty = () => {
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
    { icon: <MessageSquare size={26} />, text: "Free Specialist Consultation" },
    { icon: <Clock size={26} />, text: "3 to 5 Hours Procedure" },
    { icon: <ShieldCheck size={26} />, text: "Complete Insurance Assistance" },
    { icon: <Truck size={26} />, text: "Free Pick Up & Drop" },
    { icon: <CreditCard size={26} />, text: "No Cost EMI Available" },
    { icon: <Wallet size={26} />, text: "Cashless Treatment Journey" },
  ];

  const whyConsider = [
    {
      id: "01",
      title: "Remove Excess Skin",
      desc: "Effectively eliminates sagging skin caused by significant weight loss or pregnancy that cannot be corrected through diet and exercise alone.",
    },
    {
      id: "02",
      title: "Repair Weak Muscles",
      desc: "Abdominoplasty restores weakened or separated abdominal muscles (diastasis recti), creating a firmer and more toned abdominal wall.",
    },
    {
      id: "03",
      title: "Enhanced Body Profile",
      desc: "By removing stubborn fat and tightening the midsection, the procedure provides a smoother, flatter, and more proportional body silhouette.",
    },
    {
      id: "04",
      title: "Improve Confidence",
      desc: "Restoring your abdominal contour significantly boosts self-esteem and allows you to feel more comfortable in fitted clothing and activewear.",
    },
  ];

  return (
    <div className="w-full bg-white font-sans text-[#1e3a61] selection:bg-[#04ac9a] selection:text-white overflow-x-hidden">
      
      {/* --- SECTION 1: HERO --- */}
      <section className="relative w-full max-w-[1880px] mx-auto min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[55%] z-0 pointer-events-none">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-white via-white/40 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-white/20 lg:to-white"></div>
          <img
            src="https://i.pinimg.com/1200x/fc/89/af/fc89afd8a65af2ddcc9476bd2b639e78.jpg" 
            alt="Abdominoplasty Tummy Tuck"
            className="w-full h-full object-cover object-center opacity-60 lg:opacity-100"
          />
        </div>

        <div className="w-full px-6 lg:px-20 relative z-10">
          <div className="max-w-3xl text-left bg-white/70 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none p-6 md:p-12 lg:p-0 rounded-none lg:rounded-3xl shadow-none">
            <div className="md:mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f9f9] text-[#04ac9a] font-bold text-sm mb-6 border border-[#04ac9a]/20">
              <span className="w-2 h-2 rounded-full bg-[#04ac9a] animate-pulse"></span>
              Premium Body Contouring
            </div>

            <h1 className="text-4xl lg:text-7xl font-extrabold mb-6 leading-tight text-[#1e3a61] tracking-tight">
              Abdominoplasty <br className="hidden lg:block" />
              {/* <span style={{ color: "#04ac9a" }}>(Tummy Tuck)</span> */}
            </h1>

            <p className="text-gray-700 lg:text-gray-600 text-lg lg:text-xl mb-10 max-w-lg leading-relaxed font-medium">
              Transform your midsection. Abdominoplasty removes excess fat and skin while restoring weakened muscles to create a flatter, firmer abdominal profile.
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

            <div className="flex justify-start pb-6">
              <button onClick={openModal} className="flex items-center justify-center gap-3 lg:gap-4 text-white px-2 py-1 lg:px-12 lg:py-6 rounded-2xl shadow-[0_20px_50px_rgba(30,58,97,0.3)] transition-all hover:scale-105 active:scale-95 text-xl font-bold w-full sm:w-auto" style={{ backgroundColor: "#1e3a61" }}>
                <Calendar size={24} />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: INFO --- */}
      <section className="py-2 md:py-20 px-6 lg:px-16 bg-white ">
        <div className="max-w-[1480px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-left">
            <h2 className="text-4xl font-bold mb-8">What is Abdominoplasty?</h2>
            <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed">
              <p>Abdominoplasty, commonly known as a tummy tuck, is a major cosmetic procedure aimed at tightening the abdominal area. It targets loose skin, stubborn fat deposits, and weakened abdominal muscles that often result from pregnancy, aging, or massive weight fluctuations.</p>
              <div className="p-6 bg-gray-50 rounded-2xl border-l-8 border-[#04ac9a]">
                <p>At <span style={{ color: brandColor }} className="font-bold">CosmoCure Health</span>, our surgeons specialize in both Full and Mini Abdominoplasty techniques, tailoring the approach to your specific anatomy and aesthetic goals.</p>
              </div>
              <p>During the surgery, a horizontal incision is made, excess tissue is removed, and the underlying muscles are surgically tightened to create a sculpted and firm midsection profile.</p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center">
            <img src="https://i.pinimg.com/736x/1a/31/21/1a3121aa6e50002549e331ea2cf3830c.jpg" className="w-full max-w-[600px] rounded-2xl shadow-2xl border-[12px] border-white" alt="Tummy Tuck Info" />
          </div>
        </div>
      </section>

      {/* --- SECTION 3: FINANCIALS --- */}
      <section className="py-5 md:py-10 px-6 lg:px-16" style={{ backgroundColor: lightBg }}>
        <div className="max-w-[1480px] mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Financials</h2>
          <div className="w-24 h-1.5 mx-auto mb-5 rounded-full" style={{ backgroundColor: brandColor }}></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16 text-left">
            {[
              { title: "Cost Estimate", icon: <Receipt size={50} />, items: ["1,50,000 - 2,50,000", "Consultation Free", "Inclusive Medical Tests"] },
              { title: "Insurance", icon: <ShieldCheck size={50} />, items: ["Select Insurances Accepted", "Medical Necessity Support", "Full Document Assistance"] },
              { title: "EMI Plans", icon: <CreditCard size={50} />, items: ["Zero Cost EMI Options", "Pay in Installments", "Instant Approval Support"] }
            ].map((card, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-xl transition-all hover:-translate-y-2 border-b-8 border-transparent hover:border-[#04ac9a]">
                <div className="mb-6 flex justify-center text-center" style={{ color: brandColor }}>{card.icon}</div>
                <h3 className="text-2xl font-bold mb-8 text-center">{card.title}</h3>
                <ul className="space-y-5">
                  {card.items.map((text, j) => (
                    <li key={j} className="flex items-center gap-4 text-lg font-semibold tracking-tight text-[#1e3a61]">
                      <CheckCircle size={22} style={{ color: brandColor }} /> {text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-12 px-4">
            <button className="group flex items-center justify-center gap-3 lg:gap-4 text-white px-1 py-1 md:px-10 md:py-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 text-base md:text-xl font-bold w-full sm:w-auto" style={{ backgroundColor: darkBlue }}>
              <span className="tracking-tight lg:tracking-normal">Start Your Cashless Treatment Journey</span>
              <ArrowRightCircle size={24} className="transition-transform duration-300 group-hover:translate-x-1 lg:w-7 lg:h-7" />
            </button>
          </div>
        </div>
      </section>

      {/* --- SECTION 4: WHY CONSIDER --- */}
      <section className="py-16 lg:py-28 bg-gray-50 overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
            <div className="lg:w-2/5 text-left lg:sticky lg:top-32">
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#f0f9f9] text-[#04ac9a] font-bold text-sm tracking-wide border border-[#04ac9a]/20">CLINICAL TRANSFORMATION</div>
              <h2 className="text-4xl lg:text-6xl font-extrabold mb-8 text-[#1e3a61] leading-[1.1]">Why Opt for <br /><span style={{ color: brandColor }}>Abdominoplasty?</span></h2>
              <p className="text-gray-500 text-lg lg:text-xl leading-relaxed font-medium max-w-md">Regain control over your body shape. This procedure addresses physical limitations that cannot be solved by fitness alone.</p>
            </div>
            <div className="lg:w-3/5 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {whyConsider.map((item) => (
                  <div key={item.id} className="group bg-white p-8 rounded-[40px] shadow-sm border-2 border-transparent transition-all duration-500 hover:border-[#04ac9a]/30 hover:shadow-2xl hover:-translate-y-2">
                    <div className="flex flex-col gap-6">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black transition-all duration-500 bg-[#f0f9f9] group-hover:bg-[#04ac9a] group-hover:text-white" style={{ color: brandColor }}>{item.id}</div>
                      <div className="text-left">
                        <h3 className="text-xl lg:text-2xl font-bold mb-4 text-[#1e3a61] group-hover:text-[#04ac9a] transition-colors">{item.title}</h3>
                        <p className="text-gray-500 text-base lg:text-lg leading-relaxed font-medium">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 5: PROCEDURE --- */}
      <section className="md:py-5 py-2 bg-white text-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <h2 className="text-4xl font-bold mb-4">The Surgical Procedure</h2>
          <div className="w-24 h-1.5 mx-auto mb-5 rounded-full" style={{ backgroundColor: brandColor }}></div>
        </div>
        <div className="w-full bg-gray-50 flex justify-center py-16">
          <img src={pro} alt="Procedure Map" className="w-full max-w-screen-2xl mx-auto h-auto px-4 lg:px-20 object-contain" />
        </div>
      </section>

      {/* --- SECTION 6: RISKS AND COMPLICATIONS --- */}
      <section className="py-5 lg:py-24 bg-white overflow-hidden w-full">
        <div className="max-w-[1600px] mx-auto px-4 lg:px-16">
          <div className="text-center mb-10 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Risks and Safety</h2>
            <div className="w-24 h-1.5 mx-auto rounded-full" style={{ backgroundColor: brandColor }}></div>
          </div>
          <div className="relative group">
            <div className="flex absolute top-1/2 -translate-y-1/2 -left-2 -right-2 lg:-left-6 lg:-right-6 justify-between z-20 pointer-events-none">
              <button onClick={() => scroll('left')} className="bg-[#1e3a61] text-white p-3 lg:p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 opacity-80 transition-all"><ChevronLeft size={32} /></button>
              <button onClick={() => scroll('right')} className="bg-[#1e3a61] text-white p-3 lg:p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 opacity-80 transition-all"><ChevronRight size={32} /></button>
            </div>
            <div ref={scrollRef} className="flex overflow-x-auto gap-6 lg:gap-10 pb-8 no-scrollbar snap-x snap-mandatory scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollPadding: '0 24px' }}>
              {[
                { title: "Surgical Scarring", src: "https://i.pinimg.com/1200x/51/2b/16/512b16610c76cab63395517d7449d986.jpg", desc: "A permanent scar is expected but is placed strategically below the bikini line to remain hidden under clothing." },
                { title: "Tissue Swelling", src: "https://i.pinimg.com/736x/11/40/a6/1140a6ded0acde7a09dd47f7d00ac231.jpg", desc: "Post-operative swelling and bruising are common and subside gradually over several weeks." },
                { title: "Sensation Changes", src: "https://i.pinimg.com/1200x/3d/39/67/3d396775f81a340452616e665f8a3ef5.jpg", desc: "Temporary numbness in the abdominal area may occur as nerves adjust during the healing process." },
                { title: "Fluid Accumulation", src: "https://i.pinimg.com/1200x/e1/5e/d8/e15ed8844fce8e6e79d5b7d12b4f619b.jpg", desc: "Surgical drains are often used to prevent fluid buildup (seroma) under the tightened skin." },
              ].map((item, idx) => (
                <div key={idx} className="min-w-[280px] lg:min-w-[400px] snap-center group/card bg-[#f0f9f9] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border-b-[10px] border-transparent hover:border-[#04ac9a]">
                  <div className="h-48 lg:h-72 overflow-hidden"><img src={item.src} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-125" /></div>
                  <div className="p-6 lg:p-10 text-left">
                    <h3 className="text-xl lg:text-2xl font-bold mb-3 text-[#1e3a61]">{item.title}</h3>
                    <p className="text-gray-600 text-sm lg:text-lg leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 7: DIAGNOSIS / CANDIDATE EVALUATION --- */}
      <section className="py-12 lg:py-20 bg-white px-5 md:px-10 w-full">
        <div className="max-w-[1600px] mx-auto">
          <p className="text-center text-[#1e3a61] mb-16 font-bold max-w-5xl mx-auto text-lg lg:text-xl leading-relaxed p-6 rounded-2xl bg-[#f0f9f9] border-2 border-dashed border-[#04ac9a]/30 italic shadow-sm">
            At <span style={{ color: "#04ac9a" }}>CosmoCure Health</span>, we ensure a safe outcome by conducting rigorous clinical evaluations to determine if you are a suitable candidate for the procedure.
          </p>
          <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-16">
            <div className="lg:w-1/2 w-full flex">
              <div className="relative group w-full h-full">
                <div className="absolute -inset-2 rounded-[40px] opacity-10 group-hover:opacity-25 transition-opacity" style={{ backgroundColor: "#04ac9a" }}></div>
                <img src="https://i.pinimg.com/1200x/04/86/65/0486652cb233255053adec7c3dd5e564.jpg" className="relative w-full h-full object-cover rounded-[30px] shadow-2xl z-10 border-4 border-white min-h-[400px] lg:min-h-full" alt="Candidate Consultation" />
              </div>
            </div>
            <div className="lg:w-1/2 w-full flex flex-col justify-between py-2 text-left">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Are You a Good Candidate?</h2>
                <div className="w-20 h-1.5 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
                <div className="space-y-4">
                  {["Physically healthy with a stable body weight.", "Bothered by loose skin and weakened muscles after pregnancy.", "Significant skin laxity following major weight loss.", "Realistic expectations about surgical outcomes and scarring."].map((text, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border-l-[6px] transition-all hover:translate-x-3" style={{ borderLeftColor: "#04ac9a" }}>
                      <p className="text-gray-700 font-bold text-lg leading-snug">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 8: RECOVERY --- */}
      <section className="py-12 lg:py-24 bg-white px-4 lg:px-20 w-full text-left">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Recovery Journey</h2>
            <div className="w-20 h-1.5 mx-auto rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {[
              { id: "01", title: "Hospital Stay", desc: "A 1-2 day stay is typical for monitoring. You will be provided with a specialized compression garment immediately." },
              { id: "02", title: "Pain Management", desc: "Mild to moderate discomfort is controlled via prescribed medication. Head elevation and knee support aid healing." },
              { id: "03", title: "Activity Limit", desc: "Light walking is encouraged early. Avoid heavy lifting and strenuous core exercises for at least 6-8 weeks." },
              { id: "04", title: "Final Results", desc: "Initial results are visible once swelling drops. Final sculpting becomes apparent over 3 to 6 months." },
            ].map((item, idx) => (
              <div key={idx} className="group relative p-8 rounded-3xl border-2 border-gray-100 bg-white flex flex-col md:flex-row items-center gap-6 lg:gap-8 hover:bg-[#04ac9a] hover:text-white transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-full border-4 border-[#04ac9a] text-[#04ac9a] flex items-center justify-center text-2xl lg:text-3xl font-black group-hover:border-white group-hover:text-white">{item.id}</div>
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-[15px] lg:text-base opacity-80">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 9: LONG TERM CARE --- */}
      <section className="py-5 md:py-8 bg-[#f8fcfc] px-6 lg:px-20 w-full">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 w-full flex justify-center order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute -inset-4 rounded-[30px] opacity-10 group-hover:opacity-20 transition-opacity" style={{ backgroundColor: "#04ac9a" }}></div>
                <img src="https://i.pinimg.com/1200x/76/0b/6a/760b6ac378552f0869810cdff4a43991.jpg" className="relative w-full max-w-[650px] rounded-2xl shadow-xl z-10 border-4 border-white" alt="Long Term Care" />
              </div>
            </div>
            <div className="lg:w-1/2 w-full order-1 lg:order-2 text-left">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Longevity of Results</h2>
              <div className="w-20 h-1.5 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
              <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed">
                <p>Abdominoplasty results are technically permanent; however, significant weight fluctuations or future pregnancies can diminish the surgical outcome. Maintaining a stable weight and healthy lifestyle is key to lasting results.</p>
                <div className="bg-white p-6 rounded-xl border-l-8 shadow-sm" style={{ borderLeftColor: "#04ac9a" }}>
                  <p className="italic">"At CosmoCure Health, we provide long-term dietary and lifestyle guidance to ensure your new contour remains perfected for years to come."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Abdominoplasty;