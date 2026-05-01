import React, { useState } from 'react';
import { Search, FileText, Activity, Droplet, HeartPulse, FilePieChart, ExternalLink } from 'lucide-react';

export default function DoctorPatients() {
  const [activePatient, setActivePatient] = useState(null);

  const patients = [
    { id: 1, name: 'Michael Chen', age: 42, gender: 'Male', blood: 'O+', lastVisit: '10:30 AM Today', condition: 'Hypertension' },
    { id: 2, name: 'Sarah Jenkins', age: 28, gender: 'Female', blood: 'A-', lastVisit: '2 weeks ago', condition: 'Allergic Rhinitis' },
    { id: 3, name: 'Robert Fox', age: 55, gender: 'Male', blood: 'B+', lastVisit: '1 month ago', condition: 'Type 2 Diabetes' },
  ];

  return (
    <div style={{ display: 'flex', gap: '24px', height: 'calc(100vh - 120px)' }}>
      {/* Patient List Sidebar */}
      <div className="card" style={{ width: '320px', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>My Patients</h2>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-muted)' }} />
            <input type="text" className="input-field" placeholder="Search patients..." style={{ paddingLeft: '36px' }} />
          </div>
        </div>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {patients.map(p => (
            <div 
              key={p.id} 
              onClick={() => setActivePatient(p)}
              style={{ 
                padding: '16px 20px', borderBottom: '1px solid var(--border)', cursor: 'pointer',
                backgroundColor: activePatient?.id === p.id ? 'var(--primary-light)' : 'transparent',
                borderLeft: activePatient?.id === p.id ? '4px solid var(--primary)' : '4px solid transparent',
                transition: 'all 0.2s'
              }}
              className="hover:bg-slate-50"
            >
              <div style={{ fontWeight: '600', marginBottom: '4px', color: activePatient?.id === p.id ? 'var(--primary-hover)' : 'var(--text-main)' }}>
                {p.name}
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', gap: '8px' }}>
                <span>{p.age}y</span> • <span>{p.gender}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Patient Detail View */}
      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {activePatient ? (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Header */}
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-hover)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {activePatient.name.charAt(0)}{activePatient.name.split(' ')[1]?.charAt(0)}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.75rem', margin: 0 }}>{activePatient.name}</h2>
                  <p style={{ color: 'var(--text-muted)' }}>Patient ID: PT-{activePatient.id}920X | {activePatient.age} yrs, {activePatient.gender}</p>
                </div>
              </div>
              <button className="btn btn-primary">Edit Profile</button>
            </div>

            {/* Content */}
            <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '16px', color: 'var(--text-muted)' }}>Vitals & Context</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
                <div style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Droplet size={24} className="text-danger" />
                  <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Blood</p><p style={{ fontWeight: '600' }}>{activePatient.blood}</p></div>
                </div>
                <div style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <HeartPulse size={24} className="text-primary" />
                  <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Heart Rate</p><p style={{ fontWeight: '600' }}>72 bpm</p></div>
                </div>
                <div style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Activity size={24} className="text-warning" />
                  <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Condition</p><p style={{ fontWeight: '600' }}>{activePatient.condition}</p></div>
                </div>
                <div style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <FileText size={24} className="text-success" />
                  <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Last Visit</p><p style={{ fontWeight: '600' }}>{activePatient.lastVisit}</p></div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
                <div>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '16px', borderBottom: '2px solid var(--primary)', display: 'inline-block', paddingBottom: '4px' }}>Medical History</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontWeight: '600' }}>Follow-up Consultation</span>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Oct 12, 2023</span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Patient reported mild headaches in the evening. Blood pressure measured at 135/85. Adjusted medication dosage slightly.</p>
                      <button className="btn-ghost" style={{ marginTop: '12px', padding: '4px 0', fontSize: '0.875rem' }}><ExternalLink size={14}/> View Full Notes</button>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '16px', borderBottom: '2px solid var(--primary)', display: 'inline-block', paddingBottom: '4px' }}>Recent Lab Results</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }}>
                      <FilePieChart size={24} className="text-primary" />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>Comprehensive Metabolic Panel</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Oct 10, 2023</div>
                      </div>
                      <button className="btn-secondary" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>View</button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
            <Users size={64} style={{ marginBottom: '16px', opacity: 0.2 }} />
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>No Patient Selected</h2>
            <p>Select a patient from the list to view their full medical records and history.</p>
          </div>
        )}
      </div>
    </div>
  );
}
