import { useState, useEffect } from 'react';
import './animations.css';
import './style.css';
import './responsive.css';
import './index.css';

import LittleFlowerSite from './components/LittleFlowerSite';
import WhatsAppButton from './components/WhatsAppButton';
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);
  const [adminUser, setAdminUser] = useState(null);

  // When admin panel or modal is open, completely hide site-header so it never bleeds or overlaps
  useEffect(() => {
    const siteHeader = document.querySelector('.site-header');
    if (!siteHeader) return;
    if (isAdminLoginOpen || isAdminDashboardOpen) {
      siteHeader.style.display = 'none';
    } else {
      siteHeader.style.display = '';
    }
  }, [isAdminLoginOpen, isAdminDashboardOpen]);

  const handleOpenAdminLogin = () => {
    if (adminUser) {
      setIsAdminDashboardOpen(true);
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  const handleLoginSuccess = (user) => {
    setAdminUser(user);
    setIsAdminDashboardOpen(true);
  };

  const handleLogout = () => {
    setAdminUser(null);
    setIsAdminDashboardOpen(false);
  };

  return (
    <div className="relative min-h-screen">
      {/* 
        Exact littlefloweracademy-main Website:
        - Hero Section: littleflower-main cinematic hero
        - All other sections: Exactly from littlefloweracademy-main (Learning Tree, Stepping Stones, Activities, Why Us, Approach, Reviews, Storybook CTA, Footer)
      */}
      <LittleFlowerSite onOpenAdmin={handleOpenAdminLogin} />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Admin CRM & WhatsApp Dashboard */}
      {isAdminDashboardOpen && (
        <AdminDashboard
          onClose={() => setIsAdminDashboardOpen(false)}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;
