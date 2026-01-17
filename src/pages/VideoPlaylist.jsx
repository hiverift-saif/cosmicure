import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Play, ChevronLeft, ChevronRight, Youtube, X } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const VideoSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
  const lightBg = "#f8fcfc";

  const videos = [
    {
      title: "Commando Surgery Success Story | Patient Review",
      author: "TAH Global Official",
      date: "Dec 31, 2025",
      thumbnail: "https://i.ytimg.com/vi/LZlW6JjkHpk/hqdefault.jpg",
      id: "LZlW6JjkHpk"
    },
    {
      title: "Honest Rhinoplasty Patient Experience Share",
      author: "TAH Global Official",
      date: "Dec 27, 2025",
      thumbnail: "https://i.ytimg.com/vi/_49MVBCBdOQ/hqdefault.jpg",
      id: "_49MVBCBdOQ"
    },
    {
      title: "Managing ICU Emergencies & Financial Stress",
      author: "TAH Global Official",
      date: "Dec 24, 2025",
      thumbnail: "https://i.ytimg.com/vi/NrxpmwgbkqY/hqdefault.jpg",
      id: "NrxpmwgbkqY"
    },
    {
      title: "Dr. Radhika Agrawal on Essential Women's Health",
      author: "TAH Global Official",
      date: "Dec 10, 2025",
      thumbnail: "https://i.ytimg.com/vi/fJXzxEzddkQ/hqdefault.jpg",
      id: "fJXzxEzddkQ"
    }
  ];

  return (
    <section className="relative w-full py-16 overflow-hidden" style={{ backgroundColor: lightBg }}>
      {/* Wave Overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none bg-bottom bg-no-repeat bg-cover"
        style={{ backgroundImage: `url('https://tahglobalhealthcare.com/wp-content/uploads/2024/12/wave-shape.png')` }}
      ></div>

      {/* Wide Container - Space remove kiya gaya hai */}
      <div className="max-w-[1750px] mx-auto px-4 md:px-10 relative z-10 w-full">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none" style={{ color: darkNavy }}>
              Video <span style={{ color: brandTeal }}>Gallery</span>
            </h2>
            <p className="font-bold uppercase text-xs md:text-sm tracking-[0.2em] text-gray-400">
              Watch Our Success Stories & Expert Insights
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button className="video-prev w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all shadow-lg active:scale-90" 
                    style={{ borderColor: darkNavy, color: darkNavy }}>
              <ChevronLeft size={24} />
            </button>
            <button className="video-next w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all shadow-lg active:scale-90"
                    style={{ backgroundColor: darkNavy, borderColor: darkNavy, color: '#fff' }}>
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1.2}
            loop={true}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={{
              nextEl: '.video-next',
              prevEl: '.video-prev',
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1300: { slidesPerView: 4 }, // 4 Cards Desktop par
            }}
            className="!pb-12"
          >
            {videos.map((video, index) => (
              <SwiperSlide key={index}>
                <div 
                  className="flex flex-col h-full group/card cursor-pointer"
                  onClick={() => setActiveVideo(video.id)}
                >
                  {/* Thumbnail Wrapper */}
                  <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white transition-all">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                    />
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover/card:bg-black/40 transition-all">
                      <div 
                        className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl transition-transform duration-300 group-hover/card:scale-110"
                        style={{ backgroundColor: brandTeal }}
                      >
                        <Play fill="white" className="text-white w-8 h-8 ml-1" />
                      </div>
                    </div>
                  </div>

                  {/* Video Info */}
                  <div className="mt-6 space-y-2 px-2">
                    <h3 
                      className="text-lg font-black line-clamp-2 leading-tight min-h-[3rem] transition-colors"
                      style={{ color: darkNavy }}
                    >
                      {video.title}
                    </h3>
                    <div className="text-[11px] text-gray-400 font-black uppercase tracking-widest">
                      {video.author} • {video.date}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Youtube Subscribe Button */}
        <div className="mt-8 text-center">
          <a 
            href="https://youtube.com/@TAHGlobalHealthcare" 
            target="_blank" 
            className="inline-flex items-center gap-3 text-white px-8 py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all hover:scale-105 shadow-xl"
            style={{ backgroundColor: '#FF0000' }}
          >
            <Youtube size={20} />
            Subscribe Our Channel
          </a>
        </div>
      </div>

      {/* --- VIDEO MODAL (Play with Controls) --- */}
      {activeVideo && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <button 
            onClick={() => setActiveVideo(null)}
            className="absolute top-6 right-6 text-white hover:text-brand-teal transition-colors"
          >
            <X size={40} />
          </button>
          <div className="w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&controls=1&rel=0`}
              title="Video Player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoSection;