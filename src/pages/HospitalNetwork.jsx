import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import 'swiper/css';

const HospitalNetwork = () => {
  const logos = [
    "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/4.png",
    "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/3.png",
    "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/7.png",
    "https://tahglobalhealthcare.com/wp-content/uploads/2024/12/6.png",
  ];

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-black text-[#1e2939] uppercase tracking-tight">
            Our Hospital <span className="text-[#65d383]">Network</span>
          </h2>
        </div>

        <div className="relative px-12 group">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={40}
            slidesPerView={2}
            loop={true}
            autoplay={{ delay: 2000 }}
            navigation={{ nextEl: '.next-logo', prevEl: '.prev-logo' }}
            breakpoints={{
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="flex items-center"
          >
            {logos.map((logo, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white border border-gray-100 shadow-md rounded-[40px] p-6 h-28 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:shadow-lg hover:border-[#65d383]/30">
                  <img src={logo} alt="Hospital Logo" className="max-h-full max-w-full object-contain" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows */}
          <button className="prev-logo absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e2939] text-white flex items-center justify-center hover:bg-[#65d383] transition-all z-10 shadow-lg">
            <ArrowLeft size={18} />
          </button>
          <button className="next-logo absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e2939] text-white flex items-center justify-center hover:bg-[#65d383] transition-all z-10 shadow-lg">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HospitalNetwork;