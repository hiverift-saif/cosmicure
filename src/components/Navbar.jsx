import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeMobileMenu, setActiveMobileMenu] = useState(null);
  
  const navRef = useRef(null);

  // --- SCROLL LOCK LOGIC ---
  useEffect(() => {
    // Agar mobile menu open ho ya desktop dropdown active ho, toh scroll lock kar do
    if (isOpen || activeDropdown !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function: component unmount hone par scroll wapas normal kar do
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, activeDropdown]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { title: "Cosmetic", items: [ "Cyst removal surgery", "Breast Implant", "Breast reduction","Hair Transplant","Abdominoplasty" ,"Lipoma","Blepharoplasty", "Gynecomastia",  "Facelift", "Liposuction", "Rhinoplasty"] },
    { title: "Proctology", items: ["Rectal Prolapse","Piles", "Anal Fissure", "Anal Fistula", "Pilonidal Sinus", ] },
    { title: "Laparoscopy", items: ["Hernia Surgery","Lap Chole",  ] },
    { title: "Gynaecology", items: ["Normal Delivery","LAVH",  "C Section"] },
    { title: "ENT", items: ["Cochlear Implant","Tympanoplasty",  "FESS","Septoplasty", ] },
    { title: "Urology", items: [ "Prostate Surgery","Kidney Stone Treatment", "Cystoscopy",] },
    { title: "Orthopedics", items: ["ACL Reconstruction","Total Knee Replacement", "Total Hip Replacement", ] },
    { title: "Weight Loss", items: ["Spatz Intragastric Balloon","Bariatric Surgery", ] },
    { title: "Fertility", items: [ "Male Infertility","IVF Treatment", "IUI Treatment","Embryo Transfer", "Female Infertility", "Egg Freezing", ] },
    { title: "Neuro & Spine", items: ["Spine Surgery", "Block Injections", "Spine Injections",] },
    { title: "Oncology", items: ["Breast Cancer", "Oral Cancer", "Cervical Cancer",] },
    { title: "Urogynaecology", items: [] } ,
    
  ];

  return (
    <header className="w-full z-[100] sticky top-0 shadow-lg font-sans bg-white border-b-2 border-gray-50" ref={navRef}>
      
      {/* --- MAIN TOP HEADER --- */}
      <div className="max-w-[1536px] mx-auto px-4 md:px-10  flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 transition-transform hover:scale-105" onClick={() => { setActiveDropdown(null); setIsOpen(false); }}>
          <img 
            src={logo}
            alt="CosmoCure Logo" 
            className="w-20 md:w-30 h-auto object-contain"
          />
        </Link>

        {/* Search Bar */}
        <div className="hidden xl:flex flex-1 max-w-xl relative">
          <input 
            type="text" 
            placeholder="Search treatments..." 
            className="w-full bg-gray-50 border-2 border-gray-100 rounded-full py-3 px-6 outline-none focus:border-[#04ac9a] focus:bg-white transition-all text-sm font-medium"
          />
          <button className="absolute right-5 top-3.5 text-[#04ac9a]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 md:gap-6">
          <a href="tel:9355522776" className="hidden sm:flex items-center gap-2 bg-[#1e3a61] text-white px-6 py-3 rounded-full font-extrabold text-sm hover:bg-[#04ac9a] transition-all">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>
            <span>+91-9958178494</span>
          </a>
          
          <button className="lg:hidden text-[#1e3a61] p-1.5 border-2 border-gray-100 rounded-lg" onClick={() => setIsOpen(true)}>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </div>
      </div>

      {/* --- DESKTOP NAVIGATION --- */}
      <nav className="hidden lg:block bg-[#fcfcfc] border-t border-gray-100">
        <div className="max-w-[1536px] mx-auto flex flex-nowrap justify-between items-center px-2 xl:px-4 ">
          {menuItems.map((menu, index) => (
            <div key={index} className="relative group flex-shrink-0 ">
              {menu.items.length > 0 ? (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(activeDropdown === index ? null : index);
                  }}
                  className={`py-4 px-1.5 xl:px-3 flex items-center gap-1 font-extrabold text-[10px] xl:text-[12px] uppercase tracking-tighter transition-all hover:text-[#04ac9a] whitespace-nowrap ${
                    activeDropdown === index ? 'text-[#04ac9a]' : 'text-[#1e3a61]'
                  }`}
                >
                  {menu.title}
                  <svg className={`w-2.5 h-2.5 transition-transform duration-300 ${activeDropdown === index ? 'rotate-180' : 'opacity-40'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
              ) : (
                <Link 
                  to={`/treatment/${menu.title.toLowerCase()}`}
                  className="py-4 px-1.5 xl:px-3 block font-extrabold text-[10px] xl:text-[12px] uppercase tracking-tighter text-[#1e3a61] hover:text-[#04ac9a] transition-all whitespace-nowrap"
                  onClick={() => setActiveDropdown(null)}
                >
                  {menu.title}
                </Link>
              )}
              
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-[#04ac9a] transition-transform duration-300 ${activeDropdown === index ? 'scale-x-100' : 'scale-x-0'}`}></div>

              {activeDropdown === index && menu.items.length > 0 && (
                <div className="absolute left-0 top-full w-60 bg-white shadow-2xl z-[150] rounded-b-xl border border-gray-100" onClick={(e) => e.stopPropagation()}>
                  <div className="py-2 max-h-[70vh] overflow-y-auto custom-scrollbar">
                    {menu.items.map((item, i) => (
                      <Link 
                        key={i} 
                        to={`/treatment/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                        className="block px-5 py-2.5 hover:bg-[#f0f9f9] hover:text-[#04ac9a] text-gray-800 font-bold text-[12px] xl:text-[13px] border-b border-gray-50 last:border-0"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* --- MOBILE SIDEBAR --- */}
      <div 
        className={`fixed inset-0 bg-[#1e3a61]/80 backdrop-blur-sm z-[200] lg:hidden transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={`fixed right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} 
          onClick={e => e.stopPropagation()}
        >
          {/* Mobile Sidebar Header */}
          <div className="flex items-center justify-between p-6 border-b-2 border-gray-50 bg-white sticky top-0 z-10">
            <img src="https://cosmocurehealth.com/assets/53841a27001811ea834fcd097cd9fa688cd9aedc-B2JMWLHk.png" className="h-10" alt="Logo" />
            <button onClick={() => setIsOpen(false)} className="bg-gray-100 p-2 rounded-full text-gray-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          {/* Mobile Sidebar Body */}
          <div className="overflow-y-auto h-[calc(100vh-160px)] px-2 py-4">
            {menuItems.map((menu, idx) => (
              <div key={idx} className="mb-2">
                {menu.items.length > 0 ? (
                  <>
                    <button 
                      className={`w-full flex items-center justify-between p-4 rounded-xl text-[14px] font-extrabold uppercase ${activeMobileMenu === idx ? 'bg-[#f0f9f9] text-[#04ac9a]' : 'text-[#1e3a61]'}`} 
                      onClick={() => setActiveMobileMenu(activeMobileMenu === idx ? null : idx)}
                    >
                      {menu.title}
                      <svg className={`w-5 h-5 transition-transform duration-300 ${activeMobileMenu === idx ? 'rotate-180' : 'opacity-40'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    <div className={`overflow-hidden transition-all duration-500 ${activeMobileMenu === idx ? 'max-h-[800px] mt-2' : 'max-h-0'}`}>
                      <div className="grid grid-cols-1 gap-1 pl-4 pr-2">
                        {menu.items.map((item, i) => (
                          <Link 
                            key={i} 
                            to={`/treatment/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                            className="block py-3 px-6 text-[14px] text-gray-600 font-bold" 
                            onClick={() => setIsOpen(false)}
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link 
                    to={`/treatment/${menu.title.toLowerCase()}`} 
                    className="block w-full p-4 text-[14px] font-extrabold text-[#1e3a61] uppercase" 
                    onClick={() => setIsOpen(false)}
                  >
                    {menu.title}
                  </Link>
                )}
              </div>
            ))}
          </div>
          
          <div className="absolute bottom-0 left-0 w-full p-6 bg-white border-t">
             <a href="tel:9355522776" className="flex items-center justify-center gap-3 bg-[#04ac9a] text-white py-4 rounded-xl font-extrabold shadow-lg">
                Emergency Call
             </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;