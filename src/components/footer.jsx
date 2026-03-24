import React from "react";
import { Link } from "react-router-dom";
import { FaTwitter, FaFacebookF, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-600  text-slate-900 pt-16 pb-8 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-blue-600 pb-12 ">
          
        
          <div className="space-y-4">
            <h4 className="text-2xl font-bold tracking-tight">My Brand</h4>
            <p className="text-blue-100 text-sm leading-relaxed">
              Building digital experiences with passion and precision. 
              Let’s connect and create something amazing together.
            </p>
          </div>

        
          <div>
            <h4 className="text-lg font-semibold mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-1 bg-blue-400 rounded"></span>
            </h4>
            <ul className="grid grid-cols-2 gap-3 text-blue-100 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">About Me</Link></li>
              
          
              
            </ul>
          </div>

          
          <div>
            <h4 className="text-lg font-semibold mb-6 relative inline-block">
              Get In Touch
              <span className="absolute bottom-0 left-0 w-8 h-1 bg-blue-400 rounded"></span>
            </h4>
            <div className="space-y-4">
              <a href="tel:+0796090001" className="flex items-center gap-3 text-blue-100 hover:text-white transition-colors">
                <FaWhatsapp className="text-green-400 text-xl" />
                <span className="text-sm font-medium">+25 0738007556</span>
              </a>
              
              <div className="flex gap-4 pt-2">
                <a href="#" className="p-2 bg-blue-700 rounded-full hover:bg-blue-500 transition-all transform hover:-translate-y-1">
                  <FaTwitter />
                </a>
                <a href="https://www.facebook.com/ituze.alice.1" className="p-2 bg-blue-700 rounded-full hover:bg-blue-500 transition-all transform hover:-translate-y-1">
                  <FaFacebookF />
                </a>
              </div>
            </div>
          </div>

        </div>

        
        <div className="mt-8 text-center text-blue-300 text-xs">
          <p>© {new Date().getFullYear()} Niyomufasha Alice. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;