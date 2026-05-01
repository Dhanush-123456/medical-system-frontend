import React from 'react';
import { Calendar, Users, Activity, Video, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DoctorDashboard() {
  const nextAppointment = {
    patient: 'Michael Chen',
    time: '10:30 AM',
    type: 'Video Consultation',
    reason: 'Follow-up for Hypertension',
    imgInitials: 'MC'
  };

  const todayAppointments = [
    { id: 1, patient: 'Michael Chen', time: '10:30 AM', status: 'Next', type: 'Video' },
    { id: 2, patient: 'Sarah Jenkins', time: '11:15 AM', status: 'Pending', type: 'In-person' },
    { id: 3, patient: 'Robert Fox', time: '01:00 PM', status: 'Pending', type: 'Video' },
    { id: 4, patient: 'Emily White', time: '09:00 AM', status: 'Completed', type: 'Video' },
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Doctor Dashboard</h1>
        <p style={{ color: 'var(--text-muted)' }}>Overview of your schedule and patients for today.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 2fr) minmax(250px, 1fr)', gap: '24px', marginBottom: '24px' }}>
        
        {/* Next Appointment Card */}
        <div className="card glass-panel" style={{ padding: '32px', background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)', color: 'white' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}>
              <Clock size={14} style={{ marginRight: '4px' }}/> Upcoming Appt
            </span>
            <span style={{ fontWeight: '600', fontSize: '1.25rem' }}>{nextAppointment.time}</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'white', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: '700' }}>
              {nextAppointment.imgInitials}
            </div>
            <div>
              <h2 style={{ fontSize: '1.75rem', margin: 0 }}>{nextAppointment.patient}</h2>
              <p style={{ opacity: 0.9 }}>{nextAppointment.reason}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/appointments" className="btn" style={{ backgroundColor: 'white', color: 'var(--primary)', flex: 1 }}>
              <Video size={18} /> Start Video Call
            </Link>
            <button className="btn" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}>
              View File
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
            <div style={{ padding: '12px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '12px' }}>
              <Calendar size={28} />
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Today's Appts</p>
              <h3 style={{ fontSize: '1.5rem', margin: 0 }}>8</h3>
            </div>
          </div>
          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
            <div style={{ padding: '12px', background: '#dcfce7', color: '#166534', borderRadius: '12px' }}>
              <CheckCircle size={28} />
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Completed</p>
              <h3 style={{ fontSize: '1.5rem', margin: 0 }}>3</h3>
            </div>
          </div>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '24px' }}>
        
        {/* Today's Schedule */}
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Today's Schedule</h3>
            <Link to="/appointments" className="btn-ghost" style={{ fontSize: '0.875rem' }}>View All</Link>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {todayAppointments.map(appt => (
              <div key={appt.id} style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '16px', borderRadius: '12px', 
                border: appt.status === 'Next' ? '2px solid var(--primary)' : '1px solid var(--border)',
                backgroundColor: appt.status === 'Next' ? 'var(--primary-light)' : 'var(--surface)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ fontWeight: '600', color: appt.status === 'Completed' ? 'var(--text-muted)' : 'var(--text-main)' }}>
                    {appt.time}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', textDecoration: appt.status === 'Completed' ? 'line-through' : 'none' }}>{appt.patient}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{appt.type}</div>
                  </div>
                </div>
                {appt.status === 'Next' && <span className="badge badge-primary">Next</span>}
                {appt.status === 'Completed' && <CheckCircle size={20} className="text-success" />}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            
            <Link to="/prescriptions" style={{ 
              padding: '24px', borderRadius: '12px', border: '1px solid var(--border)', 
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
              textAlign: 'center', transition: 'all 0.2s', backgroundColor: 'var(--surface)'
            }} className="hover:border-primary hover:bg-slate-50">
              <div style={{ padding: '12px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '50%' }}>
                <Activity size={24} />
              </div>
              <span style={{ fontWeight: '500' }}>Write E-Prescription</span>
            </Link>

            <Link to="/patients" style={{ 
              padding: '24px', borderRadius: '12px', border: '1px solid var(--border)', 
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
              textAlign: 'center', transition: 'all 0.2s', backgroundColor: 'var(--surface)'
            }} className="hover:border-primary hover:bg-slate-50">
              <div style={{ padding: '12px', background: '#e0e7ff', color: '#4338ca', borderRadius: '50%' }}>
                <Users size={24} />
              </div>
              <span style={{ fontWeight: '500' }}>Patient Records</span>
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}
