import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ContactModal from './components/ui/ContactModal';

// Pages
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import OurEquipments from './pages/OurEquipments';
import ContactUs from './pages/ContactUs';
import NotFound from './pages/NotFound';

import Certifications from './pages/Certifications';
import Admin from './pages/Admin';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdminRoute = 
    pathname.startsWith('/mgmt') || 
    pathname.startsWith('/vicron-mgmt') || 
    pathname.startsWith('/vicron-portal-secure-9824x') || 
    pathname.startsWith('/admin');

  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactInterest, setContactInterest] = useState('General Inquiry');

  const handleOpenContact = (interest = 'General Inquiry') => {
    setContactInterest(typeof interest === 'string' ? interest : 'General Inquiry');
    setContactModalOpen(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff', color: '#121512' }}>
      <ScrollToTop />
      {!isAdminRoute && <Navbar onOpenContact={() => handleOpenContact('General Inquiry')} />}
      
      <main style={{ flex: 1, backgroundColor: isAdminRoute ? '#f5f4ef' : '#ffffff' }}>
        <Routes>
          <Route path="/" element={<Home onOpenContact={handleOpenContact} />} />
          <Route path="/our-equipments" element={<OurEquipments onOpenContact={handleOpenContact} />} />
          <Route path="/equipments" element={<OurEquipments onOpenContact={handleOpenContact} />} />
          <Route path="/certifications" element={<Certifications onOpenContact={handleOpenContact} />} />
          <Route path="/certificates" element={<Certifications onOpenContact={handleOpenContact} />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/mgmt" element={<Admin />} />
          <Route path="/vicron-mgmt" element={<Admin />} />
          <Route path="/mgmt-portal" element={<Admin />} />
          <Route path="/vicron-portal-secure-9824x" element={<Admin />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer onOpenContact={() => handleOpenContact('General Inquiry')} />}
      
      {!isAdminRoute && (
        <ContactModal
          isOpen={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
          initialInterest={contactInterest}
        />
      )}
    </div>
  );
}
