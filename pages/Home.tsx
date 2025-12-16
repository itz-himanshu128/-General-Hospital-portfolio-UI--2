import React, { useEffect } from 'react';
import { ArrowRight, Activity, Users, Bed, Clock, Phone, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import { DOCTORS, DEPARTMENTS, TESTIMONIALS } from '../constants';
import * as Icons from 'lucide-react';

const Home: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.targetId) {
      const element = document.getElementById(location.state.targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="bg-slate-50 font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000"
            alt="Modern Hospital Lobby" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 z-10 pt-20">
          <div className="max-w-2xl space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-medical-900/50 backdrop-blur-md text-medical-100 text-sm font-semibold border border-medical-700/50">
              <ShieldCheck size={16} className="mr-2 text-medical-400" />
              Accredited Center of Excellence
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-medium text-white leading-[1.1]">
              Expertise You Trust. <br/>
              <span className="text-medical-400 italic">Care You Deserve.</span>
            </h1>
            <p className="text-xl text-slate-200 leading-relaxed font-light">
              Welcome to Nova Medical Campus. We combine state-of-the-art medical technology with a deeply personal approach to healing.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <Link 
                to="/appointment"
                className="px-10 py-4 bg-medical-600 text-white rounded-lg font-semibold shadow-lg shadow-medical-900/20 hover:bg-medical-500 transition-all text-center flex items-center justify-center"
              >
                Book Your Visit
              </Link>
              <Link 
                to="/doctors"
                className="px-10 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-lg font-semibold hover:bg-white/20 transition-all flex items-center justify-center group"
              >
                Find a Specialist <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section id="departments" className="py-24 bg-slate-50 scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-serif text-slate-900 mb-6">Medical Departments</h2>
              <p className="text-slate-600 text-lg">Comprehensive care centers led by industry pioneers.</p>
            </div>
            <Link to="/appointment" className="hidden md:flex items-center text-medical-700 font-semibold hover:text-medical-900 transition-colors">
              View All Services <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEPARTMENTS.map((dept) => {
              const IconComponent = (Icons as any)[dept.iconName] || Activity;
              return (
                <div key={dept.id} className="group p-8 rounded-xl bg-white border border-slate-100 hover:border-medical-200 hover:shadow-xl hover:shadow-medical-900/5 transition-all duration-300">
                  <div className="w-12 h-12 bg-medical-50 group-hover:bg-medical-600 rounded-lg flex items-center justify-center mb-6 transition-colors duration-300">
                    <IconComponent className="text-medical-600 group-hover:text-white transition-colors" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 font-serif">{dept.name}</h3>
                  <p className="text-slate-500 mb-6 leading-relaxed text-sm">{dept.description}</p>
                  <Link to="/appointment" className="text-medical-700 font-semibold text-sm flex items-center group-hover:underline">
                    Learn More <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section id="about" className="py-20 bg-medical-900 text-white scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-medical-800/50">
             <div className="space-y-3">
               <Bed className="w-8 h-8 mx-auto text-medical-300" />
               <h3 className="text-4xl font-serif">500+</h3>
               <p className="text-medical-200 text-sm tracking-wide uppercase">Private Suites</p>
             </div>
             <div className="space-y-3">
               <Users className="w-8 h-8 mx-auto text-medical-300" />
               <h3 className="text-4xl font-serif">1M+</h3>
               <p className="text-medical-200 text-sm tracking-wide uppercase">Lives Touched</p>
             </div>
             <div className="space-y-3">
               <Clock className="w-8 h-8 mx-auto text-medical-300" />
               <h3 className="text-4xl font-serif">15+</h3>
               <p className="text-medical-200 text-sm tracking-wide uppercase">Years of Excellence</p>
             </div>
             <div className="space-y-3">
               <Activity className="w-8 h-8 mx-auto text-medical-300" />
               <h3 className="text-4xl font-serif">40+</h3>
               <p className="text-medical-200 text-sm tracking-wide uppercase">Specialties</p>
             </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-slate-900 mb-4">Our Medical Staff</h2>
            <p className="text-slate-600 text-lg">
              We have assembled a team of distinguished specialists who share a common belief: 
              healthcare should be human.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {DOCTORS.slice(0, 4).map(doc => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/doctors" className="inline-flex items-center px-8 py-3 border-2 border-slate-900 text-slate-900 rounded-lg font-semibold hover:bg-slate-900 hover:text-white transition-all">
              Meet All Specialists
            </Link>
          </div>
        </div>
      </section>

      {/* Patient Stories with distinct styling */}
      <section className="py-24 bg-medical-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-serif text-center text-slate-900 mb-16">Patient Experiences</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-20 h-20 rounded-full object-cover mb-6 border-4 border-medical-50" 
                />
                <p className="text-slate-600 italic mb-6 leading-relaxed">"{t.quote}"</p>
                <div className="mt-auto">
                  <h5 className="font-bold text-slate-900 font-serif text-lg">{t.name}</h5>
                  <p className="text-xs text-medical-600 font-bold uppercase tracking-wider">{t.treatment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Emergency CTA */}
      <section className="py-6">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-slate-900 rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent"></div>
            <div className="flex flex-col md:flex-row items-center justify-between p-12 relative z-10">
              <div className="flex items-center space-x-6 mb-8 md:mb-0">
                <div className="bg-red-500 p-4 rounded-2xl shadow-lg shadow-red-900/30 text-white">
                  <Phone size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white mb-1">Medical Emergency?</h3>
                  <p className="text-slate-300">Our Emergency Unit is active 24/7/365.</p>
                </div>
              </div>
              <a href="tel:911" className="bg-white text-slate-900 px-8 py-4 rounded-lg font-bold hover:bg-slate-100 transition-colors">
                Call Emergency (911)
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;