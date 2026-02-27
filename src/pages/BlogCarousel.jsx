import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const BlogCarousel = () => {
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
  const lightBg = "#f8fcfc";

  // Data matching your blogsData structure
  const blogs = [
    {
      id: 1,
      title: "Why Belly Fat Is Hard to Lose and When Liposuction Works Best",
      date: "January 2, 2026",
      img: "https://i.pinimg.com/1200x/8f/79/16/8f79167772e16e308de7448ba3ca58f9.jpg",
    },
    {
      id: 2,
      title: "How Smog Is Accelerating Skin Ageing: Expert Insight",
      date: "December 30, 2025",
      img: "https://i.pinimg.com/736x/9a/b2/71/9ab271c433a95f84fc0c658e537cb66d.jpg",
    },
    {
      id: 3,
      title: "Can Diabetes Cause Hair Thinning? The Link Explained",
      date: "December 24, 2025",
      img: "https://i.pinimg.com/736x/43/fd/2b/43fd2bf96cdb93b819cae217353c57ea.jpg",
    },
    {
      id: 4,
      title: "Why Men Need a Different Skincare Routine",
      date: "December 18, 2025",
      img: "https://tahglobalhealthcare.com/wp-content/uploads/2026/01/Men-Skincare-Routine.jpg",
    }
  ];

  return (
    <section className="w-full md:py-20 overflow-hidden" style={{ backgroundColor: lightBg }}>
      <div className="max-w-[1850px] mx-auto px-4 md:px-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-100 shadow-sm">
               <BookOpen size={14} style={{ color: brandTeal }} />
               <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">
                  CosmoCure Knowledge Hub
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none" style={{ color: darkNavy }}>
              Latest Health <span style={{ color: brandTeal }}>Insights</span>
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button className="blog-prev w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all hover:bg-[#1e3a61] hover:text-white active:scale-90"
                    style={{ borderColor: darkNavy, color: darkNavy }}>
              <ArrowLeft size={24} />
            </button>
            <button className="blog-next w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all shadow-lg active:scale-90"
                    style={{ backgroundColor: darkNavy, borderColor: darkNavy, color: '#fff' }}>
              <ArrowRight size={24} />
            </button>
          </div>
        </div>

        {/* --- THE SLIDER WITH POST CARDS --- */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={25}
          slidesPerView={1.2}
          loop={true}
          autoplay={{ delay: 4000 }}
          navigation={{
            nextEl: '.blog-next',
            prevEl: '.blog-prev',
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 3.5 }, // Shows a peek of the next card
          }}
        >
          {blogs.map((blog) => (
            <SwiperSlide key={blog.id}>
              {/* --- EXACT REPLICA OF YOUR BLOG CARD DESIGN --- */}
              <Link to={`/blog/${blog.id}`} className="block group relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                
                {/* Image Wrap */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={blog.img} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    alt={blog.title}
                  />
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-[#1e3a61]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content Overlay / Bottom Info */}
                <div className="p-8">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#04ac9a] mb-3 block">
                    {blog.date}
                  </span>
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter leading-tight line-clamp-2 transition-colors duration-300 group-hover:text-[#04ac9a]" style={{ color: darkNavy }}>
                    {blog.title}
                  </h3>
                  
                  {/* Subtle Interaction Indicator */}
                  <div className="mt-6 flex items-center gap-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                    <div className="h-[2px] w-8 bg-[#04ac9a]"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: brandTeal }}>Read More</span>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BlogCarousel;