import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const AppLayout = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="app-container">
      <Sidebar user={user} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="main-content" style={{ marginLeft: sidebarOpen ? '260px' : '0' }}>
        <Navbar user={user} onLogout={onLogout} onMenuClick={toggleSidebar} />
        
        <main className="p-6 animate-fade-in" style={{ padding: '24px' }}>
          <Outlet />
        </main>
      </div>

      {/* Basic responsive layout override for sidebar */}
      <style>{`
        @media (min-width: 769px) {
          .main-content {
            margin-left: 260px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AppLayout;
