import React from 'react';
import DoctorCard from '../components/DoctorCard';
import { DOCTORS } from '../constants';

const Doctors: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Our Specialists</h1>
            <p className="text-lg text-slate-600">
                Meet the world-class medical professionals who make Nova Medical Campus a leader in healthcare.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DOCTORS.map(doc => (
                <DoctorCard key={doc.id} doctor={doc} />
            ))}
             {/* Mocking more cards to fill the page for demo purposes by duplicating list */}
             {DOCTORS.map(doc => (
                <DoctorCard key={`${doc.id}-dup`} doctor={{...doc, id: `${doc.id}-dup`, name: doc.name + " (Branch II)"}} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
