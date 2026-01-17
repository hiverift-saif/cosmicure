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



const SpineSurgery = () => {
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
    { icon: <Clock size={26} />, text: "1 to 6 Hours Procedure" },
    { icon: <ShieldCheck size={26} />, text: "Complete Insurance Assistance" },
    { icon: <Truck size={26} />, text: "Free Pick Up & Drop" },
    { icon: <CreditCard size={26} />, text: "No Cost EMI" },
    { icon: <Wallet size={26} />, text: "Cashless Treatment Journey" },
  ];

  const whyConsider = [
    {
      id: "01",
      title: "Chronic Pain Relief",
      desc: "Persistent back, neck, or radiating pain that does not respond to conservative treatments may indicate the need for surgical intervention.",
    },
    {
      id: "02",
      title: "Neurological Symptoms",
      desc: "Weakness, numbness, or tingling in the arms or legs caused by nerve compression can be effectively addressed through surgery.",
    },
    {
      id: "03",
      title: "Spinal Instability",
      desc: " Conditions such as spondylolisthesis, where one vertebra slips over another, may require stabilization through spinal fusion.",
    },
    {
      id: "04",
      title: "Spinal Deformities",
      desc: "Abnormalities like scoliosis or kyphosis can impact posture and function, often necessitating surgical correction.",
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
            src="https://i.pinimg.com/736x/09/d0/b0/09d0b0e278106e48e7cd15c3f94903d8.jpg"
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
          Spine 

                <br className="hidden lg:block" />
                <span style={{ color: "#04ac9a" }}>surgery</span>
              </h1>

              <div className="space-y-6 text-gray-700 text-lg lg:text-xl leading-relaxed">
                <p>
                  The{" "}
                  <span className="font-bold text-[#1e3a61]">
                   Spine surgery
{" "}
                  </span>{" "}
                 encompasses a variety of surgical procedures aimed at addressing issues related to the spine, including the vertebrae, intervertebral discs, ligaments, and nerves.
                </p>

              
              </div>
              <p></p>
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
            {/* Heading with Deep Navy (#1e3a61) and Secondary Teal (#12b1a0) */}
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-[#1e3a61]">
              What is <span className="text-[#12b1a0]"> Spine surgery?</span>
            </h2>

            {/* Theme Divider with Primary Teal (#04ac9a) */}
            <div
              className="w-20 h-1.5 rounded-full mb-8"
              style={{ backgroundColor: "#04ac9a" }}
            ></div>

            {/* Content Section */}
            <div className="space-y-6 text-gray-700 text-lg lg:text-xl leading-relaxed">
              <p>
                <span className="font-bold text-[#1e3a61]">Spine surgery</span>{" "}
 is a medical procedure performed to treat various conditions affecting the spine, such as herniated discs, spinal stenosis, scoliosis, or degenerative disc disease. The goal of spine surgery is to relieve pain, improve mobility, and restore function. Procedures can range from minimally invasive techniques, such as microdiscectomy or spinal fusion, to more complex surgeries, depending on the condition and severity.              </p>

             
             

              {/* Branded Footer with Border Accent (#04ac9a) */}
              <p className="italic text-gray-600 border-l-4 border-[#04ac9a] pl-4">
                At{" "}
                <span className="font-bold text-[#1e3a61]">
                  CosmoCure Health
                </span>
                , we provide advanced cryopreservation technology and expert
                care to ensure your future family planning is safe and
                successful.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full flex justify-center">
            <img
              src="https://i.pinimg.com/1200x/49/91/c5/4991c5dc65f51e4db90f53d2f1c50f66.jpg"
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
                  "1,20,000 - 3,00,000",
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
                <span style={{ color: brandColor }}>Spine Surgery?</span>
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
    title: "Infection",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/2-17.jpg",
    desc: "Surgical site infections can occur, requiring antibiotics or additional treatment. At CosmoCure Health, we follow strict sterile protocols and provide detailed wound care instructions to minimize this risk."
  },
  {
    id: "02",
    title: "Bleeding",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/4-14.jpg",
    desc: "While some bleeding is normal during surgery, excessive bleeding may require blood transfusions. Our surgical team uses advanced minimally invasive techniques to reduce intraoperative blood loss."
  },
  {
    id: "03",
    title: "Nerve Damage",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/4-14.jpg",
    desc: "Rarely, spine surgery can cause weakness or numbness in the limbs due to nerve irritation. We utilize real-time intraoperative nerve monitoring to ensure maximum safety during your procedure."
  },
  {
    id: "04",
    title: "Blood Clots",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/1-16.jpg",
    desc: "The risk of deep vein thrombosis (DVT) increases post-surgery. We encourage early mobilization and provide compression therapy to help maintain healthy circulation."
  },
  {
    id: "05",
    title: "Recurrence of Symptoms",
    src: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/2-17.jpg",
    desc: "In some cases, symptoms may return over time. Our experts provide comprehensive post-operative physical therapy plans to strengthen the spine and prevent symptom recurrence."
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
                  src="https://i.pinimg.com/736x/91/6f/85/916f85450f538a3e4ed367937c4d644b.jpg"
                  className="relative w-full h-full object-cover rounded-[30px] shadow-2xl z-10 border-4 border-white min-h-[400px] lg:min-h-full"
                  alt="Liposuction Techniques"
                />
              </div>
            </div>

            {/* Right Side: Types & Candidates Content */}
            <div className="lg:w-1/2 w-full flex flex-col justify-between py-2">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">
Types Of Spine Surgeries
                </h2>
                <div
                  className="w-20 h-1.5 mb-10 rounded-full"
                  style={{ backgroundColor: "#04ac9a" }}
                ></div>

                <div className="space-y-4">
                  {[
                    {
                      title: "Discectomy",
                      desc: "Removal of herniated or degenerated discs that are pressing on spinal nerves, causing pain, weakness, or numbness.",
                    },
                    {
                      title: "Laminectomy",
                      desc: "Removal of a portion of the vertebra called the lamina to relieve pressure on the spinal cord or nerves.",
                    },

                    {
                      title: "Spinal Fusion",
                      desc: "A procedure that involves joining two or more vertebrae together to stabilize the spine and prevent movement.",
                    },

                    {
                      title: "Vertebroplasty / Kyphoplasty",
                      desc: "Minimally invasive procedures used to treat vertebral compression fractures by injecting bone cement into the fractured vertebra to restore height and relieve pain.",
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
                title: "Hospital Stay",
                desc: "Depending on the type of spine surgery, patients may stay in the hospital for one to several days for monitoring and pain management.",
              },
              {
                id: "02",
                title: "Pain Management",
                desc: "Pain medication will be prescribed to manage discomfort. It is important for patients to communicate openly with their healthcare team about their pain levels and any side effects of medications.",
              },
              {
                id: "03",
                title: "Physical Therapy",
                desc: "Rehabilitation is often an integral part of recovery. Physical therapy may begin soon after surgery to strengthen muscles, improve mobility, and facilitate healing. Therapists may teach patients safe ways to perform daily activities during recovery.",
              },
              {
                id: "04",
                title: "Wound Care",
                desc: " Keeping the incision clean and dry is essential to prevent infection. Patients will receive instructions on how to care for the surgical site and when to schedule follow-up appointments.",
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
                  src="https://i.pinimg.com/736x/69/ee/79/69ee7943142491cb564d18b56e9d25d4.jpg"
                  className="relative w-full max-w-[650px] rounded-2xl shadow-xl z-10 border-4 border-white"
                  alt="Postnatal Care"
                />
              </div>
            </div>
{/* Right Column: Maintenance Content */}
      <div className="lg:w-1/2 w-full order-1 lg:order-2">
        <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-[#1e3a61] leading-tight">
          Long-Term Care & <span className="text-[#12b1a0]">Maintenance</span>
        </h2>
        {/* Teal Divider */}
        <div className="w-24 h-2 mb-10 rounded-full" style={{ backgroundColor: "#04ac9a" }}></div>

        <div className="space-y-6 text-gray-700 text-lg lg:text-xl leading-relaxed text-left">
          <p className="font-semibold text-[#1e3a61]">
            After recovering from spine surgery, maintaining a healthy lifestyle and attending regular follow-up appointments is crucial for long-term spine health.
          </p>
          
          <p>
            Patients are encouraged to engage in <span className="text-[#12b1a0] font-medium">low-impact exercises</span> like walking, swimming, or yoga to strengthen back muscles and improve flexibility. 
          </p>

          <p>
            Maintaining a healthy weight is vital as it reduces stress on the spine. Practicing good posture while sitting, standing, and lifting helps prevent future strain.
          </p>

          {/* Branded Highlight Box */}
          <div className="bg-[#f0f9f9] p-6 rounded-2xl border-l-8 shadow-sm" style={{ borderLeftColor: "#04ac9a" }}>
            <p className="italic">
              At <span className="font-bold text-[#1e3a61]">CosmoCure Health</span>, regular check-ups with our spine specialists ensure your recovery progress is monitored and any emerging concerns are addressed promptly for lasting relief.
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

export default SpineSurgery;
