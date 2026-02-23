import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles
} from "lucide-react";
import { FaFacebookF, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    // Changed bg to a deep midnight purple for better brand harmony
    <footer className="bg-[#0a0118] pt-20 pb-10 relative overflow-hidden text-slate-300">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-11/12 mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-xl bg-white/5 border border-white/10 shadow-xl">
                <img
                  src="https://i.ibb.co.com/HL8J61bT/Plate-Share-removebg-preview.png"
                  alt="PlateShare Logo"
                  className="w-10 h-10 brightness-110"
                />
              </div>
              <h2 className="text-2xl font-black bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent tracking-tighter">
                PlateShare
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 font-medium">
              Connecting surplus food with those in need. Join our mission to eliminate food waste and nourish our community, one plate at a time.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <FaFacebookF size={16} />, link: "https://web.facebook.com/aminur.rahman4078", color: "hover:bg-blue-600" },
                { icon: <FaLinkedin size={16} />, link: "https://www.linkedin.com/in/aminur-rahman4078", color: "hover:bg-blue-700" },
                { icon: <FaXTwitter size={16} />, link: "https://x.com/Aminur4078", color: "hover:bg-white hover:text-black" },
                { icon: <FaGithub size={16} />, link: "https://github.com/aminur-tech", color: "hover:bg-purple-600" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 ${social.color} hover:text-white hover:border-transparent hover:-translate-y-1 transition-all duration-300 shadow-lg`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-7 text-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              Quick Links
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              {[
                { name: "Home", path: "/" },
                { name: "Available Foods", path: "/available-foods" },
                { name: "Add Food", path: "/dashboard/add-food" },
                { name: "Manage My Foods", path: "/dashboard/manage-my-foods" },
                { name: "My Food Requests", path: "/dashboard/my-food-request" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-orange-400 hover:translate-x-2 transition-all duration-300 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-7 text-lg flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-pink-500" />
               Get in Touch
            </h3>
            <ul className="space-y-5 text-sm font-medium">
              <li className="flex items-start gap-4 group">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-orange-500 group-hover:scale-110 transition-transform">
                  <MapPin size={18} />
                </div>
                <span className="pt-1">Satkhira, Bangladesh</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-pink-500 group-hover:scale-110 transition-transform">
                  <Phone size={18} />
                </div>
                <span>+8801327694078</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-purple-500 group-hover:scale-110 transition-transform">
                  <Mail size={18} />
                </div>
                <span className="truncate">aminur.programme@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-bold mb-7 text-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              Stay Updated
            </h3>
            <p className="text-sm text-slate-400 mb-6 font-medium">Join 2,000+ neighbors reducing food waste together.</p>
            <form className="relative group">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-sm focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.08] transition-all text-white"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl hover:scale-105 transition-all shadow-lg active:scale-95">
                <Send size={18} className="text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[13px] text-slate-500 text-center md:text-left font-medium">
            © {currentYear} <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500 font-bold">PlateShare</span>. 
            Built with ❤️ for a better world.
          </p>
          <div className="flex gap-8 text-[13px] text-slate-500 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-orange-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-pink-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;