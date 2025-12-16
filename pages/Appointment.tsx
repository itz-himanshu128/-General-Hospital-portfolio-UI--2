import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import { DOCTORS, DEPARTMENTS } from '../constants';

const Appointment: React.FC = () => {
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const preSelectedDoctorId = query.get('doctor');

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    department: '',
    doctor: preSelectedDoctorId || '',
    date: '',
    reason: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0, 0);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-lg w-full">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Booking Confirmed!</h2>
          <p className="text-slate-600 mb-8">
            Thank you, {formData.name}. Your appointment request has been received. We will send a confirmation to <b>{formData.email}</b> shortly.
          </p>
          <Link to="/" className="inline-block px-8 py-3 bg-medical-600 text-white rounded-full font-medium hover:bg-medical-700 transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-slate-50 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          {/* Side Info Panel */}
          <div className="bg-medical-600 p-10 text-white md:w-1/3 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Book Your Visit</h2>
              <p className="opacity-90 mb-8 leading-relaxed">
                Schedule a consultation with our expert doctors. Priority appointments available for urgent cases.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                   <Clock className="mt-1" size={20} />
                   <div>
                     <p className="font-bold">Working Hours</p>
                     <p className="text-sm opacity-80">Mon - Sat: 8:00 AM - 9:00 PM</p>
                     <p className="text-sm opacity-80">Sun: 10:00 AM - 2:00 PM</p>
                   </div>
                </div>
                <div className="flex items-start space-x-4">
                   <Calendar className="mt-1" size={20} />
                   <div>
                     <p className="font-bold">Emergency?</p>
                     <p className="text-sm opacity-80">Walk-ins accepted 24/7 at the Emergency Dept.</p>
                   </div>
                </div>
              </div>
            </div>
            <div className="mt-12 opacity-80 text-sm">
              &copy; Nova Medical Campus
            </div>
          </div>

          {/* Form */}
          <div className="p-10 md:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Patient Name</label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Department</label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                  >
                    <option value="">Select Department</option>
                    {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Doctor</label>
                  <select
                    name="doctor"
                    value={formData.doctor}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                  >
                    <option value="">Any Available Specialist</option>
                    {DOCTORS.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Date</label>
                <input
                  required
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Reason for Visit (Optional)</label>
                <textarea
                  name="reason"
                  rows={3}
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-100 outline-none transition-all"
                  placeholder="Briefly describe your symptoms..."
                ></textarea>
              </div>

              <button type="submit" className="w-full bg-medical-600 hover:bg-medical-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
