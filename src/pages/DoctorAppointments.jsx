import React, { useState } from 'react';
import { Calendar as CalendarIcon, Video, Phone, Mic, MicOff, VideoOff, PhoneOff, Maximize, MessageSquare } from 'lucide-react';

export default function DoctorAppointments() {
  const [activeCall, setActiveCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);

  if (activeCall) {
    return (
      <div style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
        backgroundColor: '#0f172a', zIndex: 100,
        display: 'flex', flexDirection: 'column'
      }}>
        {/* Mock Video Grid */}
        <div style={{ flex: 1, padding: '24px', display: 'flex', gap: '24px', position: 'relative' }}>
          
          <div style={{ 
            flex: 1, backgroundColor: '#1e293b', borderRadius: '24px', overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
            border: '1px solid #334155'
          }}>
            <div style={{ textAlign: 'center', color: 'white' }}>
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#334155', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>MC</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '500' }}>Michael Chen (Patient)</h3>
              <p style={{ color: '#94a3b8' }}>Connected securely • 10:32 AM</p>
            </div>
            <div style={{ position: 'absolute', bottom: '24px', left: '24px', backgroundColor: 'rgba(0,0,0,0.5)', padding: '8px 16px', borderRadius: '8px', color: 'white', backdropFilter: 'blur(10px)' }}>
              Michael Chen
            </div>
          </div>

          <div style={{ 
            position: 'absolute', bottom: '40px', right: '40px', width: '240px', height: '160px', 
            backgroundColor: '#334155', borderRadius: '16px', border: '2px solid white',
            overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'
          }}>
            {videoOn ? (
              <div style={{ textAlign: 'center' }}>You</div>
            ) : (
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>DR</div>
            )}
          </div>
        </div>

        {/* Video Controls */}
        <div style={{ 
          height: '100px', backgroundColor: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px',
          borderTop: '1px solid #1e293b'
        }}>
          <button onClick={() => setMicOn(!micOn)} style={{ 
            width: '56px', height: '56px', borderRadius: '50%', border: 'none', cursor: 'pointer',
            backgroundColor: micOn ? '#334155' : '#ef4444', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s'
          }}>
            {micOn ? <Mic size={24} /> : <MicOff size={24} />}
          </button>
          <button onClick={() => setVideoOn(!videoOn)} style={{ 
            width: '56px', height: '56px', borderRadius: '50%', border: 'none', cursor: 'pointer',
            backgroundColor: videoOn ? '#334155' : '#ef4444', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s'
          }}>
            {videoOn ? <Video size={24} /> : <VideoOff size={24} />}
          </button>
          <button onClick={() => setActiveCall(false)} style={{ 
            width: '80px', height: '56px', borderRadius: '28px', border: 'none', cursor: 'pointer',
            backgroundColor: '#ef4444', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s', padding: '0 24px'
          }}>
            <PhoneOff size={24} />
          </button>
          <button style={{ 
            width: '56px', height: '56px', borderRadius: '50%', border: 'none', cursor: 'pointer',
            backgroundColor: '#334155', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s'
          }}>
            <MessageSquare size={24} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Appointments</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your schedule and conduct virtual consultations.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', background: 'var(--surface)', padding: '4px', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <button className="btn" style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '6px 16px' }}>Upcoming</button>
          <button className="btn-ghost" style={{ padding: '6px 16px' }}>Completed</button>
        </div>
      </div>

      <div className="card" style={{ padding: '32px', textAlign: 'center', marginBottom: '24px', background: 'linear-gradient(to right, var(--primary-light), var(--surface))' }}>
        <div style={{ display: 'inline-flex', padding: '16px', background: 'white', borderRadius: '50%', color: 'var(--primary)', marginBottom: '16px', boxShadow: 'var(--shadow-sm)' }}>
          <Video size={36} />
        </div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Your next patient is ready</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px', maxWidth: '400px', margin: '0 auto 24px' }}>
          Michael Chen is waiting in the virtual lobby for his 10:30 AM follow-up consultation.
        </p>
        <button className="btn btn-primary" onClick={() => setActiveCall(true)} style={{ padding: '12px 32px', fontSize: '1.125rem', borderRadius: 'var(--radius-full)' }}>
          <Video size={20} /> Join Virtual Consultation
        </button>
      </div>

      <div className="card">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Upcoming Appointments (Today)</h3>
        </div>
        <div>
          {[
            { id: 1, patient: 'Michael Chen', time: '10:30 AM - 11:00 AM', type: 'Video', status: 'In Lobby' },
            { id: 2, patient: 'Sarah Jenkins', time: '11:15 AM - 12:00 PM', type: 'In-person', status: 'Confirmed' },
            { id: 3, patient: 'Robert Fox', time: '01:00 PM - 01:30 PM', type: 'Video', status: 'Confirmed' },
          ].map(appt => (
            <div key={appt.id} style={{ 
              padding: '20px 24px', borderBottom: '1px solid var(--border)', 
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              backgroundColor: appt.status === 'In Lobby' ? 'var(--secondary-light)' : 'transparent'
            }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ width: '64px', textAlign: 'center' }}>
                  <div style={{ fontWeight: '600', fontSize: '1.125rem', color: 'var(--primary)' }}>{appt.time.split(' ')[0]}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{appt.time.split(' ')[1]}</div>
                </div>
                <div style={{ width: '1px', height: '40px', backgroundColor: 'var(--border)' }}></div>
                <div>
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '4px' }}>{appt.patient}</h4>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {appt.type === 'Video' ? <Video size={14} /> : <CalendarIcon size={14} />} {appt.type}
                    </span>
                    <span className={`badge ${appt.status === 'In Lobby' ? 'badge-success' : 'badge-primary'}`}>
                      {appt.status}
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn btn-secondary">Reschedule</button>
                {appt.type === 'Video' && (
                   <button className="btn btn-primary" onClick={() => setActiveCall(true)}>Join</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
