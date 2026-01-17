import React, { useState, useEffect } from 'react';

const ScrollNavbar = () => {
  const [activeSection, setActiveSection] = useState('section-1');

  const navLinks = [
    { id: 'section-1', label: 'What is Gynecomastia?' },
    { id: 'section-2', label: 'Financials' },
    { id: 'section-3', label: 'Why Consider' },
    { id: 'section-4', label: 'Symptoms' },
    { id: 'section-5', label: 'Causes' },
    { id: 'section-6', label: 'Diagnosis' },
    { id: 'section-8', label: 'Treatment Options' },
    { id: 'section-7', label: 'Recovery' },
  ];

  // Logic to update active state on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset for sticky header

      navLinks.forEach((link) => {
        const element = document.getElementById(link.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(link.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Adjust for sticky height
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="sticky top-0 z-[100] w-full bg-[#1e2939] border-b-2 border-[#65d383] shadow-xl overflow-x-auto no-scrollbar">
      <div className="max-w-[1440px] mx-auto px-4">
        <ul className="flex items-center justify-start lg:justify-center gap-1 md:gap-4 h-16 whitespace-nowrap">
          {navLinks.map((link) => (
            <li key={link.id} className="h-full flex items-center">
              <button
                onClick={() => scrollToSection(link.id)}
                className={`px-4 py-2 text-[11px] md:text-sm font-black uppercase tracking-wider transition-all duration-300 rounded-lg ${
                  activeSection === link.id
                    ? 'bg-[#65d383] text-[#1e2939] shadow-lg scale-105'
                    : 'text-white hover:text-[#65d383]'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default ScrollNavbar;