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



const SpatzIntragastricBalloon = () => {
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
    { icon: <Clock size={26} />, text: "Comprehensive Diet & Lifestyle Support" },
    { icon: <ShieldCheck size={26} />, text: "Complete Insurance Assistance" },
    { icon: <Truck size={26} />, text: "Free Pick Up & Drop" },
    { icon: <CreditCard size={26} />, text: "No Cost EMI" },
    { icon: <Wallet size={26} />, text: "Cashless Treatment Journey" },
  ];

  const whyConsider = [
    {
      id: "01",
      title: "Non-Surgical Solution",
      desc: "Ideal for individuals not ready for bariatric surgery.",
    },
    {
      id: "02",
      title: "Adjustable for Comfort",
      desc: "Volume can be increased or decreased based on progress.",
    },
    {
      id: "03",
      title: "Safe and Reversible",
      desc: " No incisions, scars, or long recovery periods.",
    },
    {
      id: "04",
      title: "Effective Weight Loss",
      desc: " Achieve visible results within months.",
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
            src="https://i.pinimg.com/1200x/62/2d/4c/622d4c4aec10d9f66ec24c9e9837241d.jpg"
            alt="Breast Augmentation"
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
                 Spatz Intragastric
                <br className="hidden lg:block" />
                <span style={{ color: "#04ac9a" }}>  Balloon Treatment in India</span>
              </h1>


        <div className="space-y-6 text-gray-700 text-lg lg:text-xl leading-relaxed">
          <p>
            The <span className="font-bold text-[#1e3a61]">Spatz Intragastric Balloon</span> is a 
            <span className="font-semibold text-[#04ac9a]"> non-surgical weight-loss treatment</span> 
            designed for individuals seeking a safe and effective way to lose significant weight without surgery. 
            The Spatz3 balloon is the world’s only <span className="font-bold">adjustable intragastric balloon</span>, 
            allowing personalized volume changes to enhance comfort and results.
          </p>

          <p>
            At <span className="font-bold text-[#1e3a61]">CosmoCure Health</span>, we provide 
            <span className="font-semibold text-[#04ac9a]"> FDA-approved Spatz balloon treatment</span> 
            supervised by experienced bariatric specialists. It’s a perfect choice for those looking to jumpstart weight loss and build a foundation for a healthier lifestyle.
          </p>
        </div>
            <p>
              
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
            <h2 className="text-3xl font-bold mb-8">
What is Spatz Intragastric Balloon?
            </h2>
          <div className="w-20 h-1.5 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>

        <div className="space-y-6 text-gray-700 text-lg lg:text-xl leading-relaxed">
          <p>
            The <span className="font-bold text-[#1e3a61]">Spatz balloon</span> is a soft, saline-filled device placed inside the stomach endoscopically to limit food intake and promote a feeling of fullness. Unlike traditional balloons, the <span className="font-semibold text-[#04ac9a]">Spatz3 system is adjustable</span>, allowing volume modifications during treatment for better results and comfort.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-[#04ac9a]">
              <h4 className="font-bold text-[#1e3a61] text-2xl mb-2">8–12 Months</h4>
              <p className="text-gray-600">The typical duration for this temporary procedure.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-[#1e3a61]">
              <h4 className="font-bold text-[#04ac9a] text-2xl mb-2">15–25% Loss</h4>
              <p className="text-gray-600">Average body weight loss with proper diet and exercise.</p>
            </div>
          </div>

          <p className="italic text-gray-600 border-l-4 border-[#04ac9a] pl-4">
            At <span className="font-bold text-[#1e3a61]">CosmoCure Health</span>, we specialize in the adjustable Spatz3 system to ensure your weight loss journey is both effective and comfortable.
          </p>
        </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center">
            <img
              src="https://i.pinimg.com/736x/19/b1/a5/19b1a528e02676483520004c62b9c1c3.jpg"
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
                  "4.00,000 - 5,00,000",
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
                <span style={{ color: brandColor }}>
             Spatz Balloon Treatment?

                </span>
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
                        <p className="text-gray-500 text-base lg:text-lg leading-relaxed font-medium">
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
          <div className="w-24 h-1.5 mx-auto mb-5 rounded-full" style={{ backgroundColor: brandColor }}></div>
        </div>
        <div className="w-full  flex justify-center py-16">
          <img src={pro}
               alt="Procedure" className="w-full max-w-screen-2xl mx-auto h-auto px-4 lg:px-20 object-contain" />
        </div>
      </section>

      {/* --- SECTION 6: RISKS AND COMPLICATIONS (Mobile Buttons + Zoom + No Jerk) --- */}
      <section className="py-5 lg:py-24 bg-white overflow-hidden w-full">
        <div className="max-w-[1600px] mx-auto px-4 lg:px-16">
          <div className="text-center mb-10 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
Causes of Obesity
            </h2>
            <div
              className="w-24 h-1.5 mx-auto rounded-full"
              style={{ backgroundColor: brandColor }}
            ></div>
          </div>

          <div className="relative group">
            {/* Navigation Buttons - Ab Mobile par bhi dikhenge */}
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

            {/* Scrollable Container with Snap-Padding to remove Jerk */}
            <div
              ref={scrollRef}
              className="flex overflow-x-auto gap-6 lg:gap-10 pb-8 no-scrollbar snap-x snap-mandatory scroll-smooth"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                scrollPadding: "0 24px", // Jerk fix karne ke liye
              }}
            >
              {[
      {
    id: "01",
    title: "Genetic Factors",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/10/Genetic-Factors.png",
    desc: "Family history plays a major role in influencing body weight and fat distribution. Understanding these traits at CosmoCure Health helps us create personalized weight management plans."
  },
  {
    id: "02",
    title: "Poor Dietary Habits",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/10/Poor-Dietary-Habits.png",
    desc: "High-calorie intake, frequent junk food consumption, and irregular eating patterns are leading drivers of weight gain in modern lifestyles."
  },
  {
    id: "03",
    title: "Sedentary Lifestyle",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/10/Sedentary-Lifestyle.png",
    desc: "A lack of physical activity prevents the body from burning enough energy, leading to surplus fat storage and significant weight gain over time."
  },
  {
    id: "04",
    title: "Hormonal Imbalance",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/10/Hormonal-Imbalance-1.png",
    desc: "Medical conditions like hypothyroidism or PCOS significantly affect metabolism, making it difficult for the body to manage weight naturally."
  },
  {
    id: "05",
    title: "Emotional Eating",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/10/Emotional-Eating.png",
    desc: "Stress, anxiety, and depression can lead to emotional overeating. Our experts at CosmoCure Health provide holistic support to address these behavioral patterns."
  },
  {
    id: "06",
    title: "Medical Conditions",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2025/10/Medical-Conditions-1.png",
    desc: "Certain medications or underlying metabolic disorders can contribute to obesity. Clinical intervention is often required to manage these complex cases effectively."
  }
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
                    <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-5">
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

      {/* --- SECTION: 7 TYPES OF LIPOSUCTION & CANDIDATE EVALUATION --- */}
      <section className="py-12 lg:py-20 bg-white px-5 md:px-10 w-full">
        <div className="max-w-[1600px] mx-auto">
          {/* Intro Note */}
          <p className="text-center text-[#1e3a61] mb-16 font-bold max-w-5xl mx-auto text-lg lg:text-xl leading-relaxed p-6 rounded-2xl bg-[#f0f9f9] border-2 border-dashed border-[#04ac9a]/30 italic shadow-sm">
            At <span style={{ color: "#04ac9a" }}>CosmoCure Health</span>, we
            take every precaution to ensure natural and sculpted results by
            employing the latest surgical techniques and providing personalised
            care for each patient.
          </p>

          {/* Flex container with items-stretch to force equal height */}
          <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-16">
            {/* Left Side: Specialized Liposuction Image */}
            <div className="lg:w-1/2 w-full flex">
              <div className="relative group w-full h-full">
                <div
                  className="absolute -inset-2 rounded-[40px] opacity-10 group-hover:opacity-25 transition-opacity duration-500"
                  style={{ backgroundColor: "#04ac9a" }}
                ></div>
                <img
                  src="https://i.pinimg.com/1200x/fe/89/e8/fe89e88b703520a3dc6f2786e8b49c6e.jpg"
                  className="relative w-full h-full object-cover rounded-[30px] shadow-2xl z-10 border-4 border-white min-h-[400px] lg:min-h-full"
                  alt="Liposuction Techniques"
                />
              </div>
            </div>

            {/* Right Side: Types & Candidates Content */}
            <div className="lg:w-1/2 w-full flex flex-col justify-between py-2">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
Diagnosis
                </h2>
                <div
                  className="w-20 h-1.5 mb-10 rounded-full"
                  style={{ backgroundColor: "#04ac9a" }}
                ></div>

                <div className="space-y-4">
                  {[
                    {
                      title: "Comprehensive BMI Assessment",
                      desc: "Evaluates obesity levels and eligibility.",
                    },
                    {
                      title: "Endoscopic Examination",
                      desc: "Ensures the stomach is healthy for balloon placement.",
                    },

                    {
                      title: "Blood Tests",
                      desc: "To assess overall health and rule out contraindications.",
                    },

                         {
                      title: "Consultation with Bariatric Expert",
                      desc: "Personalized treatment plan based on goals and health status.",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-5 rounded-xl shadow-sm border-l-[6px] transition-all duration-300 hover:translate-x-3 hover:shadow-md"
                      style={{ borderLeftColor: "#04ac9a" }}
                    >
                      <h4 className="text-[#1e3a61] font-bold text-lg">
                        {item.title}
                      </h4>
                      <p className="text-gray-600 text-base leading-snug mt-1">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Closing Consultation Note */}
              <div className="mt-8 p-6 rounded-2xl bg-[#f8fcfc] border-2 border-dashed border-[#04ac9a]/30">
                <p className="text-gray-600 leading-relaxed italic text-lg text-left">
                  During the consultation at{" "}
                  <span style={{ color: "#04ac9a", fontWeight: "bold" }}>
                    CosmoCure Health
                  </span>
                  , our specialists evaluate each patient's goals, skin
                  elasticity, and fat distribution to determine the best
                  technique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION:8 RECOVERY AFTER BREAST AUGMENTATION (Mobile Centered) --- */}
      <section className="py-12 lg:py-24 bg-white px-4 lg:px-20 w-full">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
Treatment Procedure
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
                title: "Endoscopic Placement",
                desc: "The deflated balloon is inserted through the mouth using an endoscope.",
              },
              {
                id: "02",
                title: "Balloon Inflation",
                desc: " Once positioned, it’s filled with sterile saline to occupy stomach space.",
              },
              {
                id: "03",
                title: "Periodic Adjustments",
                desc: "Balloon volume can be modified for comfort and effectiveness.",
              },
              {
                id: "04",
                title: "Removal After 8–12 Months",
                desc: " The balloon is deflated and removed endoscopically under medical supervision.",
              },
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

      {/* --- SECTION: 9 LONG TERM CARE AND MAINTENANCE (NORMAL DELIVERY) --- */}
      <section className="py-5 md:py-8 bg-[#f8fcfc] px-6 lg:px-20 w-full">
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
                  src="https://i.pinimg.com/736x/8a/4e/87/8a4e8778bb8df57d5ee5fab1363f36c6.jpg"
                  className="relative w-full max-w-[650px] rounded-2xl shadow-xl z-10 border-4 border-white"
                  alt="Postnatal Care"
                />
              </div>
            </div>

            {/* Right Side: Text Content */}
<div className="lg:w-1/2 w-full order-1 lg:order-2">
        <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-[#1e3a61] leading-tight">
          Recovery & <span className="text-[#04ac9a]">Aftercare</span>
        </h2>
        <div className="w-24 h-2 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>

        <div className="space-y-6 text-gray-700 text-lg lg:text-xl leading-relaxed text-left">
          <p className="flex items-start gap-3">
            <span className="text-[#04ac9a] font-bold">●</span>
            <span>Patients can <span className="font-bold text-[#1e3a61]">return home the same day</span> after the balloon placement procedure.</span>
          </p>
          
          <p className="flex items-start gap-3">
            <span className="text-[#04ac9a] font-bold">●</span>
            <span>Mild nausea or discomfort may occur initially and usually <span className="font-semibold">subsides within a few days</span>.</span>
          </p>

          <p className="bg-[#f0f9f9] p-6 rounded-2xl border-l-8" style={{ borderLeftColor: "#04ac9a" }}>
            A <span className="font-bold text-[#1e3a61]">customized diet plan</span>, proper hydration, and lifestyle coaching are key to maintaining your long-term results.
          </p>

          <p>
            At <span className="font-bold text-[#04ac9a]">CosmoCure Health</span>, our experts ensure continuous guidance, progress tracking, and long-term success for every patient undergoing Spatz balloon treatment.
          </p>
        </div>
      </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SpatzIntragastricBalloon;
