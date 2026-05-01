import React from 'react';
import { Menu, Bell, User, LogOut } from 'lucide-react';

const Navbar = ({ user, onLogout, onMenuClick }) => {
  return (
    <header 
      className="navbar glass-panel"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 24px',
        marginBottom: '24px',
        position: 'sticky',
        top: '16px',
        zIndex: 30,
        margin: '16px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={onMenuClick}
          className="btn-ghost menu-btn"
          style={{ display: 'none', padding: '8px' }}
        >
          <Menu size={24} />
        </button>
        <h1 style={{ fontSize: '1.25rem', margin: 0 }}>
          Welcome back, {user?.name || user?.role}
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="btn-ghost" style={{ padding: '8px', color: 'var(--text-muted)' }}>
          <Bell size={20} />
        </button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderLeft: '1px solid var(--border)', paddingLeft: '16px' }}>
          <div style={{ 
            width: '36px', height: '36px', 
            borderRadius: '50%', backgroundColor: 'var(--primary-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--primary)'
          }}>
            <User size={20} />
          </div>
          <div className="user-info" style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{user?.name || 'User'}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{user?.role}</span>
          </div>
          
          <button 
            onClick={onLogout}
            className="btn-ghost" 
            style={{ padding: '8px', color: 'var(--danger)', marginLeft: '8px' }}
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .menu-btn { display: block !important; }
          .user-info { display: none !important; }
          .navbar { padding: 12px 16px !important; margin: 8px !important; }
          h1 { font-size: 1rem !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
