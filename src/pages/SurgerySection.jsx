import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, Grid } from 'swiper/modules';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/grid';

const SurgerySection = () => {
  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";

  const surgeries = [
    { title: "Breast Augmentation", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/1-2.png" },
    { title: "Blepharoplasty", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/2-1.png" },
    { title: "Prostate Surgery", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/28.png" },
    { title: "Cystoscopy", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/27.png" },
    { title: "Kidney Stone", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/26.png" },
    { title: "Cervical Cancer", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/24.png" },
    { title: "Oral Cancer", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/25.png" },
    { title: "Total Hip Replacement", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/21.png" },
    { title: "Total Knee Replacement", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/20.png" },
    { title: "Spine Surgery", img: "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/17.png" },
    { title: "Piles", img: "https://tahglobalhealthcare.com/wp-content/uploads/2025/11/Piles.png" },
    { title: "Anal Fistula", img: "https://tahglobalhealthcare.com/wp-content/uploads/2025/11/Anal-Fistula.png" },
  ];

  return (
    <section className="w-full bg-white py-16 overflow-hidden">
      {/* Container: max-w-full aur px-0/4 use karke unnecessary space remove kiya */}
      <div className="max-w-[1700px] mx-auto px-4 md:px-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-4 items-center">
          
          {/* LEFT: Illustrative Image (Balanced Scale) */}
          <div className="hidden lg:flex lg:w-[40%] justify-center">
            <img 
              src="https://i.pinimg.com/736x/6b/34/bd/6b34bdc9f69663408dcc0421a818de96.jpg" 
              alt="Surgery Illustration" 
              className="w-full max-w-[550px] h-auto object-contain drop-shadow-2xl rounded-2xl"
            />
          </div>

          {/* RIGHT: Content & Slider (Wide Layout) */}
          <div className="w-full lg:w-[60%] space-y-10">
            <div className="space-y-4 text-center lg:text-left">
              <div className="inline-block px-4 py-1.5 rounded-full bg-[#f0f9f9] border border-[#04ac9a]/20">
                <span className="text-[#04ac9a] font-black uppercase tracking-widest text-xs">
                  World-Class Surgeries
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#1e3a61] leading-[1.1] uppercase tracking-tighter">
                25+ Advanced Surgeries <br /> 
                <span className="text-[#04ac9a]">By Expert Doctors</span>
              </h2>
            </div>

            {/* Slider Container */}
            <div className="relative">
              <Swiper
                modules={[Navigation, Pagination, Autoplay, Grid]}
                spaceBetween={15}
                slidesPerView={2}
                grid={{ rows: 2, fill: 'row' }}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                navigation={{
                  nextEl: '.swiper-button-next-custom',
                  prevEl: '.swiper-button-prev-custom',
                }}
                breakpoints={{
                  640: { slidesPerView: 2, grid: { rows: 2 } },
                  1024: { slidesPerView: 3, grid: { rows: 2 } },
                  1440: { slidesPerView: 4, grid: { rows: 2 } },
                }}
                className="mySwiper !pb-4"
              >
                {surgeries.map((surgery, index) => (
                  <SwiperSlide key={index} className="!h-auto">
                    <div 
                      className="group/card bg-[#f8fcfc] border border-gray-100 rounded-[2rem] p-6 text-center transition-all duration-500 cursor-pointer h-full flex flex-col items-center justify-center shadow-sm hover:shadow-2xl hover:-translate-y-2"
                      style={{ '--hover-bg': brandTeal }}
                    >
                      {/* Icon Container: Fixed Hover Color Issue */}
                      <div className="w-20 h-20 mb-5 bg-white rounded-3xl p-4 shadow-sm flex items-center justify-center group-hover/card:bg-white transition-all duration-500">
                        <img 
                          src={surgery.img} 
                          alt={surgery.title} 
                          className="w-full h-full object-contain group-hover/card:scale-110 transition-transform duration-500"
                          /* Note: Removed invert/brightness filters that caused white-out */
                        />
                      </div>
                      
                      <h3 className="text-[#1e3a61] font-black text-sm md:text-base group-hover/card:text-[#04ac9a] transition-colors uppercase leading-tight tracking-tight">
                        {surgery.title}
                      </h3>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Navigation: Fixed Alignment */}
              <div className="flex gap-4 mt-10 justify-center lg:justify-start">
                <button className="swiper-button-prev-custom w-14 h-14 rounded-2xl border-2 border-[#1e3a61] flex items-center justify-center text-[#1e3a61] hover:bg-[#1e3a61] hover:text-white transition-all shadow-lg active:scale-90">
                  <ArrowLeft size={24} />
                </button>
                <button className="swiper-button-next-custom w-14 h-14 rounded-2xl border-2 border-[#1e3a61] flex items-center justify-center text-[#1e3a61] hover:bg-[#1e3a61] hover:text-white transition-all shadow-lg active:scale-90">
                  <ArrowRight size={24} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SurgerySection;