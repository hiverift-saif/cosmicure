import React, { useRef } from 'react';
import { 
  Calendar, MessageSquare, ShieldCheck, CreditCard, Clock, Truck, Wallet, 
  CheckCircle, Receipt, ArrowRightCircle, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useModal } from '../ModalContext';
import pro from "../../assets/pro.png"

const Cystremoval = () => {
  const brandColor = "#04ac9a"; 
  const darkBlue = "#1e3a61";
  const lightBg = "#f8fcfc"; 
  const { openModal } = useModal();

  const scrollRef = useRef(null);

  // --- FUNCTION: EK CLICK PAR EXACTLY EK CARD SLIDE HOGA ---
  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const card = current.querySelector('.snap-center');
      if (card) {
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
    { icon: <Clock size={26} />, text: "30 to 60 Minutes Procedure" },
    { icon: <ShieldCheck size={26} />, text: "Insurance Assistance" },
    { icon: <Truck size={26} />, text: "Free Pick Up & Drop" },
    { icon: <CreditCard size={26} />, text: "No Cost EMI" },
    { icon: <Wallet size={26} />, text: "Cashless Treatment Journey" },
  ];

  const whyConsider = [
    {
      id: "01",
      title: "Prevent Infection",
      desc: "Untreated cysts can become inflamed, painful, or turn into a painful abscess. Early removal prevents severe infection and discomfort.",
    },
    {
      id: "02",
      title: "Aesthetic Concerns",
      desc: "Cysts on the face, neck, or visible body parts can affect your appearance. Professional removal ensures a smooth, bump-free skin surface.",
    },
    {
      id: "03",
      title: "Pain Management",
      desc: "Cysts can put pressure on surrounding tissues or nerves. Removing them provides immediate relief from physical pressure and irritation.",
    },
    {
      id: "04",
      title: "Zero Recurrence",
      desc: "Unlike popping or draining, surgical excision removes the entire cyst wall (sac), making sure it doesn't grow back in the same spot.",
    },
  ];

  return (
    <div className="w-full bg-white font-sans text-[#1e3a61] selection:bg-[#04ac9a] selection:text-white overflow-x-hidden">
      
      {/* --- SECTION 1: HERO --- */}
      <section className="relative w-full max-w-[1880px] mx-auto min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[55%] z-0 pointer-events-none">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-white via-white/40 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-white/20 lg:to-white"></div>
          <img 
            src="https://i.pinimg.com/1200x/e8/1e/11/e81e11ac9bc303ba5758519085699c74.jpg" 
            alt="Cyst Removal Surgery" 
            className="w-full h-full object-cover object-[70%] lg:object-center opacity-60 lg:opacity-100" 
          />
        </div>

        <div className="w-full px-0 lg:px-20 relative z-10">
          <div className="flex justify-start">
            <div className="w-full max-w-none lg:max-w-2xl text-left bg-white/70 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none p-6 md:p-12 lg:p-0">
              <div className="md:mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f9f9] text-[#04ac9a] font-bold text-sm mb-6 border border-[#04ac9a]/20">
                <span className="w-2 h-2 rounded-full bg-[#04ac9a] animate-pulse"></span>
                Premium Dermatology Care
              </div>

              <h1 className="text-4xl lg:text-7xl font-extrabold mb-6 leading-tight text-[#1e3a61] tracking-tight">
                Cyst <span style={{ color: "#04ac9a" }}>Removal</span>
              </h1>
              
              <p className="text-gray-700 lg:text-gray-600 text-lg lg:text-xl mb-10 max-w-lg leading-relaxed font-medium">
                Surgical excision is the most effective way to remove skin cysts permanently. Our specialists use advanced techniques to ensure minimal scarring and high patient comfort.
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
        </div>
      </section>

      {/* --- SECTION 2: INFO --- */}
      <section className="py-2 md:py-20 px-6 lg:px-16 bg-white ">
        <div className="max-w-[1480px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-left">
            <h2 className="text-4xl font-bold mb-8 text-[#1e3a61]">What is Cyst Removal Surgery?</h2>
            <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed">
              <p>A skin cyst is a sac-like pocket under the skin, often filled with fluid or keratin. While mostly harmless, they can grow, become painful, or get infected. <strong>Cyst excision</strong> is a surgical procedure where the entire sac is removed to prevent recurrence.</p>
              

[Image of cross section of a skin cyst]

              <p>At <span style={{ color: brandColor }} className="font-bold underline decoration-2 underline-offset-4">CosmoCure</span>, our surgeons perform this as a daycare procedure under local anesthesia. This ensures you feel no pain during the process and can return home the same day.</p>
              <p>We specialize in removing various types of cysts, including <strong>Sebaceous cysts, Pilar cysts, and Epidermoid cysts</strong>, using techniques that prioritize healing with minimal aesthetic impact.</p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center">
            <img src="https://i.pinimg.com/736x/ce/b9/19/ceb9190003c3535d821cef18d40d887b.jpg" className="w-full max-w-[600px] rounded-[40px] shadow-2xl border-[12px] border-white" alt="Cyst Removal Procedure" />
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
              { title: "Cost Estimate", icon: <Receipt size={50} />, items: ["₹ 15,000 - 35,000", "Depends on Cyst Size", "Consultation Included"] },
              { title: "Insurance", icon: <ShieldCheck size={50} />, items: ["Medical Insurance Accepted", "Symptomatic Cysts Coverage", "Paperwork Assistance"] },
              { title: "EMI", icon: <CreditCard size={50} />, items: ["No Interest EMI", "Affordable Monthly Pay", "Easy Approval"] }
            ].map((card, i) => (
              <div key={i} className="bg-white p-10 rounded-[40px] shadow-xl transition-all hover:-translate-y-2 border-b-[10px] border-transparent hover:border-[#04ac9a]">
                <div className="mb-6 flex justify-center text-center" style={{ color: brandColor }}>{card.icon}</div>
                <h3 className="text-2xl font-bold mb-8 text-center">{card.title}</h3>
                <ul className="space-y-5">
                  {card.items.map((text, j) => (
                    <li key={j} className="flex items-center gap-4 text-lg font-bold tracking-tight text-[#1e3a61]">
                      <CheckCircle size={22} style={{ color: brandColor }} /> {text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-12 px-4">
            <button className="group flex items-center justify-center gap-3 lg:gap-4 text-white px-1 py-1 md:px-10 md:py-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 text-base md:text-xl font-bold w-full sm:w-auto" style={{ backgroundColor: darkBlue }}>
              <span>Now Cashless Treatment Journey Possible</span>
              <ArrowRightCircle size={24} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>

      {/* --- SECTION 4: WHY CONSIDER --- */}
      <section className="py-16 lg:py-28 bg-gray-50 overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
            <div className="lg:w-2/5 text-left lg:sticky lg:top-32">
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#f0f9f9] text-[#04ac9a] font-bold text-sm tracking-wide border border-[#04ac9a]/20 uppercase">Treatment Value</div>
              <h2 className="text-4xl lg:text-6xl font-extrabold mb-8 text-[#1e3a61] leading-[1.1]">Why Choose <br /><span style={{ color: brandColor }}>Surgical Removal?</span></h2>
              <p className="text-gray-500 text-lg lg:text-xl leading-relaxed font-medium max-w-md">Home remedies or simple draining often lead to the cyst coming back. Professional surgery ensures a permanent solution.</p>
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
          <h2 className="text-4xl font-bold mb-4 text-[#1e3a61]">The Surgical Procedure</h2>
          <div className="w-24 h-1.5 mx-auto mb-5 rounded-full" style={{ backgroundColor: brandColor }}></div>
        </div>
        
        <div className="w-full flex justify-center py-16">
          <img src={pro} alt="Procedure Map" className="w-full max-w-screen-2xl mx-auto h-auto px-4 lg:px-20 object-contain" />
        </div>
      </section>

      {/* --- SECTION 6: RISKS AND COMPLICATIONS --- */}
      <section className="py-5 lg:py-24 bg-white overflow-hidden w-full">
        <div className="max-w-[1600px] mx-auto px-4 lg:px-16">
          <div className="text-center mb-10 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Risks and Complications</h2>
            <div className="w-24 h-1.5 mx-auto rounded-full" style={{ backgroundColor: brandColor }}></div>
          </div>

          <div className="relative group">
            <div className="flex absolute top-1/2 -translate-y-1/2 -left-2 -right-2 lg:-left-6 lg:-right-6 justify-between z-20 pointer-events-none">
              <button onClick={() => scroll('left')} className="bg-[#1e3a61] text-white p-3 lg:p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 active:scale-95 transition-all opacity-80 lg:opacity-100"><ChevronLeft size={32} /></button>
              <button onClick={() => scroll('right')} className="bg-[#1e3a61] text-white p-3 lg:p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 active:scale-95 transition-all opacity-80 lg:opacity-100"><ChevronRight size={32} /></button>
            </div>

            <div ref={scrollRef} className="flex overflow-x-auto gap-6 lg:gap-10 pb-8 no-scrollbar snap-x snap-mandatory scroll-smooth" style={{ scrollbarWidth: 'none', scrollPadding: '0 24px' }}>
              {[
                { title: "Minor Scarring", src: "https://i.pinimg.com/1200x/6d/e9/0c/6de90cd69a02382027d72278023c30ab.jpg", desc: "Small incisions are required for excision. We use fine sutures to ensure the scar is minimal and fades significantly over time." },
                { title: "Bruising & Swelling", src: "https://i.pinimg.com/1200x/75/31/63/7531633ba4a8b1e008e434a93a7da117.jpg", desc: "Mild swelling or bruising around the site is normal for a few days post-surgery and resolves naturally." },
                { title: "Infection Risk", src: "https://i.pinimg.com/1200x/56/dd/12/56dd12da764dd7f99648d71912be18e7.jpg", desc: "Though rare, any surgical site carries an infection risk. We provide comprehensive post-op care instructions to prevent this." },
                { title: "Recurrence", src: "https://i.pinimg.com/736x/cb/a8/44/cba8440f7a5b54cec59c962466ff5b3d.jpg", desc: "Recurrence is very low when the entire sac is excised, but in rare cases, a new cyst may form nearby." },
              ].map((item, idx) => (
                <div key={idx} className="min-w-[280px] lg:min-w-[400px] snap-center group/card bg-[#f0f9f9] rounded-[40px] overflow-hidden shadow-xl hover:shadow-2xl transition-all border-b-[10px] border-transparent hover:border-[#04ac9a]">
                  <div className="h-48 lg:h-72 overflow-hidden">
                    <img src={item.src} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-125" />
                  </div>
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

      {/* --- SECTION: 7 CANDIDATE --- */}
      <section className="py-12 lg:py-20 bg-white px-5 md:px-10 w-full">
        <div className="max-w-[1600px] mx-auto">
          <p className="text-center text-[#1e3a61] mb-16 font-bold max-w-5xl mx-auto text-lg lg:text-xl leading-relaxed p-6 rounded-2xl bg-[#f0f9f9] border-2 border-dashed border-[#04ac9a]/30 italic shadow-sm">
            At <span style={{ color: "#04ac9a" }}>CosmoCure Health</span>, we evaluate each cyst to determine the safest surgical path, ensuring patient safety and effective skin rejuvenation.
          </p>

          <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-16">
            <div className="lg:w-1/2 w-full flex">
              <div className="relative group w-full h-full">
                <div className="absolute -inset-2 rounded-[40px] opacity-10 group-hover:opacity-25 transition-opacity duration-500" style={{ backgroundColor: "#04ac9a" }}></div>
                <img src="https://i.pinimg.com/736x/b8/f5/f4/b8f5f4b884cc35ceb8d05a9a87d2b13e.jpg" className="relative w-full h-full object-cover rounded-[30px] shadow-2xl z-10 border-4 border-white min-h-[400px] lg:min-h-full" alt="Clinical Evaluation" />
              </div>
            </div>

            <div className="lg:w-1/2 w-full flex flex-col justify-between py-2 text-left">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">When is Removal Recommended?</h2>
                <div className="w-20 h-1.5 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
                <div className="space-y-4">
                  {["If the cyst is growing rapidly or causing pain.", "If the cyst is in a location that causes functional discomfort.", "If it becomes infected, red, or starts to drain fluid.", "For aesthetic concerns on the face, scalp, or visible skin areas."].map((text, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border-l-[6px] transition-all hover:translate-x-3" style={{ borderLeftColor: "#04ac9a" }}>
                      <p className="text-gray-700 font-bold text-lg leading-snug">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 p-6 rounded-2xl bg-[#f8fcfc] border-2 border-dashed border-[#04ac9a]/30 italic text-gray-600">Our specialists conduct a clinical exam to rule out any other conditions before recommending excision.</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION: 8 RECOVERY --- */}
      <section className="py-12 lg:py-24 bg-white px-4 lg:px-20 w-full text-left">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Recovery Timeline</h2>
            <div className="w-20 h-1.5 mx-auto rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {[
              { id: "01", title: "Same Day", desc: "Procedure is OPD based. You can return home immediately after surgery. A small dressing will be applied." },
              { id: "02", title: "First 48 Hours", desc: "Keep the area dry. Minor swelling is normal. Over-the-counter pain relief is usually sufficient." },
              { id: "03", title: "Activity", desc: "You can resume work the same or next day. Avoid heavy friction or pressure on the surgical site." },
              { id: "04", title: "Suture Removal", desc: "Sutures are typically removed within 7-10 days. The scar will continue to heal and flatten over 3 months." }
            ].map((item, idx) => (
              <div key={idx} className="group relative p-8 rounded-3xl border-2 border-gray-100 bg-white flex flex-col md:flex-row items-center gap-6 lg:gap-8 hover:bg-[#04ac9a] hover:text-white transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-full border-4 border-[#04ac9a] text-[#04ac9a] flex items-center justify-center text-2xl lg:text-3xl font-black group-hover:border-white group-hover:text-white">{item.id}</div>
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-[15px] lg:text-base leading-relaxed opacity-80">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: 9 LONG TERM CARE --- */}
      <section className="py-5 md:py-8 bg-[#f8fcfc] px-6 lg:px-20 w-full">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 w-full flex justify-center order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute -inset-4 rounded-[30px] opacity-10 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundColor: "#04ac9a" }}></div>
                <img src="https://i.pinimg.com/736x/80/0d/94/800d947f7cfceebd0315d7ab21fd24be.jpg" className="relative w-full max-w-[650px] rounded-2xl shadow-xl z-10 border-4 border-white" alt="Skin Care Results" />
              </div>
            </div>
            <div className="lg:w-1/2 w-full order-1 lg:order-2 text-left">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Longevity & Results</h2>
              <div className="w-20 h-1.5 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>
              <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed">
                <p>Post-excision results are generally permanent. Since the entire cyst wall is removed, the recurrence rate is extremely low. Most patients experience immediate relief from the "bump" sensation and discomfort.</p>
                <div className="bg-white p-6 rounded-xl border-l-8 shadow-sm" style={{ borderLeftColor: "#04ac9a" }}>
                  <p className="italic">"At CosmoCure, we provide detailed aftercare on scar management, helping the excision site blend naturally with your surrounding skin over time."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Cystremoval;