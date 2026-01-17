import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import { ArrowLeft, ArrowRight, ArrowRightCircle, BookOpen } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const BlogCarousel = () => {
  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
  const lightBg = "#f8fcfc";

  const blogs = [
    {
      title: "Why Belly Fat Is Hard to Lose and When Liposuction Works Best",
      excerpt: "Belly fat is one of the most frustrating areas to slim down. People today choose medical intervention...",
      img: "https://i.pinimg.com/736x/42/d7/60/42d7602a3e5b208e4862e46e595b5467.jpg",
      link: "#"
    },
    {
      title: "How Smog Is Accelerating Skin Ageing: Expert Insight",
      excerpt: "Smog is more than just an environmental concern. It silently damages the skin barrier leading to...",
      img: "https://i.pinimg.com/1200x/17/22/47/172247d4c13c26e68276c5ad7bbdcc31.jpg",
      link: "#"
    },
    {
      title: "Can Diabetes Cause Hair Thinning? The Link Explained",
      excerpt: "Hair thinning can feel alarming. Over time, some adults notice less hair density due to hormonal...",
      img: "https://i.pinimg.com/736x/43/8b/14/438b14954eda8f7cced7493a49a960c7.jpg",
      link: "#"
    },
    {
      title: "Why Men Need a Different Skincare Routine",
      excerpt: "Many men believe skincare is only for women. However, healthy skin matters for everyone...",
      img: "https://i.pinimg.com/736x/b3/16/1c/b3161cf0edc0d38c44259466f82a0dfb.jpg",
      link: "#"
    },
    {
      title: "Post-Pregnancy Transformation: Mommy Makeover",
      excerpt: "Regaining your pre-pregnancy body can be a challenge. Learn about safe procedures that help restore...",
      img: "https://i.pinimg.com/736x/36/3a/1d/363a1d03ca1642701086a006b9b767aa.jpg",
      link: "#"
    },
    {
      title: "The Future of Minimally Invasive Spine Surgery",
      excerpt: "Back pain shouldn't stop your life. Discover how advanced laser and laparoscopic techniques are making...",
      img: "https://i.pinimg.com/736x/e8/2c/94/e82c94e396b877fe28f1e8d5d694d4e1.jpg",
      link: "#"
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 overflow-hidden" style={{ backgroundColor: lightBg }}>
      <div className="max-w-[1750px] mx-auto px-4 md:px-10">
        
        {/* Header Section with Integrated Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-100 shadow-sm">
               <BookOpen size={14} style={{ color: brandTeal }} />
               <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">
                Medical Knowledge Hub
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none" style={{ color: darkNavy }}>
              Latest Health <span style={{ color: brandTeal }}>Insights</span>
            </h2>
          </div>

          {/* Premium Navigation Arrows */}
          <div className="flex gap-3">
            <button className="blog-prev w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all shadow-lg active:scale-90"
                    style={{ borderColor: darkNavy, color: darkNavy }}>
              <ArrowLeft size={24} />
            </button>
            <button className="blog-next w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all shadow-lg active:scale-90"
                    style={{ backgroundColor: darkNavy, borderColor: darkNavy, color: '#fff' }}>
              <ArrowRight size={24} />
            </button>
          </div>
        </div>

        {/* Swiper Carousel */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.2}
            loop={true}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={{
              nextEl: '.blog-next',
              prevEl: '.blog-prev',
            }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 25 },
              1440: { slidesPerView: 4, spaceBetween: 25 }, // Default 4 cards for wide screens
            }}
            className="!pb-10"
          >
            {blogs.map((blog, index) => (
              <SwiperSlide key={index} className="h-auto">
                <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-gray-50 group h-full flex flex-col transition-all duration-500 hover:shadow-2xl hover:-translate-y-3">
                  
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-64">
                    <img 
                      src={blog.img} 
                      alt={blog.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center"
                      style={{ backgroundColor: `${darkNavy}CC` }}
                    >
                      <ArrowRightCircle size={48} className="text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-8 space-y-4 flex-grow flex flex-col">
                    <h3 
                      className="text-xl font-black uppercase leading-tight tracking-tight line-clamp-2 transition-colors duration-300"
                      style={{ color: darkNavy }}
                    >
                      {blog.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 font-medium">
                      {blog.excerpt}
                    </p>
                    
                    {/* Interaction - Text link instead of bulky button */}
                    <div className="pt-6 mt-auto">
                      <a 
                        href={blog.link} 
                        className="inline-flex items-center gap-2 font-black uppercase text-[10px] tracking-[0.2em] transition-all group-hover:gap-4"
                        style={{ color: brandTeal }}
                      >
                        Read Full Story <ArrowRight size={14} />
                      </a>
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

export default BlogCarousel;