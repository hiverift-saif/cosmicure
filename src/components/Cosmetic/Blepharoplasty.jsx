import React, { useRef } from "react";
import {
  Calendar,
  MessageSquare,
  ShieldCheck,
  CreditCard,
  Clock,
  Truck,
  Wallet,
  CheckCircle,
  Receipt,
  ArrowRightCircle,
  Calculator,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useModal } from '../ModalContext';
import pro from "../../assets/pro.png"




const Blepharoplasty = () => {
  const brandColor = "#04ac9a";
  const darkBlue = "#1e3a61";
  const lightBg = "#f8fcfc";

  const scrollRef = useRef(null);
  const { openModal } = useModal();

  // --- FUNCTION: EK CLICK PAR EXACTLY EK CARD SLIDE HOGA ---
  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const card = current.querySelector(".snap-center");
      if (card) {
        // Card width + Gap (40px) calculate karke scroll
        const cardWidth = card.offsetWidth + 40;
        current.scrollBy({
          left: direction === "left" ? -cardWidth : cardWidth,
          behavior: "smooth",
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
    {
      id: "01",
      title: "Improve Appearance",
      desc: "As the eyes are often the focal point of the face, drooping eyelids or under-eye bags can make a person look older or more tired than they feel. By removing excess skin and fat, blepharoplasty restores a youthful, refreshed look.",
    },
    {
      id: "02",
      title: "Enhance Vision",
      desc: "In cases where the upper eyelid droops over the eye (a condition known as ptosis), blepharoplasty can help lift the eyelid, improving peripheral vision. This can be particularly important for older patients whose sagging eyelids obstruct their ability to see clearly.",
    },
    {
      id: "03",
      title: "Boost Confidence",
      desc: "Many patients seek blepharoplasty to feel more confident about their appearance. Correcting tired, puffy eyes can significantly improve self-esteem and the way others perceive you.",
    },
    {
      id: "04",
      title: "Eliminate Eye Bags",
      desc: "Lower eyelid surgery targets puffiness and dark 'bags' under the eyes by repositioning or removing excess fat for a smoother contour.",
    },
  ];

  return (
    <div className="w-full bg-white font-sans text-[#1e3a61] selection:bg-[#04ac9a] selection:text-white overflow-x-hidden">
      {/* --- SECTION 1: HERO (1880px Max-Width with Gradient Blend) --- */}
      <section className="relative w-full max-w-[1880px] mx-auto min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden bg-white">
        {/* Background Image Container with Gradients */}
        <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[55%] z-0 pointer-events-none">
          {/* Gradient Overlays: 
        Mobile: Bottom-to-Top (White to Transparent)
        Desktop: Left-to-Right (White to Transparent) 
    */}
          <div
            className="absolute inset-0 z-10 
                    bg-gradient-to-t from-white via-white/40 to-transparent 
                    lg:bg-gradient-to-l lg:from-transparent lg:via-white/20 lg:to-white"
          ></div>

          <img
            src="https://i.pinimg.com/736x/10/73/f7/1073f702e965b8e5dcd60d14257d51b5.jpg"
            alt="Blepharoplasty"
            className="w-full h-full object-cover object-[70%] lg:object-center opacity-60 lg:opacity-100"
            style={{
              maskImage:
                "linear-gradient(to left, black 80%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to left, black 80%, transparent 100%)",
            }}
          />
        </div>

        {/* MAIN CONTENT CONTAINER */}
        <div className="w-full px-0 lg:px-20 relative z-10">
          <div className="flex justify-start">
            {/* Mobile Fix: Full Width Overlay | Desktop: Content Box */}
            <div className="w-full max-w-none lg:max-w-2xl text-left bg-white/70 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none p-6 md:p-12 lg:p-0 rounded-none lg:rounded-3xl shadow-none">
              {/* Teal Badge */}
              <div className="md:mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f9f9] text-[#04ac9a] font-bold text-sm mb-6 border border-[#04ac9a]/20">
                <span className="w-2 h-2 rounded-full bg-[#04ac9a] animate-pulse"></span>
                Premium Aesthetic Care
              </div>

              <h1 className="text-4xl lg:text-7xl font-extrabold mb-6 leading-tight text-[#1e3a61] tracking-tight">
                {/* Breast <br className="hidden lg:block" /> */}
                <span style={{ color: "#04ac9a" }}>Blepharoplasty</span>
              </h1>

              <p className="text-gray-700 lg:text-gray-600 text-lg lg:text-xl mb-10 max-w-lg leading-relaxed font-medium">
                is a cosmetic and functional procedure designed to improve the
                appearance of the eyelids by removing excess skin, fat, and
                muscle.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 lg:gap-y-8 mb-12">
                {heroFeatures.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 group">
                    <div
                      style={{ color: "#04ac9a" }}
                      className="bg-[#f0f9f9] p-2.5 rounded-xl flex-shrink-0 shadow-sm border border-[#04ac9a]/10 group-hover:bg-[#04ac9a] group-hover:text-white transition-all duration-300"
                    >
                      {item.icon}
                    </div>
                    <span className="font-bold text-base lg:text-lg text-[#1e3a61]">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="flex justify-start pb-6">
               <button
               onClick={openModal} // 2. onClick par function trigger karein
               className="flex items-center justify-center gap-3 lg:gap-4 text-white 
                          px-2 py-1 lg:px-12 lg:py-6
                          rounded-2xl shadow-[0_20px_50px_rgba(30,58,97,0.3)] transition-all 
                          hover:scale-105 active:scale-95 
                          text-xl font-bold w-full sm:w-auto"
               style={{ backgroundColor: "#1e3a61" }}
             >
               <Calendar size={24} />
               <span>Book Appointment</span>
             </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: INFO --- */}

      <section className="py-2 md:py-5 px-6 lg:px-16 bg-white ">
        <div className="max-w-[1480px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-left">
            <h2 className="text-4xl font-bold mb-8">What is Blepharoplasty?</h2>
            <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed">
              <p>
                Blepharoplasty, commonly known as eyelid surgery, focuses on
                rejuvenating the upper or lower eyelids. As we age, the skin
                loses its elasticity, causing the eyelids to sag or droop which
                may result in a tired, aged appearance and, in some cases, can
                even impair vision.
              </p>
              {/* <p><strong className="text-[#1e3a61]">Silicone Implants:</strong> Widely preferred due to their realistic texture and appearance.</p>
              <p><strong className="text-[#1e3a61]">Saline Implants:</strong> Requires a smaller incision compared to silicone implants.</p> */}

              <p>
                Patients can choose the type of implant that best meets their
                goals with{" "}
                <span
                  style={{ color: brandColor }}
                  className="font-bold underline decoration-2 underline-offset-4"
                >
                  CosmoCure Health
                </span>{" "}
                expert surgeons.
              </p>
              <p>
                The procedure can be done on the upper eyelids, lower eyelids,
                or both, depending on the patient’s needs. In many cases,
                patients choose to have both upper and lower blepharoplasty to
                achieve a complete rejuvenation of the eye area.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center">
            <img
              src="https://i.pinimg.com/1200x/b8/9b/22/b89b223b495568f3fc2ad26b8e55a30b.jpg"
              className="w-full max-w-[600px] rounded-2xl shadow-2xl border-[12px] border-white"
              alt="Procedure"
            />
          </div>
        </div>
      </section>

      {/* --- SECTION 3: FINANCIALS --- */}
      <section
        className="py-5 md:py-10 px-6 lg:px-16"
        style={{ backgroundColor: lightBg }}
      >
        <div className="max-w-[1480px] mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Financials</h2>
          <div
            className="w-24 h-1.5 mx-auto mb-5 rounded-full"
            style={{ backgroundColor: brandColor }}
          ></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16 text-left">
            {[
              {
                title: "Cost Estimate",
                icon: <Receipt size={50} />,
                items: [
                  "50,000 - 70,000",
                  "Consultation Free",
                  "Transportation Free",
                ],
              },
              {
                title: "Insurance",
                icon: <ShieldCheck size={50} />,
                items: [
                  "All Insurances Accepted",
                  "Hassle-free Approval",
                  "Complete Paperwork Assistance",
                ],
              },
              {
                title: "EMI",
                icon: <CreditCard size={50} />,
                items: [
                  "Zero Cost EMI",
                  "Pay in Installments",
                  "Easy Approval",
                ],
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-white p-10 rounded-2xl shadow-xl transition-all hover:-translate-y-2 border-b-8 border-transparent hover:border-[#04ac9a]"
              >
                <div
                  className="mb-6 flex justify-center text-center"
                  style={{ color: brandColor }}
                >
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold mb-8 text-center">
                  {card.title}
                </h3>
                <ul className="space-y-5">
                  {card.items.map((text, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-4 text-lg font-semibold tracking-tight"
                    >
                      <CheckCircle size={22} style={{ color: brandColor }} />{" "}
                      {text}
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

      {/* --- SECTION 4: WHY CONSIDER (Premium Split Layout) --- */}
      <section className="py-16 lg:py-28 bg-gray-50 overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
            {/* Left Side: Sticky Heading (Fills the blank space on the left) */}
            <div className="lg:w-2/5 text-left lg:sticky lg:top-32">
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#f0f9f9] text-[#04ac9a] font-bold text-sm tracking-wide border border-[#04ac9a]/20">
                TRANSFORMATION BENEFITS
              </div>
              <h2 className="text-4xl lg:text-6xl font-extrabold mb-8 text-[#1e3a61] leading-[1.1]">
                Why Consider <br />
                <span style={{ color: brandColor }}>Blepharoplasty?</span>
              </h2>
              <p className="text-gray-500 text-lg lg:text-xl leading-relaxed font-medium max-w-md">
                Enhancing your silhouette is a personal journey. Discover how
                this procedure can align your physical appearance with your
                inner confidence.
              </p>

              {/* Decorative Graphic Element */}
              <div className="hidden lg:block mt-12 relative">
                <div className="w-24 h-24 rounded-3xl border-4 border-[#04ac9a]/20 rotate-12 absolute -top-4 -left-4"></div>
                <div className="w-24 h-24 rounded-3xl bg-[#04ac9a]/5 -rotate-12"></div>
              </div>
            </div>

            {/* Right Side: Compact Cards Grid (Fills the visual weight on the right) */}
            <div className="lg:w-3/5 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {whyConsider.map((item) => (
                  <div
                    key={item.id}
                    className="group bg-white p-8 rounded-[40px] shadow-[0_10px_30px_rgba(0,0,0,0.02)] border-2 border-transparent transition-all duration-500 hover:border-[#04ac9a]/30 hover:shadow-2xl hover:-translate-y-2"
                  >
                    <div className="flex flex-col gap-6">
                      {/* Modern ID Badge */}
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black transition-all duration-500 bg-[#f0f9f9] group-hover:bg-[#04ac9a] group-hover:text-white group-hover:shadow-[0_10px_20px_rgba(4,172,154,0.3)]"
                        style={{ color: brandColor }}
                      >
                        {item.id}
                      </div>

                      <div className="text-left">
                        <h3 className="text-xl lg:text-2xl font-bold mb-4 text-[#1e3a61] group-hover:text-[#04ac9a] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-gray-500 text-base lg:text-base leading-relaxed font-medium">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 5: THE PROCEDURE --- */}
      <section className="md:py-5 py-2 bg-white  text-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <h2 className="text-4xl font-bold mb-4">The Procedure</h2>
          <div
            className="w-24 h-1.5 mx-auto mb-5 rounded-full"
            style={{ backgroundColor: brandColor }}
          ></div>
        </div>
        <div className="w-full bg-gray-50 flex justify-center py-16">
               <img src={pro}
            alt="Procedure"
            className="w-full max-w-screen-2xl mx-auto h-auto px-4 lg:px-20 object-contain"
          />
        </div>
      </section>

      {/* --- SECTION 6: RISKS AND COMPLICATIONS (Blepharoplasty Content) --- */}
      <section className="py-5 lg:py-24 bg-white overflow-hidden w-full">
        <div className="max-w-[1600px] mx-auto px-4 lg:px-16">
          <div className="text-center mb-10 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
              Risks and Complications
            </h2>
            <div
              className="w-24 h-1.5 mx-auto rounded-full"
              style={{ backgroundColor: brandColor }}
            ></div>
          </div>

          <div className="relative group">
            {/* Navigation Buttons */}
            <div className="flex absolute top-1/2 -translate-y-1/2 -left-2 -right-2 lg:-left-6 lg:-right-6 justify-between z-20 pointer-events-none">
              <button
                onClick={() => scroll("left")}
                className="bg-[#1e3a61] text-white p-3 lg:p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 active:scale-95 transition-all opacity-80 lg:opacity-100"
              >
                <ChevronLeft size={24} className="lg:hidden" />
                <ChevronLeft size={32} className="hidden lg:block" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="bg-[#1e3a61] text-white p-3 lg:p-5 rounded-full shadow-2xl pointer-events-auto hover:scale-110 active:scale-95 transition-all opacity-80 lg:opacity-100"
              >
                <ChevronRight size={24} className="lg:hidden" />
                <ChevronRight size={32} className="hidden lg:block" />
              </button>
            </div>

            {/* Scrollable Container */}
            <div
              ref={scrollRef}
              className="flex overflow-x-auto gap-6 lg:gap-10 pb-8 no-scrollbar snap-x snap-mandatory scroll-smooth"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                scrollPadding: "0 24px",
              }}
            >
              {[
                {
                  title: "Dry Eyes",
                  src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Dry-Eyes.jpg",
                  desc: "Some patients may experience dry eyes or irritation after surgery, which can be managed with lubricating eye drops.",
                },
                {
                  title: "Scarring",
                  src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Scaring-1.jpg",
                  desc: "Scars from the incisions are usually well hidden within the natural folds of the eyelids, but they may take time to fade completely.",
                },
                {
                  title: "Asymmetry",
                  src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Asymmetry-eyes-.jpg",
                  desc: "In rare cases, there may be slight differences in the appearance of the eyelids after surgery, which our team can address.",
                },
                {
                  title: "Infection or Bleeding",
                  src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/infection-or-bleeding-.jpg",
                  desc: "Although rare, these complications can occur and will be managed promptly by our team if they arise.",
                },
                {
                  title: "Temporary Blurred Vision",
                  src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/02/Temporary-Blurred-Vision-.jpg",
                  desc: "This can occur immediately after surgery but typically resolves within a few days as the eyes heal.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="min-w-[280px] lg:min-w-[400px] snap-center group/card bg-[#f0f9f9] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border-b-[10px] border-transparent hover:border-[#04ac9a]"
                >
                  <div className="h-48 lg:h-72 overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover/card:scale-125"
                    />
                  </div>

                  <div className="p-6 lg:p-10 text-left">
                    <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-5 text-[#1e3a61]">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm lg:text-lg leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

{/* --- SECTION: 7 WHO IS A GOOD CANDIDATE? --- */}
      <section className="py-12 lg:py-20 bg-white px-5 md:px-10 w-full">
        <div className="max-w-[1600px] mx-auto">
          {/* Intro Note */}
          <p className="text-center text-[#1e3a61] mb-16 font-bold max-w-5xl mx-auto text-lg lg:text-xl leading-relaxed p-6 rounded-2xl bg-[#f0f9f9] border-2 border-dashed border-[#04ac9a]/30 italic shadow-sm">
            At <span style={{ color: "#04ac9a" }}>CosmoCure Health</span>, we
            take every precaution to minimise these risks by employing the
            latest surgical techniques and providing personalised care for each
            patient.
          </p>

          <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-16">
            {/* Left Side: Image */}
            <div className="lg:w-1/2 w-full flex">
              <div className="relative group w-full h-full">
                <div
                  className="absolute -inset-2 rounded-[40px] opacity-10 group-hover:opacity-25 transition-opacity duration-500"
                  style={{ backgroundColor: "#04ac9a" }}
                ></div>
                <img
                  src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/3-1.jpg"
                  className="relative w-full h-full object-cover rounded-[30px] shadow-2xl z-10 border-4 border-white min-h-[400px] lg:min-h-full"
                  alt="Blepharoplasty Candidate Consultation"
                />
              </div>
            </div>

            {/* Right Side: Candidate Requirements */}
            <div className="lg:w-1/2 w-full flex flex-col justify-between py-2">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
                  Who is a Good Candidate for Blepharoplasty?
                </h2>
                <div
                  className="w-20 h-1.5 mb-10 rounded-full"
                  style={{ backgroundColor: "#04ac9a" }}
                ></div>

                <div className="space-y-4">
                  {[
                    "Have sagging or drooping upper eyelids that may affect their appearance or obstruct their vision.",
                    "Experience puffiness or bags under the eyes due to excess fat or skin.",
                    "Are in good overall health and do not have any medical conditions that impair healing.",
                    "Have realistic expectations about the outcomes and the natural aging process.",
                    "Interested in restoring a refreshed, youthful, and more alert facial appearance."
                  ].map((text, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-5 rounded-xl shadow-sm border-l-[6px] transition-all duration-300 hover:translate-x-3 hover:shadow-md"
                      style={{ borderLeftColor: "#04ac9a" }}
                    >
                      <p className="text-gray-700 font-bold text-lg leading-snug">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Closing Consultation Note */}
              <div className="mt-8 p-6 rounded-2xl bg-[#f8fcfc] border-2 border-dashed border-[#04ac9a]/30">
                <p className="text-gray-600 leading-relaxed italic text-lg text-left">
                  Before the procedure, our specialists at{" "}
                  <span style={{ color: "#04ac9a", fontWeight: "bold" }}>
                    CosmoCure Health
                  </span>{" "}
                  will conduct a thorough evaluation and clinical assessment to determine the 
                  most suitable surgical approach for your specific eye anatomy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

 {/* --- SECTION: 8 RECOVERY AND AFTERCARE --- */}
      <section className="py-12 lg:py-24 bg-white px-4 lg:px-20 w-full">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
              Recovery and Aftercare
            </h2>
            <div
              className="w-20 h-1.5 mx-auto rounded-full"
              style={{ backgroundColor: "#04ac9a" }}
            ></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {[
              {
                id: "01",
                title: "Swelling and Bruising",
                desc: "It is common to experience swelling and bruising around the eyes, which will gradually subside over the first week. Using cold compresses and keeping the head elevated can help reduce these symptoms.",
              },
              {
                id: "02",
                title: "Discomfort Management",
                desc: "Mild discomfort, irritation, or tightness in the eyelids may occur during the first few days. Pain medication and lubricating ointments will be prescribed to manage any discomfort effectively.",
              },
              {
                id: "03",
                title: "Suture Removal",
                desc: "For patients who have external sutures, these are typically removed within 5 to 7 days after surgery. The incisions are usually hidden within the natural folds of the eyelids.",
              },
              {
                id: "04",
                title: "Eye Care & Protection",
                desc: "Use prescribed eye drops to prevent dryness. Avoid strenuous activities, lifting, or bending for 2 weeks. Wear sunglasses to protect healing tissues from sun and wind exposure.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group relative p-8 rounded-3xl border-2 border-gray-100 bg-white text-[#1e3a61] transition-all duration-300 cursor-pointer 
                      flex flex-col md:flex-row items-center gap-6 lg:gap-8 
                      hover:bg-[#04ac9a] hover:text-white hover:border-[#04ac9a] hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Number Circle */}
                <div
                  className="flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-full border-4 border-[#04ac9a] text-[#04ac9a] 
                        flex items-center justify-center text-2xl lg:text-3xl font-black transition-all duration-300 
                        group-hover:border-white group-hover:text-white shadow-sm"
                >
                  {item.id}
                </div>

                {/* Text Content */}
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

{/* --- SECTION: 9 RESULTS AND LONG-TERM MAINTENANCE --- */}
      <section className="py-12 lg:py-20 bg-[#f8fcfc] px-6 lg:px-20 w-full">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Side: Image */}
            <div className="lg:w-1/2 w-full flex justify-center order-2 lg:order-1">
              <div className="relative group">
                <div
                  className="absolute -inset-4 rounded-[30px] opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ backgroundColor: "#04ac9a" }}
                ></div>
                <img
                  src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/4-1.jpg"
                  className="relative w-full max-w-[650px] rounded-2xl shadow-xl z-10 border-4 border-white"
                  alt="Results of Blepharoplasty"
                />
              </div>
            </div>

            {/* Right Side: Text Content */}
            <div className="lg:w-1/2 w-full order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
                Results of Blepharoplasty
              </h2>
              <div
                className="w-20 h-1.5 mb-10 rounded-full"
                style={{ backgroundColor: "#04ac9a" }}
              ></div>

              <div className="space-y-8 text-gray-700 text-lg lg:text-xl leading-relaxed text-left">
                <p>
                  The results of blepharoplasty are long-lasting, with many patients enjoying 
                  their rejuvenated appearance for years. Upper eyelid surgery can typically 
                  last for <strong>5 to 10 years</strong>, while lower eyelid surgery often 
                  provides permanent results. Although the procedure cannot stop the aging 
                  process, it significantly refreshes and brightens your overall facial appearance.
                </p>

                <p>
                  Most patients report feeling more alert, youthful, and confident after the 
                  procedure. For those who undergo surgery for functional reasons, 
                  <strong> improved vision</strong> is a significant benefit, allowing 
                  them to carry out daily activities more comfortably.
                </p>

                <div
                  className="bg-white p-6 rounded-xl border-l-8 shadow-sm"
                  style={{ borderLeftColor: "#04ac9a" }}
                >
                  <p className="leading-relaxed italic">
                    Patients who choose blepharoplasty at{" "}
                    <span className="font-bold" style={{ color: "#04ac9a" }}>
                      CosmoCure Health
                    </span>{" "}
                    are provided with comprehensive long-term care and guidance on 
                    how to maintain their refreshed results and overall eye health.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default Blepharoplasty;
