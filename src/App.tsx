/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate, 
  useNavigate 
} from 'react-router-dom';
import { ThemeLanguageProvider } from './lib/ThemeLanguageContext';
import { AppShell } from './components/shared/AppShell';
import { LandingPage } from './app/LandingPage';
import { DashboardPage } from './app/DashboardPage';
import { WellnessPage } from './app/WellnessPage';
import { MindspacePage } from './app/MindspacePage';
import { CommunityPage } from './app/CommunityPage';
import { StorePage } from './app/StorePage';
import { CartPage } from './app/CartPage';
import { CartProvider } from './lib/CartContext';
import { KitchenPage } from './app/KitchenPage';
import { EducationPage } from './app/EducationPage';
import { PlusPage } from './app/PlusPage';
import { SettingsPage } from './app/SettingsPage';
import { ShareExperiencePage } from './app/ShareExperiencePage';

function AppContent() {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return localStorage.getItem('nivarra_unlocked') === 'true';
  });
  const navigate = useNavigate();

  const handleUnlock = () => {
    localStorage.setItem('nivarra_unlocked', 'true');
    setIsUnlocked(true);
    // Move cleanly past landing to dashboard
    navigate('/dashboard');
  };

  const handleLogout = () => {
    // Securely clear login state and any simulated authentication keys
    localStorage.removeItem('nivarra_unlocked');
    localStorage.removeItem('clerk-db-session');
    
    // Clear temporary caches of diagnostic records, logs, and messages
    localStorage.removeItem('niv_user');
    localStorage.removeItem('niv_logs');
    localStorage.removeItem('niv_harmony');
    localStorage.removeItem('niv_labs');
    localStorage.removeItem('niv_journal');
    localStorage.removeItem('niv_companion_msg');
    localStorage.removeItem('niv_posts');
    localStorage.removeItem('niv_reactions');
    localStorage.removeItem('niv_bookings');
    localStorage.removeItem('niv_prefs');
    localStorage.removeItem('niv_milestones');
    localStorage.removeItem('niv_experiences');
    
    setIsUnlocked(false);
    navigate('/');
  };

  return (
    <Routes>
      {/* LANDING PAGE ROUTE */}
      <Route 
        path="/" 
        element={
          isUnlocked ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LandingPage onUnlock={handleUnlock} />
          )
        } 
      />

      {/* SECURE SUB-SYSTEM SHELL ROUTES */}
      <Route 
        element={
          isUnlocked ? (
            <AppShell onLogout={handleLogout} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/wellness" element={<WellnessPage />} />
        <Route path="/mindspace" element={<MindspacePage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/kitchen" element={<KitchenPage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/plus" element={<PlusPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/share-experience" element={<ShareExperiencePage />} />
      </Route>

      {/* FALLBACK REDIRECTS MAPPING */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeLanguageProvider>
      <CartProvider>
        <Router>
          <AppContent />
        </Router>
      </CartProvider>
    </ThemeLanguageProvider>
  );
}
