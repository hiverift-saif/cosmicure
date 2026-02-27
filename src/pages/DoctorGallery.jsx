import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/free-mode";

// Images import
import dr1 from "../assets/dr1.jpeg";
import dr2 from "../assets/dr2.jpeg";
import dr3 from "../assets/dr3.jpeg";
import dr4 from "../assets/dr4.jpeg";
import dr5 from "../assets/dr5.jpeg";
import dr6 from "../assets/dr6.jpeg";
import dr7 from "../assets/dr7.jpeg";
import dr8 from "../assets/dr8.jpeg";
import dr9 from "../assets/dr9.jpeg";
import dr10 from "../assets/dr10.jpeg";
import dr11 from "../assets/dr11.jpeg";
import dr12 from "../assets/dr12.jpeg";
import dr13 from "../assets/dr13.jpeg";
import dr14 from "../assets/dr14.jpeg";
import dr15 from "../assets/dr15.jpeg";
import dr16 from "../assets/dr16.jpeg";

const DoctorCarousel = () => {
  const doctors = [
    // { id: 1, img: dr1, name: "Dr. Specialist 1" },
    { id: 2, img: dr2, name: "Dr. Specialist 2" },
    { id: 3, img: dr3, name: "Dr. Specialist 3" },
    { id: 4, img: dr4, name: "Dr. Specialist 4" },
    { id: 5, img: dr5, name: "Dr. Specialist 5" },
    { id: 6, img: dr6, name: "Dr. Specialist 6" },
    { id: 7, img: dr7, name: "Dr. Specialist 7" },
    { id: 8, img: dr8, name: "Dr. Specialist 8" },
    { id: 9, img: dr9, name: "Dr. Specialist 9" },
    { id: 10, img: dr10, name: "Dr. Specialist 10" },
    { id: 11, img: dr11, name: "Dr. Specialist 11" },
    { id: 12, img: dr12, name: "Dr. Specialist 12" },
    { id: 13, img: dr13, name: "Dr. Specialist 13" },
    { id: 14, img: dr14, name: "Dr. Specialist 14" },
    { id: 15, img: dr15, name: "Dr. Specialist 15" },
    { id: 16, img: dr16, name: "Dr. Specialist 16" },
  ];

  const darkNavy = "#1e3a61";
  const brandTeal = "#04ac9a";

  return (
    <section className="w-full py-16 md:pt-24 bg-white overflow-hidden">
      <div className="max-w-[1900px] mx-auto px-4 md:px-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter"
            style={{ color: darkNavy }}
          >
            Meet Our <span style={{ color: brandTeal }}>Expert Team</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="h-[2px] w-12 bg-[#04ac9a]"></div>
            <p className="text-gray-400 font-black uppercase text-[10px] md:text-xs tracking-[0.4em]">
              CosmoCure Medical Professionals
            </p>
            <div className="h-[2px] w-12 bg-[#04ac9a]"></div>
          </div>
        </div>

        {/* --- INFINITE MARQUEE CAROUSEL --- */}
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView={2}
          spaceBetween={20}
          loop={true}
          freeMode={true}
          speed={4000} // Speed for smooth continuous flow
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 3, spaceBetween: 25 },
            1024: { slidesPerView: 4, spaceBetween: 30 },
            1440: { slidesPerView: 5, spaceBetween: 40 },
            1800: { slidesPerView: 6, spaceBetween: 40 },
          }}
          className="doctor-swiper"
        >
          {doctors.map((dr) => (
            <SwiperSlide key={dr.id}>
              <div className="group relative bg-white  overflow-hidden transition-all duration-500 hover:-translate-y-3">
                {/* Image Wrap */}
                <div className="aspect-[4/5] overflow-hidden bg-[#f8fcfc] rounded-2xlnav  border border-gray-100 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={dr.img}
                    alt={dr.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a61]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Info Container */}
                <div className="pt-6 pb-2 text-center">
                  <h4
                    className="text-base md:text-lg font-black uppercase tracking-tight transition-colors duration-300 group-hover:text-[#04ac9a]"
                    style={{ color: darkNavy }}
                  >
                    {dr.name}
                  </h4>
                  <p className="text-[10px] font-bold text-[#04ac9a] uppercase tracking-widest mt-1 opacity-80">
                    CosmoCure Specialist
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

      {/* Adding Custom CSS for Linear Motion */}
      <style jsx global>{`
        .doctor-swiper .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>
    </section>
  );
};

export default DoctorCarousel;