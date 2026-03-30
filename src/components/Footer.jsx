import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube, AtSign, ArrowRight 
} from 'lucide-react';
import logo from '../assets/logo.png';


const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Brand Colors
  const brandTeal = "#04ac9a";
  const darkNavy = "#1e3a61";
const services = [
  "Cosmetic Surgery",
  "Oncology (Cancer Care)",
  "Weight Loss (Bariatric)",
  "Gynaecology",
  "Orthopedics",
  "ENT (Ear, Nose, Throat)",
  "Fertility (IVF)",
  "Neuro & Spine Surgery",
  "Laparoscopic Surgery",
  "Urology Care",
  "Proctology",
  "Urogynaecology"
];

  // BLOG LINK ADDED IN QUICK LINKS
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/AboutUs" },
    { name: " Blog", path: "/blog", isNew: true }, // Added Blog with New tag
    { name: "Treatments", path: "/" },
    { name: "International Patients", path: "/" },
    { name: "Contact Us", path: "/" }
  ];
const socialLinks = [
  { 
    name: "Facebook", 
    link: "https://facebook.com/cosmocure", 
    img: "https://cdn-icons-png.flaticon.com/512/733/733547.png" 
  },
  { 
    name: "Instagram", 
    link: "https://instagram.com/cosmocure", 
    img: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png" 
  },
  { 
    name: "LinkedIn", 
    link: "https://linkedin.com/company/cosmocure", 
    img: "https://cdn-icons-png.flaticon.com/512/3536/3536505.png" 
  },
  { 
    name: "YouTube", 
    link: "https://youtube.com/@cosmocure", 
    img: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png" 
  },
  { 
    name: "WhatsApp", 
    link: "https://wa.me/919958178494", 
    img: "https://cdn-icons-png.flaticon.com/512/733/733585.png" 
  }
];

// Component ke andar ye wala part copy karein:
<div className="flex flex-wrap gap-5 pt-6">
  {socialLinks.map((social, i) => (
    <a 
      key={i} 
      href={social.link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center transition-all duration-300 hover:-translate-y-2 hover:brightness-125 active:scale-90"
    >
      <img 
        src={social.img} 
        alt={social.name} 
        className="w-full h-full object-contain drop-shadow-md hover:drop-shadow-xl transition-all duration-300"
      />
    </a>
  ))}
</div>

  return (
    <footer className="text-white pb-8 relative border-t border-white/5 overflow-hidden" style={{ backgroundColor: darkNavy }}>
      
      {/* Background Graphic Overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none bg-top bg-no-repeat bg-cover"
        style={{ backgroundImage: `url('https://tahglobalhealthcare.com/wp-content/uploads/2024/12/wave-shape.png')` }}
      ></div>

      <div className="max-w-[1750px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20">
          
          {/* Column 1: Brand Info */}
          <div className="">
            <div className="flex flex-col gap-6">
              <img 
                src={logo} 
                alt="CosmoCure Logo" 
                className=" object-contain transition-all duration-300 transform hover:scale-105 bg-white px-1.25 pt-[8px] pb-[9px] rounded-[10px] mt-[14px] w-[210px]"
                
              />
<p className="text-gray-300 text-sm md:text-base leading-relaxed font-medium">
  Standardizing global healthcare through world-class surgical solutions. At <b>CosmoCure Health</b>, we connect you with elite specialists and transparent care, ensuring a seamless, safe, and affordable medical journey in India for patients worldwide.
</p>
            </div>


<div className="flex flex-wrap gap-5 pt-6">
  {socialLinks.map((social, i) => (
    <a 
      key={i} 
      href={social.link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center transition-all duration-300 hover:-translate-y-2 hover:brightness-125 active:scale-90"
    >
      <img 
        src={social.img} 
        alt={social.name} 
        className="w-full h-full object-contain drop-shadow-md hover:drop-shadow-xl transition-all duration-300"
      />
    </a>
  ))}
</div>
          </div>

          {/* Column 2: Quick Links (Updated with Blog) */}
          <div className="space-y-8 md:pt-10">
            <h3 className="text-xl font-black uppercase tracking-widest border-l-4 pl-4" style={{ borderColor: brandTeal }}>
              Company
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link 
                    to={link.path} 
                    className="text-gray-300 hover:text-[#04ac9a] flex items-center gap-3 group transition-all text-sm font-black uppercase tracking-wider relative"
                  >
                    <ArrowRight size={16} className="text-[#04ac9a] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    {link.name}
                    {link.isNew && (
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#04ac9a] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#04ac9a]"></span>
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Popular Services */}
          <div className="space-y-8 md:pt-10">
            <h3 className="text-xl font-black uppercase tracking-widest border-l-4 pl-4" style={{ borderColor: brandTeal }}>
              Treatments
            </h3>
            <ul className="space-y-4">
              {services.map((service, i) => (
                <li key={i}>
                  <Link 
                    to="#" 
                    className="text-gray-300 hover:text-[#04ac9a] flex items-center gap-3 group transition-all text-sm font-black uppercase tracking-wider"
                  >
                    <ArrowRight size={16} className="text-[#04ac9a] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="space-y-8 md:pt-10">
            <h3 className="text-xl font-black uppercase tracking-widest border-l-4 pl-4" style={{ borderColor: brandTeal }}>
              Contact Us
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-5 group">
                <div className="p-3.5 rounded-2xl shadow-lg transition-all group-hover:bg-white group-hover:text-[#1e3a61] flex-shrink-0" style={{ backgroundColor: brandTeal }}>
                  <MapPin size={22} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Our Clinic</span>
                  <span className="text-gray-200 text-sm font-bold leading-relaxed">
                    Plot 378-379, Udyog Vihar Phase 4 Rd, Gurugram, Haryana 122015
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-5 group">
                <div className="p-3.5 rounded-2xl shadow-lg transition-all group-hover:bg-white group-hover:text-[#1e3a61] flex-shrink-0" style={{ backgroundColor: brandTeal }}>
                  <Phone size={22} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-1">24/7 Support</span>
                  <a href="tel:+919958178494" className="text-gray-200 hover:text-[#04ac9a] text-lg font-black transition-colors">+91 9958178494</a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest text-center md:text-left">
            © {currentYear} CosmoCure Healthcare. Standardising Medical Excellence.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-xs font-black text-gray-500 uppercase tracking-widest">
            <Link to="/blog" className="text-[#04ac9a] hover:text-white transition-colors underline decoration-2 underline-offset-4">Medical Blog</Link>
            <Link to="#" className="hover:text-[#04ac9a] transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-[#04ac9a] transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;