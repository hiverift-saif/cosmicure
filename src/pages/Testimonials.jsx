import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import { Star, ArrowLeft, ArrowRight, Quote } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Testimonials = () => {
  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";

  const reviews = [
    {
      name: "Garvit Shrivastav",
      rating: 5,
      text: "I was suffering from a bad knee. Thanks to TAH Global Healthcare’s total knee replacement I am back to my daily routine, pain-free."
    },
    {
      name: "Riya Patel",
      rating: 5,
      text: "I went to TAH for my breast augmentation. I am happy with the results. The coordination was very smooth and professional."
    },
    {
      name: "Vedika Pandey",
      rating: 5,
      text: "The cashless treatment journey and pick-and-drop service were a lifesaver. I couldn't have asked for any better service in India."
    },
    {
      name: "Gaurav Sinha",
      rating: 5,
      text: "I was suffering from back pain and ankle pain. I searched for an Orthopaedic Doctor and came across TAH Global Healthcare."
    },
    {
      name: "Anjali Sharma",
      rating: 5,
      text: "Expert doctors and very supportive staff. The entire process from consultation to surgery was seamless."
    }
  ];

  return (
    <section className="relative w-full bg-white py-16 md:py-24 overflow-hidden">
      {/* Wide Container */}
      <div className="max-w-[1750px] mx-auto px-4 md:px-10 relative z-10 w-full">
        
        {/* Header Section with Navigation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none" style={{ color: darkNavy }}>
              Patient <span style={{ color: brandTeal }}>Stories</span>
            </h2>
            <p className="font-bold uppercase text-sm md:text-base tracking-widest text-gray-400">
              What Our Patients Say About Our Medical Treatments
            </p>
          </div>

          {/* Custom Navigation Arrows */}
          <div className="flex gap-3">
            <button className="review-prev w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all shadow-lg active:scale-90" 
                    style={{ borderColor: darkNavy, color: darkNavy }}>
              <ArrowLeft size={24} />
            </button>
            <button className="review-next w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all shadow-lg active:scale-90"
                    style={{ backgroundColor: darkNavy, borderColor: darkNavy, color: '#fff' }}>
              <ArrowRight size={24} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            navigation={{
              nextEl: '.review-next',
              prevEl: '.review-prev',
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1440: { slidesPerView: 4 }, // Default 4 cards on desktop
            }}
            className="!pb-4"
          >
            {reviews.map((item, index) => (
              <SwiperSlide key={index} className="h-auto">
                {/* Premium Dark Card */}
                <div className="h-full min-h-[300px] p-8 rounded-[2.5rem] shadow-2xl flex flex-col justify-between transition-all duration-500 border-b-[12px] hover:-translate-y-4 group"
                     style={{ backgroundColor: darkNavy, borderBottomColor: brandTeal }}>
                  
                  <div className="space-y-6">
                    <Quote size={40} style={{ color: brandTeal }} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                    
                    <p className="text-gray-300 text-lg leading-relaxed font-medium italic">
                      "{item.text}"
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-6">
                    <h3 className="text-white text-xl font-black uppercase tracking-tight mb-2">
                      {item.name}
                    </h3>
                    {/* Rating Stars */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          fill={i < item.rating ? brandTeal : "none"} 
                          style={{ color: i < item.rating ? brandTeal : "#4b5563" }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;