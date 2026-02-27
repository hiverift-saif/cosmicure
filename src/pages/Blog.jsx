import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogsData } from './blogsData';
import { Calendar, Search } from 'lucide-react';

const Blog = () => {
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Unique Categories
  const categories = ["All", ...new Set(blogsData.map(blog => blog.category))];
  
  // Filtering Logic
  const filteredBlogs = selectedCategory === "All"
    ? blogsData
    : blogsData.filter(blog => blog.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50">
      
      {/* --- Header Section --- */}
      {/* <div className="bg-gradient-to-r from-[#1e3a61] to-[#04ac9a] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Health Insights
          </h1>
          <p className="text-xl opacity-90">
            Expert medical knowledge from CosmoCure Healthcare specialists
          </p>
        </div>
        
       
        <div className="container mx-auto px-4 mt-8 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search health topics..." 
              className="w-full pl-12 pr-4 py-4 rounded-full text-gray-700 shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        </div>
      </div> */}

      {/* --- Category Filter Bar --- */}
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 overflow-x-auto">
            <span className="font-semibold text-gray-600 text-sm whitespace-nowrap">Filter By:</span>
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all border-2 whitespace-nowrap ${
                  selectedCategory === cat
                  ? 'bg-[#1e3a61] border-[#1e3a61] text-white shadow-lg'
                  : 'bg-white border-gray-200 text-gray-400 hover:border-[#04ac9a] hover:text-[#04ac9a]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- Blogs Grid (Matching HTML Structure) --- */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <Link 
              to={`/blog/${blog.id}`} 
              key={blog.id}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
                
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={blog.img} 
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#04ac9a] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                      {blog.category}
                    </span>
                  </div>
                  
                  {/* Dark Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content Section (Positioned at Bottom like HTML) */}
                <div className="p-6">
                  
                  {/* Date */}
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <Calendar size={16} className="mr-2" />
                    <span>{blog.date}</span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold text-[#1e3a61] mb-3 line-clamp-2 group-hover:text-[#04ac9a] transition-colors">
                    {blog.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>

                  {/* Read More Link */}
                  <div className="mt-4 text-[#04ac9a] font-semibold text-sm group-hover:underline">
                    Read Story →
                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredBlogs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No articles found in this category.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Blog;