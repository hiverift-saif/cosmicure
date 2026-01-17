import React from 'react';
import { Target, Eye, Users } from 'lucide-react';
import men from "../assets/men.JPG"

const AboutUs = () => {
  const brandColor = "#04ac9a";
  const darkBlue = "#1e3a61";

  const coreValues = [
    {
      title: "Excellence in Care",
      desc: "We are committed to delivering high-quality healthcare services by implementing the best practices and ensuring consistent outcomes for patients.",
      icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/core1.png"
    },
    {
      title: "Innovation & Technology",
      desc: "We leverage cutting-edge technology and innovative clinical solutions to streamline hospital efficiency and improve patient outcomes.",
      icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/core2.png"
    },
    {
      title: "Affordability & Accessibility",
      desc: "We work to ensure that high-quality healthcare is affordable and accessible to everyone, regardless of their socio-economic background.",
      icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/core3.png"
    },
    {
      title: "Continuous Improvement",
      desc: "We foster a culture of continuous learning and improvement, encouraging hospitals and staff to consistently enhance their skills.",
      icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/core4.png"
    },
    {
      title: "Integrity & Transparency",
      desc: "Honesty and openness are at the heart of our operations. We provide transparent pricing, clear communication, and a trustworthy journey.",
      icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/core5.png"
    }
  ];

  return (
    <div className="w-full bg-white font-sans text-[#1e3a61] overflow-x-hidden">
      
      {/* --- SECTION 1: HERO BANNER --- */}
      <section className="relative w-full bg-[#f8fcfc] py-12 lg:py-32">
        <div className="max-w-[1680px] mx-auto px-6 lg:px-20 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="lg:w-1/2 text-left order-2 lg:order-1">
              <span className="inline-block px-4 py-1 rounded-full bg-[#04ac9a]/10 text-[#04ac9a] font-bold text-sm mb-4 uppercase tracking-wider">
                Established Excellence
              </span>
              <h1 className="text-4xl lg:text-7xl font-extrabold mb-4 lg:mb-6 leading-tight">
                About <span style={{ color: brandColor }}>CosmoCure Health</span>
              </h1>
              <p className="text-gray-600 text-lg lg:text-xl leading-relaxed max-w-lg mb-4 lg:mb-8">
                Revolutionizing the healthcare landscape by offering standardized, affordable, and high-quality care across the globe.
              </p>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <div className="relative group">
                <div className="absolute -inset-4 bg-[#04ac9a]/10 rounded-[40px] blur-2xl"></div>
                <img 
                  src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/about-banner.jpg" 
                  alt="About Banner" 
                  className="relative rounded-3xl shadow-2xl border-4 lg:border-8 border-white w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: OUR STORY --- */}
      <section className="py-12 lg:py-24 bg-white">
        <div className="max-w-[1680px] mx-auto px-6 lg:px-20">
          <div className="bg-white rounded-3xl lg:rounded-[40px] shadow-lg lg:shadow-sm overflow-hidden border border-[#04ac9a]/10 transition-all duration-500 hover:shadow-xl">
            <div className="flex flex-col lg:flex-row items-stretch">
              <div className="lg:w-1/2 relative overflow-hidden h-[300px] lg:h-auto">
                <img 
                  src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/story.jpg" 
                  className="w-full h-full object-cover" 
                  alt="Our Story" 
                />
                <div className="absolute bottom-4 right-4 lg:bottom-6 lg:right-6 bg-[#04ac9a] text-white px-4 py-2 lg:px-8 lg:py-5 rounded-xl lg:rounded-2xl shadow-lg text-center">
                  <p className="text-2xl lg:text-4xl font-black">10+</p>
                  <p className="text-[10px] lg:text-xs font-bold uppercase tracking-widest">Years of Impact</p>
                </div>
              </div>
              <div className="lg:w-1/2 p-6 lg:p-16 text-left flex flex-col justify-center">
                <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                  Our <span style={{ color: brandColor }}>Story</span>
                </h2>
                <div className="w-16 h-1.5 rounded-full mb-6" style={{ backgroundColor: brandColor }}></div>
                <p className="text-gray-700 text-base lg:text-lg leading-relaxed mb-4 font-medium">
                  At <strong>CosmoCure Health</strong>, we are partners in progress, working to improve patient outcomes and streamline hospital efficiency.
                </p>
                <p className="text-gray-500 text-base lg:text-lg leading-relaxed">
                  Formed by specialists in Healthcare Management, Finance, and Technology, we address critical challenges to ensure healthcare is a promise of better health for all.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: MISSION & VISION --- */}
      <section className="py-12 lg:py-24 bg-[#f8fcfc]">
        <div className="max-w-[1680px] mx-auto px-6 lg:px-20 space-y-12 lg:space-y-16">
          {/* Mission */}
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20 bg-white p-6 lg:p-12 rounded-3xl lg:rounded-[40px] shadow-sm border border-[#04ac9a]/10">
            <div className="lg:w-1/2 text-left">
              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg" style={{ backgroundColor: brandColor, color: 'white' }}>
                <Target size={28} />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Our <span style={{ color: brandColor }}>Mission</span></h3>
              <p className="text-gray-600 text-base lg:text-xl leading-relaxed">
                To standardize and optimize healthcare across small and medium-sized hospitals, making top-tier medical care <b>accessible, affordable, and reliable</b> for everyone through best practices.
              </p>
            </div>
            <div className="lg:w-1/2 w-full">
              <img src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/mission.jpg" className="rounded-2xl shadow-lg w-full h-[250px] lg:h-auto object-cover" alt="Mission" />
            </div>
          </div>

          {/* Vision */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-20 bg-white p-6 lg:p-12 rounded-3xl lg:rounded-[40px] shadow-sm border border-[#04ac9a]/10">
            <div className="lg:w-1/2 text-left">
              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg" style={{ backgroundColor: darkBlue, color: 'white' }}>
                <Eye size={28} />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1e3a61]">Our <span style={{ color: brandColor }}>Vision</span></h3>
              <p className="text-gray-600 text-base lg:text-xl leading-relaxed">
                To create a world where healthcare is <b>standardized, transparent, and equitable</b>, ensuring that every hospital delivers the same high-quality care and eliminates disparities.
              </p>
            </div>
            <div className="lg:w-1/2 w-full">
              <img src="https://tahglobalhealthcare.com/wp-content/uploads/2024/12/vision.jpg" className="rounded-2xl shadow-lg w-full h-[250px] lg:h-auto object-cover" alt="Vision" />
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 4: CORE VALUES --- */}
      <section className="py-12 lg:py-24 bg-white">
        <div className="max-w-[1680px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            <div className="flex flex-col justify-center text-left p-2">
              <h2 className="text-3xl lg:text-5xl font-extrabold text-[#1e3a61] mb-4">
                Core <span style={{ color: brandColor }}>Values</span>
              </h2>
              <p className="text-[#1e3a61] font-bold text-base lg:text-xl leading-relaxed opacity-90 italic">
                At <span style={{ color: brandColor }}>CosmoCure Health</span>, we are guided by a set of core values that shape everything we do:
              </p>
              <div className="w-20 h-1.5 mt-6 rounded-full" style={{ backgroundColor: brandColor }}></div>
            </div>

            {coreValues.map((card, idx) => (
              <div 
                key={idx} 
                className="group bg-[#f8fcfc] p-8 lg:p-10 rounded-[40px] border-2 border-transparent transition-all duration-500 hover:border-[#04ac9a]/30 hover:shadow-2xl hover:-translate-y-2 flex flex-col items-start"
              >
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <img src={card.icon} alt={card.title} className="w-10 h-10 object-contain" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold mb-3 text-[#1e3a61] group-hover:text-[#04ac9a] transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-500 text-sm lg:text-lg leading-relaxed font-medium">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* --- SECTION 5: DIRECTOR PROFILE (Vikas Kumar) --- */}
<section className="py-16 lg:py-28 bg-[#f8fcfc]">
  <div className="max-w-[1680px] mx-auto px-6 lg:px-20">
    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
      
      {/* Image Container with Decorative Border */}
      <div className="lg:w-2/5 relative">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-[#04ac9a] rounded-3xl lg:rounded-[40px] translate-x-4 translate-y-4 lg:translate-x-6 lg:translate-y-6 -z-10"></div>
        <div className="overflow-hidden rounded-3xl lg:rounded-[40px] shadow-2xl">
          <img 
            src={men} 
            className="w-full h-[450px] lg:h-[650px] object-cover object-top hover:scale-105 transition-transform duration-700" 
            alt="Vikas Kumar - Director CosmoCure Health" 
          />
        </div>
      </div>

      {/* Text Content Container */}
      <div className="lg:w-3/5 text-left">
        <span className="text-[#04ac9a] font-black tracking-widest uppercase text-xs lg:text-sm mb-4 block">
          About the Director –
        </span>
        <h2 className="text-4xl lg:text-6xl font-extrabold text-[#1e3a61] mb-2 tracking-tight">
          Vikas Kumar
        </h2>
        <p className="text-xl lg:text-2xl font-bold mb-8 italic" style={{ color: brandColor }}>
          Founder & Director
        </p>
        
        <div className="space-y-6 text-gray-600 text-base lg:text-lg leading-relaxed">
          <p className="font-medium text-[#1e3a61]">
            Mr. Vikas Kumar is the Director of the organization, bringing with him <strong>over 9 years of diverse professional experience</strong> across sales, marketing, and the medical healthcare sector.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white rounded-2xl shadow-sm border-l-4 border-[#04ac9a]">
              <h4 className="font-bold text-[#1e3a61] mb-2">Sales & Marketing (6 Years)</h4>
              <p className="text-sm">Expertise in business development, strategic planning, and driving sustainable brand growth.</p>
            </div>
            <div className="p-5 bg-white rounded-2xl shadow-sm border-l-4 border-[#04ac9a]">
              <h4 className="font-bold text-[#1e3a61] mb-2">Medical Expertise (3 Years)</h4>
              <p className="text-sm">Deep understanding of healthcare systems, patient-centric services, and wellness solutions.</p>
            </div>
          </div>

          <p>
            For the <strong>past 2 years</strong>, Mr. Vikas Kumar has been actively leading and managing the organization, overseeing operations, strategy, and service quality. His leadership focuses on integrating medical knowledge with modern operational strategies.
          </p>

          {/* Premium Highlight Box */}
          <div className="p-6 lg:p-8 bg-white rounded-3xl border-l-[8px] italic shadow-md mt-8" style={{ borderLeftColor: brandColor }}>
            <p className="text-[#1e3a61] font-semibold">
              "Under his direction, the organization continues to grow with a strong emphasis on professional ethics, customer satisfaction, and long-term wellness outcomes."
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* --- SECTION 6: CTA --- */}
      {/* <section className="py-16 bg-[#1e3a61] text-white text-center">
        <div className="max-w-[1680px] mx-auto px-6">
          <Users size={48} className="mx-auto mb-6 text-[#04ac9a] opacity-80" />
          <h2 className="text-3xl lg:text-5xl font-bold mb-8">Ready to transform healthcare with us?</h2>
          <button 
            className="px-10 py-4 lg:px-12 lg:py-5 rounded-2xl font-bold text-lg lg:text-xl transition-all shadow-xl hover:scale-105 active:scale-95"
            style={{ backgroundColor: brandColor }}
          >
            Partner With Us
          </button>
        </div>
      </section> */}

    </div>
  );
};

export default AboutUs;