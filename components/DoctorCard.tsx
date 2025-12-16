import React from 'react';
import { Doctor } from '../types';
import { Calendar, Clock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={doctor.image} 
          alt={doctor.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
          <p className="text-white font-medium flex items-center">
            <Star size={16} className="text-yellow-400 mr-1 fill-yellow-400" />
            {doctor.experience}+ Years Exp.
          </p>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-1">{doctor.name}</h3>
        <p className="text-medical-600 font-medium text-sm uppercase tracking-wide mb-4">{doctor.specialty}</p>
        <p className="text-slate-500 text-sm mb-6 line-clamp-3 leading-relaxed">
          {doctor.bio}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex -space-x-1">
             {/* Availability bubbles simulation */}
             {doctor.availability.slice(0, 3).map((day, i) => (
               <span key={i} className="w-7 h-7 rounded-full bg-medical-50 border border-white flex items-center justify-center text-[10px] text-medical-700 font-bold" title={day}>
                 {day.charAt(0)}
               </span>
             ))}
          </div>
          <Link 
            to={`/appointment?doctor=${doctor.id}`}
            className="flex items-center text-sm font-semibold text-slate-700 hover:text-medical-600 transition-colors"
          >
            Book Visit <Calendar size={16} className="ml-1.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
