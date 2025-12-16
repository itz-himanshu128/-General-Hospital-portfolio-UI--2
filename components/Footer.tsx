import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-20 pb-10 scroll-mt-24 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12">
          
          {/* Brand */}
          <div className="space-y-6">
             <div className="flex items-center space-x-2">
                <div className="bg-medical-600 text-white p-2 rounded-lg">
                    <Heart size={20} fill="currentColor" />
                </div>
                <span className="text-2xl font-serif font-bold text-white">
                    Nova<span className="text-medical-400">Campus</span>
                </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
                Redefining healthcare standards through compassion, innovation, and excellence. A place where healing begins.
            </p>
            <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-medical-600 hover:text-white transition-all"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-medical-600 hover:text-white transition-all"><Twitter size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-medical-600 hover:text-white transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-medical-600 hover:text-white transition-all"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Patient Care</h4>
            <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-medical-400 transition-colors">Find a Doctor</a></li>
                <li><a href="#" className="hover:text-medical-400 transition-colors">Book Appointment</a></li>
                <li><a href="#" className="hover:text-medical-400 transition-colors">Patient Portal</a></li>
                <li><a href="#" className="hover:text-medical-400 transition-colors">Insurance Accepted</a></li>
                <li><a href="#" className="hover:text-medical-400 transition-colors">Visitor Information</a></li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Centers of Excellence</h4>
            <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-medical-400 transition-colors">Heart Institute</a></li>
                <li><a href="#" className="hover:text-medical-400 transition-colors">Neuroscience</a></li>
                <li><a href="#" className="hover:text-medical-400 transition-colors">Orthopedics</a></li>
                <li><a href="#" className="hover:text-medical-400 transition-colors">Cancer Care</a></li>
                <li><a href="#" className="hover:text-medical-400 transition-colors">Women's Health</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Get in Touch</h4>
            <ul className="space-y-6 text-sm">
                <li className="flex items-start space-x-3">
                    <MapPin className="text-medical-500 shrink-0 mt-1" size={18} />
                    <span>8800 Nova Boulevard,<br/> North District, NY 10012</span>
                </li>
                <li className="flex items-center space-x-3">
                    <Phone className="text-medical-500 shrink-0" size={18} />
                    <span>+1 (888) NOVA-CARE</span>
                </li>
                <li className="flex items-center space-x-3">
                    <Mail className="text-medical-500 shrink-0" size={18} />
                    <span>care@novamedical.com</span>
                </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 text-center text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Nova Medical Campus. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;