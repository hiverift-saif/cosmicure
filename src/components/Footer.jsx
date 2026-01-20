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
    "Cosmetic Surgery", "Laparoscopic Surgery", 
    "Orthopedic Treatment", "Urology Care", 
    "Cancer Treatment", "Dental Journey"
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/AboutUs" },
    { name: "Treatments", path: "/" },
    { name: "International Patients", path: "/" },
    { name: "Contact Us", path: "/" }
  ];

  // Social Media Data with Original Brand Colors
  const socialLinks = [
    { Icon: Facebook, link: "https://www.facebook.com/profile.php?id=61585674608892", color: "#1877F2" },
    { Icon: Instagram, link: "https://www.instagram.com/cosmo_cure_health?igsh=dHV0MzFyejk2dWk5&utm_source=qr", color: "#E4405F" },
    { Icon: AtSign, link: "https://www.threads.net/@cosmo_cure_health", color: "#000000" }, 
    { Icon: Linkedin, link: "https://www.linkedin.com/in/cosmo-cure-health-7261242ba/", color: "#0A66C2" },
    { Icon: Youtube, link: "https://www.youtube.com/@CosmoCureHealth-qd9qp", color: "#FF0000" }
  ];

  return (
    <footer className="text-white  pb-8 relative border-t border-white/5 overflow-hidden" style={{ backgroundColor: darkNavy }}>
      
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
  className="h-20 sm:h-12 md:h-16 lg:h-30 w-auto object-contain transition-all duration-300 transform hover:scale-105"
/>
              <p className="text-gray-300 text-base leading-relaxed font-medium">
                Standardised healthcare solutions at your fingertips. Connecting you with top specialists for a seamless medical journey in India.
              </p>
            </div>
            
            {/* Real Color Social Icons */}
            <div className="flex gap-4 pt-5 ">
              {socialLinks.map((social, i) => (
                <a 
                  key={i} 
                  href={social.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white flex items-center justify-center transition-all hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] group"
                >
                  <social.Icon 
                    size={22} 
                    style={{ color: social.color }} 
                    className="transition-transform group-hover:scale-110"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-8 md:pt-10">
            <h3 className="text-xl font-black uppercase tracking-widest border-l-4 pl-4" style={{ borderColor: brandTeal }}>
              Company
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link 
                    to={link.path} 
                    className="text-gray-300 hover:text-[#04ac9a] flex items-center gap-3 group transition-all text-sm font-black uppercase tracking-wider"
                  >
                    <ArrowRight size={16} className="text-[#04ac9a] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    {link.name}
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
                <div className="p-3.5 rounded-2xl shadow-lg transition-all group-hover:bg-white group-hover:text-[#1e3a61]" style={{ backgroundColor: brandTeal }}>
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
                <div className="p-3.5 rounded-2xl shadow-lg transition-all group-hover:bg-white group-hover:text-[#1e3a61]" style={{ backgroundColor: brandTeal }}>
                  <Phone size={22} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-1">24/7 Support</span>
                  <a href="tel:+919958178494" className="text-gray-200 hover:text-[#04ac9a] text-lg font-black transition-colors">+91 9958178494</a>
                </div>
              </li>
              <li className="flex items-center gap-5 group">
                <div className="p-3.5 rounded-2xl shadow-lg transition-all group-hover:bg-white group-hover:text-[#1e3a61]" style={{ backgroundColor: brandTeal }}>
                  <Mail size={22} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Email Queries</span>
                  <a href="mailto:info@cosmocurehealth.com" className="text-gray-200 hover:text-[#04ac9a] text-sm font-black transition-colors">info@cosmocurehealth.com</a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
            © {currentYear} CosmoCure Healthcare. Standardising Medical Excellence.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-xs font-black text-gray-500 uppercase tracking-widest">
            <Link to="#" className="hover:text-[#04ac9a] transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-[#04ac9a] transition-colors">Terms of Use</Link>
            <Link to="#" className="hover:text-[#04ac9a] transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;