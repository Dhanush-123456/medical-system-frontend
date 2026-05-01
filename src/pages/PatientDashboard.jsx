import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, Clock, FileText, Activity, AlertCircle, Pill, Search, MapPin, Video, PlayCircle } from 'lucide-react';

export default function PatientDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const getActiveTab = () => {
    if (location.pathname.includes('/appointments')) return 'appointments';
    if (location.pathname.includes('/records')) return 'records';
    if (location.pathname.includes('/prescriptions')) return 'prescriptions';
    return 'overview';
  };

  const activeTab = getActiveTab();

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'appointments', label: 'Book & Manage' },
    { id: 'records', label: 'Medical Records' },
    { id: 'prescriptions', label: 'E-Prescriptions' }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>My Health Portal</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your appointments, health records, and prescriptions.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/appointments')}>
          <Calendar size={18} /> Book Appointment
        </button>
      </div>

      {/* Custom Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border)', marginBottom: '32px', overflowX: 'auto' }}>
        {tabs.map(tab => (
          <button 
            key={tab.id}
            onClick={() => navigate(tab.id === 'overview' ? '/' : `/${tab.id}`)}
            style={{
              padding: '12px 24px', background: 'none', border: 'none', cursor: 'pointer',
              fontWeight: 500, fontSize: '1rem', whiteSpace: 'nowrap',
              color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
              borderBottom: activeTab === tab.id ? '3px solid var(--primary)' : '3px solid transparent',
              transition: 'all 0.2s'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- OVERVIEW TAB --- */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '24px' }}>
          
          <div className="card" style={{ padding: '32px', gridColumn: '1 / -1', background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)', color: 'white' }}>
            <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', marginBottom: '16px' }}>Upcoming Appointment</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
              <div>
                <h2 style={{ fontSize: '2rem', margin: 0, marginBottom: '8px' }}>Dr. Dhanush gondela</h2>
                <div style={{ display: 'flex', gap: '16px', fontSize: '1.125rem', opacity: 0.9 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={18}/> Tomorrow, 10:00 AM</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Video size={18}/> Virtual Consultation</span>
                </div>
              </div>
              <button className="btn" style={{ backgroundColor: 'white', color: 'var(--primary)', padding: '12px 24px', fontSize: '1.125rem' }}>
                <PlayCircle size={20}/> Join Lobby
              </button>
            </div>
          </div>

          <div className="card" style={{ padding: '24px' }}>
             <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}><Activity className="text-primary"/> Health Summary</h3>
             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ padding: '16px', background: 'var(--surface-hover)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Blood Type</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>O+</p>
                </div>
                <div style={{ padding: '16px', background: 'var(--surface-hover)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Weight</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>72 kg</p>
                </div>
                <div style={{ padding: '16px', background: 'var(--surface-hover)', borderRadius: '12px', border: '1px solid var(--border)', gridColumn: '1 / -1' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Recent Vitals (Oct 10)</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 500 }}>BP: 120/80</span>
                    <span style={{ fontWeight: 500 }}>HR: 75 bpm</span>
                  </div>
                </div>
             </div>
          </div>

          <div className="card" style={{ padding: '24px' }}>
             <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}><Pill className="text-warning"/> Active Prescriptions</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
               <div style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <div>
                   <h4 style={{ fontWeight: 600, margin: 0 }}>Amoxicillin 500mg</h4>
                   <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>2x Daily • 3 days left</p>
                 </div>
                 <span className="badge badge-success">Active</span>
               </div>
                <div style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <div>
                   <h4 style={{ fontWeight: 600, margin: 0 }}>Ibuprofen 400mg</h4>
                   <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>As needed for pain</p>
                 </div>
                 <span className="badge badge-success">Active</span>
               </div>
               <button className="btn-ghost" style={{ marginTop: '8px' }} onClick={() => navigate('/prescriptions')}>View All Rx & Refills</button>
             </div>
          </div>

        </div>
      )}

      {/* --- APPOINTMENTS TAB --- */}
      {activeTab === 'appointments' && (
        <div>
          <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Book a New Appointment</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <label className="label">Specialty / Department</label>
                <select className="input-field">
                  <option>General Practice</option>
                  <option>Cardiology</option>
                  <option>Dermatology</option>
                  <option>Pediatrics</option>
                </select>
              </div>
              <div>
                <label className="label">Consultation Type</label>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <label style={{ flex: 1, padding: '12px', border: '2px solid var(--primary)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--primary-light)' }}>
                    <input type="radio" name="loc" defaultChecked style={{ accentColor: 'var(--primary)' }}/> <Video size={18}/> Virtual
                  </label>
                   <label style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input type="radio" name="loc" style={{ accentColor: 'var(--primary)' }}/> <MapPin size={18}/> In-person
                  </label>
                </div>
              </div>
              <div>
                <label className="label">Select Doctor</label>
                <select className="input-field">
                  <option>Any Available Doctor</option>
                  <option>Dr. Dhanush gondela</option>
                  <option>Dr. Mohith</option>
                </select>
              </div>
              <div>
                <label className="label">Preferred Date</label>
                <input type="date" className="input-field" />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="label">Reason for Visit</label>
                <textarea className="input-field" rows="3" placeholder="Briefly describe your symptoms or reason for consulting..."></textarea>
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn btn-primary" style={{ padding: '12px 32px' }}>Search Availability</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- RECORDS TAB --- */}
      {activeTab === 'records' && (
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-hover)' }}>
            <h3 style={{ margin: 0 }}>Medical History & Lab Reports</h3>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-muted)' }} />
              <input type="text" className="input-field" placeholder="Search records..." style={{ paddingLeft: '36px', height: '36px' }} />
            </div>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Date</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Record Type</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Provider</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: 'Oct 10, 2023', type: 'Complete Blood Count (CBC) Lab Result', doctor: 'CityPath Labs' },
                { date: 'Sep 15, 2023', type: 'General Consultation Note', doctor: 'Dr. Dhanush gondela' },
                { date: 'Aug 02, 2023', type: 'Dermatology Assessment', doctor: 'Dr. Vinay' },
              ].map((rec, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }} className="hover:bg-slate-50">
                  <td style={{ padding: '16px 24px', color: 'var(--text-muted)' }}>{rec.date}</td>
                  <td style={{ padding: '16px 24px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={18} className="text-primary" /> {rec.type}
                  </td>
                  <td style={{ padding: '16px 24px' }}>{rec.doctor}</td>
                  <td style={{ padding: '16px 24px' }}>
                    <button className="btn-secondary" style={{ padding: '4px 12px', fontSize: '0.875rem' }}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* --- PRESCRIPTIONS TAB --- */}
      {activeTab === 'prescriptions' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr)', gap: '16px' }}>
          {[
            { name: 'Amoxicillin 500mg', instructions: 'Take 1 capsule 3 times a day after meals', status: 'Active', doc: 'Dr. Dhanush gondela', date: 'Oct 12, 2023' },
            { name: 'Lisinopril 10mg', instructions: 'Take 1 tablet daily in the morning', status: 'Active', doc: 'Dr. Mohith', date: 'Sep 05, 2023' },
            { name: 'Azithromycin 250mg', instructions: 'Take 2 tablets first day, then 1 tablet daily', status: 'Expired', doc: 'Dr. Dhanush gondela', date: 'Jan 15, 2023' },
          ].map((rx, i) => (
            <div key={i} className="card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: rx.status === 'Expired' ? 0.6 : 1 }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ padding: '16px', borderRadius: '12px', background: 'var(--surface-hover)', border: '1px solid var(--border)' }}>
                  <Pill size={32} className={rx.status === 'Active' ? 'text-primary' : 'text-muted'} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                    <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{rx.name}</h3>
                    <span className={`badge ${rx.status === 'Active' ? 'badge-success' : ''}`} style={{ backgroundColor: rx.status !== 'Active' ? 'var(--border)' : undefined }}>{rx.status}</span>
                  </div>
                  <p style={{ color: 'var(--text-main)', fontWeight: 500, marginBottom: '4px' }}>{rx.instructions}</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>Prescribed by {rx.doc} on {rx.date}</p>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button className="btn btn-primary" disabled={rx.status === 'Expired'}>Order Refill</button>
                <button className="btn-ghost" style={{ border: '1px solid var(--border)' }}>View PDF</button>
              </div>
            </div>
          ))}
        </div>
      )}
      
    </div>
  );
}
