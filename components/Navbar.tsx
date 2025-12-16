import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Heart } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Departments', path: '/#departments' },
    { name: 'Contact', path: '/#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    if (path.startsWith('/#')) {
      e.preventDefault();
      const id = path.replace('/#', '');
      
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate('/', { state: { targetId: id } });
      }
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className={`p-2 rounded-lg transition-colors ${isScrolled ? 'bg-medical-600 text-white' : 'bg-white/20 backdrop-blur-md text-white'}`}>
            <Heart size={24} fill="currentColor" />
          </div>
          <span className={`text-2xl font-serif font-bold ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            Nova<span className={isScrolled ? 'text-medical-600' : 'text-medical-300'}>Campus</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(e) => handleNavClick(e, link.path)}
              className={`text-sm font-medium hover:text-medical-500 transition-colors ${
                isScrolled ? 'text-slate-600' : 'text-white/90'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/appointment"
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-lg transform hover:-translate-y-0.5 ${
              isScrolled 
                ? 'bg-medical-600 hover:bg-medical-700 text-white' 
                : 'bg-white text-medical-800 hover:bg-medical-50'
            }`}
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
           <a href="tel:911" className="bg-red-50 text-red-500 p-2 rounded-full">
            <Phone size={20} />
           </a>
           <button onClick={() => setIsOpen(!isOpen)} className={isScrolled ? 'text-slate-800' : 'text-white'}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-6 px-4 flex flex-col space-y-4 animate-fade-in-down">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(e) => handleNavClick(e, link.path)}
              className="text-lg font-medium text-slate-700 py-2 border-b border-gray-50"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/appointment"
            className="bg-medical-600 text-white py-3 rounded-lg text-center font-medium mt-4"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;