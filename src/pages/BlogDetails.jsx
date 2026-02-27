import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogsData } from './blogsData';
import { 
  UserCircle, Facebook, Linkedin, Twitter, 
  ChevronLeft, ChevronRight, Calendar, ArrowLeft 
} from 'lucide-react';

const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogsData.find((b) => b.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!blog) return <div className="text-center py-20 font-black">Post Not Found</div>;

  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";

  return (
    <article className="min-h-screen bg-[#f8fcfc] font-sans antialiased pb-10">
      
      {/* Top Navigation */}
      <div className="max-w-[1100px] mx-auto pt-6 px-4 md:px-6">
        <Link to="/blog" className="inline-flex items-center gap-2 text-gray-400 font-black uppercase text-[10px] tracking-widest hover:text-[#04ac9a] transition-colors">
          <ArrowLeft size={14} /> Back to Insights
        </Link>
      </div>

      {/* --- FLOATING CARD UI --- */}
      <section className="max-w-[1100px] mx-auto px-2 md:px-6 mt-6">
        <div className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-[0_20px_80px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden">
          
          {/* Featured Image */}
          <div className="w-full h-[250px] md:h-[550px] overflow-hidden">
            <img 
              src={blog.img} 
              className="w-full h-full object-cover" 
              alt={blog.title} 
            />
          </div>

          {/* Article Container */}
          <div className="p-6 md:p-12 lg:p-20">
            
            {/* Category & Meta */}
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-[#f0f9f9] text-[#04ac9a] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                {blog.category}
              </span>
              <div className="h-1 w-1 bg-gray-200 rounded-full"></div>
              <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest flex items-center gap-1">
                <Calendar size={12} /> {blog.date}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[1.1] mb-8" style={{ color: darkNavy }}>
              {blog.title}
            </h1>

            {/* Social Share Buttons */}
            <div className="flex flex-wrap gap-2 mb-10">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#1877F2] text-white rounded-xl text-[9px] font-black uppercase hover:bg-[#1877F2]/90 transition-all">
                <Facebook size={12} fill="white" /> Facebook
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0A66C2] text-white rounded-xl text-[9px] font-black uppercase hover:bg-[#0A66C2]/90 transition-all">
                <Linkedin size={12} fill="white" /> Linkedin
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#1DA1F2] text-white rounded-xl text-[9px] font-black uppercase hover:bg-[#1DA1F2]/90 transition-all">
                <Twitter size={12} fill="white" /> Twitter
              </button>
            </div>

            {/* --- CONTENT AREA (Spacing Fix Applied Here) --- */}
            <div 
              className="prose prose-lg max-w-none blog-content-area"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* Next/Prev Navigation */}
            <div className="mt-16 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between gap-8">
              <Link to={`/blog/${blog.id > 1 ? blog.id - 1 : 1}`} className="flex items-center gap-4 group flex-1">
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-[#04ac9a] group-hover:text-white transition-all">
                  <ChevronLeft size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black uppercase text-gray-300 tracking-widest">Previous Article</span>
                  <span className="text-xs font-black text-[#1e3a61] group-hover:text-[#04ac9a] transition-colors line-clamp-1">Explore Earlier Insights</span>
                </div>
              </Link>

              <Link to={`/blog/${blog.id < 8 ? blog.id + 1 : 8}`} className="flex items-center gap-4 group flex-1 justify-end text-right">
                <div className="flex flex-col items-end">
                  <span className="text-[9px] font-black uppercase text-gray-300 tracking-widest">Up Next</span>
                  <span className="text-xs font-black text-[#1e3a61] group-hover:text-[#04ac9a] transition-colors line-clamp-1">Discover More Topics</span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-[#04ac9a] group-hover:text-white transition-all">
                  <ChevronRight size={20} />
                </div>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Spacing for Footer */}
      <div className="h-10"></div>

      {/* Dynamic Styling to fix Mobile Spacing Gaps */}
      <style jsx>{`
        .blog-content-area h2 { 
          color: ${darkNavy}; font-weight: 900; text-transform: uppercase; 
          font-size: 1.75rem; margin: 3rem 0 1.25rem; letter-spacing: -0.02em; line-height: 1.1; 
        }
        @media (min-width: 768px) { .blog-content-area h2 { font-size: 2.5rem; } }

        .blog-content-area h3 { 
          color: ${brandTeal}; font-weight: 800; text-transform: uppercase; 
          font-size: 1.25rem; margin: 2rem 0 1rem; letter-spacing: -0.01em; 
        }

        .blog-content-area p { 
          color: #4b5563; line-height: 1.7; font-size: 1rem; margin-bottom: 1.5rem; font-weight: 500;
          text-align: left; /* Mobile par gap fix karne ke liye left rakha hai */
        }
        @media (min-width: 768px) { 
          .blog-content-area p { font-size: 1.15rem; line-height: 1.8; text-align: justify; } 
        }

        .blog-content-area strong { color: ${darkNavy}; font-weight: 900; }
        
        .blog-content-area a { color: ${brandTeal}; text-decoration: underline; font-weight: 800; }
      `}</style>
    </article>
  );
};

export default BlogDetails;