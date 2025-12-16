import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Appointment from './pages/Appointment';
import Doctors from './pages/Doctors';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  return (
    <Router>
      <div className="font-sans text-slate-800 antialiased selection:bg-medical-200 selection:text-medical-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/doctors" element={<Doctors />} />
        </Routes>
        <Footer />
        <AIChatBot />
      </div>
    </Router>
  );
};

export default App;
