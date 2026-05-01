import React from 'react';
import { Users, Activity, CalendarCheck, FileText, ArrowUpRight, ArrowDownRight, Stethoscope, AlertTriangle, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard({ user }) {
  const stats = [
    { title: 'Total Users', value: '12,450', change: '+12%', isPositive: true, icon: <Users size={24} className="text-primary" /> },
    { title: 'Active Doctors', value: '342', change: '+3.2%', isPositive: true, icon: <Activity size={24} className="text-success" /> },
    { title: 'Today\'s Consultations', value: '891', change: '-2.4%', isPositive: false, icon: <CalendarCheck size={24} className="text-warning" /> },
    { title: 'E-Prescriptions Added', value: '1,204', change: '+8.1%', isPositive: true, icon: <FileText size={24} className="text-primary" /> },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Platform Overview</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome to the admin control panel. Here's what's happening today.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/add-doctor" className="btn btn-success" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Stethoscope size={18} /> Add New Doctor
          </Link>
          <Link to="/settings" className="btn btn-secondary">Platform Settings</Link>
          <Link to="/users" className="btn btn-primary">Manage Users</Link>
        </div>
      </div>

      {/* Security Warning for Default Admin */}
      {user?.isDefaultAdmin && (
        <div style={{
          padding: '16px',
          background: '#fee2e2',
          border: '2px solid #fca5a5',
          borderRadius: '8px',
          marginBottom: '24px',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start',
        }}>
          <AlertTriangle size={20} style={{ color: '#991b1b', flexShrink: 0, marginTop: '2px' }} />
          <div style={{ flex: 1 }}>
            <strong style={{ color: '#991b1b' }}>Security Alert: Using Default Admin Account</strong>
            <p style={{ fontSize: '0.875rem', color: '#b91c1c', margin: '6px 0 0 0' }}>
              You are logged in with the default administrator credentials. For the security of your platform, it is strongly recommended to change your password immediately.
            </p>
            <Link to="/change-password" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '12px',
              padding: '8px 16px',
              background: '#dc2626',
              color: 'white',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              transition: 'background 0.2s',
            }}>
              <Lock size={16} /> Change Password Now
            </Link>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {stats.map((stat, i) => (
          <div key={i} className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ padding: '12px', background: 'var(--primary-light)', borderRadius: '12px', color: 'var(--primary)' }}>
                {stat.icon}
              </div>
              <span className={`badge ${stat.isPositive ? 'badge-success' : 'badge-warning'}`} style={{ display: 'flex', gap: '4px' }}>
                {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </span>
            </div>
            <div>
              <h3 style={{ fontSize: '2rem', marginBottom: '4px' }}>{stat.value}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Recent Activity</h3>
          <div style={{ borderLeft: '2px solid var(--border)', marginLeft: '12px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[
              { time: '10 mins ago', title: 'New Doctor Registration', desc: 'Dr. Dhanush Gondela registered and is pending approval.' },
              { time: '1 hour ago', title: 'System Backup Completed', desc: 'Automated database backup completed successfully.' },
              { time: '3 hours ago', title: 'High Traffic Alert', desc: 'More than 500 concurrent users detected on the platform.' },
              { time: '1 day ago', title: 'Platform Update', desc: 'Deployed version 2.4.1 to production.' },
            ].map((activity, i) => (
              <div key={i} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-29px', top: '4px', width: '16px', height: '16px', borderRadius: '50%', background: 'white', border: '2px solid var(--primary)' }}></div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>{activity.time}</span>
                <h4 style={{ fontSize: '1rem', marginTop: '4px', marginBottom: '4px' }}>{activity.title}</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{activity.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>System Health</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { name: 'API Services', status: 'Operational', val: 99 },
              { name: 'Database Clusters', status: 'Operational', val: 85 },
              { name: 'Video Consultation Servers', status: 'Heavy Load', val: 72 },
              { name: 'Payment Gateway', status: 'Operational', val: 100 },
            ].map((sys, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: '500' }}>{sys.name}</span>
                  <span style={{ fontSize: '0.875rem', color: sys.val < 80 ? 'var(--warning)' : 'var(--success)' }}>
                    {sys.status}
                  </span>
                </div>
                <div style={{ height: '8px', background: 'var(--surface-hover)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${sys.val}%`, background: sys.val < 80 ? 'var(--warning)' : 'var(--success)', borderRadius: '4px' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
