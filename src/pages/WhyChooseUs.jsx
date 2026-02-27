import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { ArrowLeft, ArrowRight, ArrowRightCircle } from 'lucide-react';
import { useModal } from '../components/ModalContext';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const WhyChooseUs = () => {
  const { openModal } = useModal();

  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
  const lightBg = "#f8fcfc";

const reasons = [
  {
    title: "Standardised Healthcare",
    text: "We ensure consistent and reliable healthcare services across all partnered hospitals by following standardized clinical protocols and quality care practices.",
    icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/why-icon1.png"
  },
  {
    title: "Holistic Post-Treatment",
    text: "Our care continues even after treatment, with complete post-recovery support including follow-ups, guidance, and personalized rehabilitation plans.",
    icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/why-icon2.png"
  },
  {
    title: "Transparent Costs",
    text: "We maintain full pricing transparency by working directly with hospitals and providers, ensuring fair, clear, and unbiased healthcare costs.",
    icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/why-icon3.png"
  },
  {
    title: "Expert Medical Care",
    text: "Our network includes experienced medical professionals using advanced technology to deliver high-quality treatment and trusted healthcare outcomes.",
    icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/why-icon4.png"
  },
  {
    title: "Assisted Journey",
    text: "From initial consultation to hospital admission and travel assistance, our dedicated coordinators guide you smoothly through every step of your healthcare journey.",
    icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/why-icon5.png"
  },
  {
    title: "International Care",
    text: "We support international patients with seamless access to top-quality healthcare in India, ensuring transparency, comfort, and equal pricing standards.",
    icon: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/international.png"
  }
];

  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden" style={{ backgroundColor: darkNavy }}>
      {/* Wave Background Overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none bg-bottom bg-no-repeat bg-cover"
        style={{ backgroundImage: `url('https://tahglobalhealthcare.com/wp-content/uploads/2024/12/wave-shape.png')` }}
      ></div>

      <div className="max-w-[1900px] mx-auto px-4 md:px-10 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none mb-4">
              Why <span style={{ color: brandTeal }}>Cosmo Cure Health ?</span>
            </h2>
            <p className="text-white/70 text-lg md:text-xl font-bold uppercase tracking-wide">
              We don’t just care for your health. <span style={{ color: brandTeal }}>We care for you!</span>
            </p>
          </div>

          {/* Navigation Arrows - Integrated in Header for cleaner look */}
          <div className="flex gap-3">
            <button className="why-prev w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#1e3a61] transition-all border border-white/20 active:scale-90">
              <ArrowLeft size={24} />
            </button>
            <button className="why-next w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#1e3a61] transition-all border border-white/20 active:scale-90">
              <ArrowRight size={24} />
            </button>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            navigation={{
              nextEl: '.why-next',
              prevEl: '.why-prev',
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1440: { slidesPerView: 4 }, // Default 4 cards on desktop
            }}
            className="!pb-10"
          >
            {reasons.map((item, index) => (
              <SwiperSlide key={index} className="h-auto">
                <div 
                  className="bg-white h-full min-h-[340px] p-8 rounded-[2.5rem] flex flex-col items-start gap-6 shadow-2xl transition-all duration-500 border-b-[12px] border-transparent hover:-translate-y-4 group/card"
                  style={{ borderBottomColor: brandTeal }}
                >
                  <div 
                    className="w-20 h-20 rounded-3xl flex items-center justify-center p-4 transition-all duration-500 group-hover/card:rotate-12 shadow-sm"
                    style={{ backgroundColor: lightBg }}
                  >
                    <img src={item.icon} alt={item.title} className="w-full h-full object-contain" />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-[#1e3a61] text-xl font-black uppercase leading-tight tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed font-bold italic">
                      {item.text}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Bottom CTA Button */}
        {/* <div className="mt-12 text-center">
          <button 
            onClick={openModal}
           className="
    inline-flex items-center justify-center 
    gap-2 md:gap-3 
    text-white 
    px-6 py-3 md:px-10 md:py-5 
    rounded-full font-black 
    text-sm md:text-lg lg:text-xl 
    transition-all hover:opacity-90 hover:-translate-y-2 
    uppercase shadow-2xl active:scale-95 w-auto
  "
            style={{ backgroundColor: brandTeal }}
          >
            <span>Book Your Free Consultation</span>
            <ArrowRightCircle className="w-6 h-6" />
          </button>
        </div> */}




      </div>
    </section>
  );
};

export default WhyChooseUs;