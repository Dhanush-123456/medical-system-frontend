import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Calendar, 
  FileText, 
  Users, 
  Settings, 
  Activity,
  Pill,
  X 
} from 'lucide-react';

const Sidebar = ({ user, isOpen, onClose }) => {
  
  const getNavLinks = () => {
    switch(user?.role) {
      case 'admin':
        return [
          { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
          { name: 'User Management', path: '/users', icon: <Users size={20} /> },
          { name: 'System Settings', path: '/settings', icon: <Settings size={20} /> },
        ];
      case 'doctor':
        return [
          { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
          { name: 'Appointments', path: '/appointments', icon: <Calendar size={20} /> },
          { name: 'Patients', path: '/patients', icon: <Users size={20} /> },
          { name: 'Prescriptions', path: '/prescriptions', icon: <Pill size={20} /> },
        ];
      case 'patient':
        return [
          { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
          { name: 'Book Appointment', path: '/appointments', icon: <Calendar size={20} /> },
          { name: 'Medical Records', path: '/records', icon: <FileText size={20} /> },
          { name: 'Prescriptions', path: '/prescriptions', icon: <Pill size={20} /> },
        ];
      case 'pharmacist':
        return [
          { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
          { name: 'Orders Queue', path: '/orders', icon: <Activity size={20} /> },
          { name: 'Inventory', path: '/inventory', icon: <Settings size={20} /> },
        ];
      default:
        return [];
    }
  };

  const links = getNavLinks();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 40
          }}
        />
      )}
      
      <aside 
        className="sidebar glass-panel"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: '260px',
          zIndex: 50,
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid var(--border)'
        }}
      >
        <div style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--primary)' }}>
            <img src="/logo.png" alt="Jeevan Jyoti Hospital Logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
            <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Jeevan Jyoti Hospital</h2>
          </div>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '4px', display: 'flex' }} id="close-mobile-btn">
            <X size={20} className="mobile-only" />
          </button>
        </div>
        
        <nav style={{ flex: 1, padding: '0 16px', marginTop: '16px' }}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => 
                `nav-item ${isActive ? 'active' : ''}`
              }
              onClick={() => { if(window.innerWidth < 768) onClose() }}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                marginBottom: '8px',
                color: isActive ? 'var(--primary-hover)' : 'var(--text-muted)',
                backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                fontWeight: isActive ? '600' : '500',
                transition: 'all 0.2s'
              })}
            >
              {link.icon}
              <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>
        
        <div style={{ padding: '24px', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Logged in as
          </div>
          <div style={{ fontWeight: '600', textTransform: 'capitalize' }}>
            {user?.role} Portal
          </div>
        </div>

        <style>{`
          .nav-item:hover:not(.active) {
            background-color: var(--surface-hover);
            color: var(--text-main);
          }
          .mobile-only { display: none; }
          @media (max-width: 768px) {
            .mobile-only { display: block; }
          }
          @media (min-width: 769px) {
            .sidebar { transform: translateX(0) !important; }
            #close-mobile-btn { display: none; }
          }
        `}</style>
      </aside>
    </>
  );
};

export default Sidebar;
