import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube, AtSign, ArrowRight 
} from 'lucide-react';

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

  return (
    <footer className="text-white pt-16 pb-8 overflow-hidden relative border-t border-white/5" style={{ backgroundColor: darkNavy }}>
      {/* Wave Background Overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none bg-top bg-no-repeat bg-cover"
        style={{ backgroundImage: `url('https://tahglobalhealthcare.com/wp-content/uploads/2024/12/wave-shape.png')` }}
      ></div>

      <div className="max-w-[1750px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          
          {/* Column 1: Company Info & Logo */}
          <div className="space-y-8">
            <div className="flex flex-col gap-4">
              {/* Logo with Background Removal Blend */}
              <img 
                src="https://cosmocurehealth.com/assets/53841a27001811ea834fcd097cd9fa688cd9aedc-B2JMWLHk.png" 
                alt="CosmoCure Logo" 
                className="h-16 w-auto object-contain self-start mix-blend-lighten"
                style={{ filter: "brightness(1.2)" }}
              />
              <p className="text-gray-400 text-sm leading-relaxed font-bold uppercase tracking-tight opacity-80">
                Standardised healthcare solutions at your fingertips. Connecting you with top specialists for a seamless medical journey in India.
              </p>
            </div>
            
         <div className="flex gap-3">
  {[
    { Icon: Facebook, link: "https://www.facebook.com/profile.php?id=61585674608892" },
    { Icon: Instagram, link: "https://www.instagram.com/cosmo_cure_health?igsh=dHV0MzFyejk2dWk5&utm_source=qr" },
    { Icon: AtSign, link: "https://www.threads.net/@cosmo_cure_health" }, // Threads Link
    { Icon: Linkedin, link: "https://www.linkedin.com/in/cosmo-cure-health-7261242ba/" },
    { Icon: Youtube, link: "https://www.youtube.com/@CosmoCureHealth-qd9qp" }
  ].map((social, i) => (
    <a 
      key={i} 
      href={social.link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-2xl border border-white/10 flex items-center justify-center transition-all hover:-translate-y-2 group shadow-lg"
      style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
    >
      <social.Icon 
        size={20} 
        className="group-hover:text-white transition-colors" 
        style={{ color: i === 1 ? "#04ac9a" : "gray" }} // Instagram ko brand color diya hai
      />
    </a>
  ))}
</div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-black uppercase inline-block pb-2 border-b-4" style={{ borderBottomColor: brandTeal }}>
              Company
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-gray-400 hover:text-white flex items-center gap-2 group transition-all text-xs font-black uppercase tracking-widest">
                    <ArrowRight size={14} style={{ color: brandTeal }} className="group-hover:translate-x-2 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Popular Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-black uppercase inline-block pb-2 border-b-4" style={{ borderBottomColor: brandTeal }}>
              Treatments
            </h3>
            <ul className="space-y-4">
              {services.map((service, i) => (
                <li key={i}>
                  <Link to="#" className="text-gray-400 hover:text-white flex items-center gap-2 group transition-all text-xs font-black uppercase tracking-widest">
                    <ArrowRight size={14} style={{ color: brandTeal }} className="group-hover:translate-x-2 transition-transform" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="space-y-6">
            <h3 className="text-lg font-black uppercase inline-block pb-2 border-b-4" style={{ borderBottomColor: brandTeal }}>
              Get In Touch
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 group">
                <div className="p-3 rounded-2xl shadow-xl transition-transform group-hover:scale-110" style={{ backgroundColor: brandTeal }}>
                  <MapPin size={20} className="text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Office Location</span>
                  <span className="text-gray-300 text-sm font-bold leading-tight">
                    Address: Plot 378-379, Udyog Vihar Phase 4 Rd, near nokia building, Electronic City, Phase IV, Udyog Vihar, Sector 19, Gurugram, Haryana 122015
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-3 rounded-2xl shadow-xl transition-transform group-hover:scale-110" style={{ backgroundColor: brandTeal }}>
                  <Phone size={20} className="text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Call Support</span>
                  <a href="tel:+919958178494" className="text-gray-300 hover:text-white text-sm font-black transition-colors">+919958178494</a>
                </div>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-3 rounded-2xl shadow-xl transition-transform group-hover:scale-110" style={{ backgroundColor: brandTeal }}>
                  <Mail size={20} className="text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Email Us</span>
                  <a href="mailto:info@cosmocure.com" className="text-gray-300 hover:text-white text-sm font-black transition-colors">info@cosmocurehealth.com</a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-center">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">
            © {currentYear} CosmoCure Healthcare. Standardising Medical Excellence.
          </p>
          <div className="flex gap-8 text-[10px] font-black text-gray-500 uppercase tracking-widest">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link to="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;