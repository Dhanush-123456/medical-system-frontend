import React from 'react';
import { Users, UserPlus, Activity, ShieldCheck, MoreVertical, Edit, Trash2, Ban, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UserManagement() {
  const mockUsers = [
    { id: 1, name: 'Dr. Dhanush Gondela', role: 'Doctor', email: 'dhanush@medsync.local', status: 'Active', date: '2023-10-12' },
    { id: 2, name: 'Michael Chen', role: 'Patient', email: 'm.chen92@email.com', status: 'Active', date: '2023-11-05' },
    { id: 3, name: 'Pharm. David Ross', role: 'Pharmacist', email: 'd.ross.rx@medsync.local', status: 'Inactive', date: '2023-09-28' },
    { id: 4, name: 'Emily White', role: 'Patient', email: 'emily.w@email.com', status: 'Active', date: '2023-12-01' },
    { id: 5, name: 'Dr. Dhanush Gondela', role: 'Doctor', email: 'mohith@medsync.local', status: 'Suspended', date: '2023-08-15' }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>User Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage platform access and user roles.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/add-doctor" className="btn btn-success" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Stethoscope size={18} /> Add Doctor
          </Link>
          <button className="btn btn-primary">
            <UserPlus size={18} /> Add Other User
          </button>
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', gap: '16px', background: 'var(--surface-hover)' }}>
          <input type="text" placeholder="Search users by name or email..." className="input-field" style={{ maxWidth: '300px' }} />
          <select className="input-field" style={{ maxWidth: '150px' }}>
            <option>All Roles</option>
            <option>Patient</option>
            <option>Doctor</option>
            <option>Pharmacist</option>
          </select>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--surface)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>User Info</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Role</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Status</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)' }}>Joined Date</th>
                <th style={{ padding: '16px 24px', fontWeight: '500', borderBottom: '1px solid var(--border)', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }} className="user-row hover:bg-slate-50">
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        background: 'var(--primary-light)', color: 'var(--primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: '600'
                      }}>
                        {user.name.charAt(user.name.indexOf('.') > -1 ? user.name.indexOf('.') + 2 : 0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '600' }}>{user.name}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <span style={{
                      padding: '4px 10px', borderRadius: '6px', fontSize: '0.875rem', fontWeight: '500',
                      background: user.role === 'Doctor' ? '#eff6ff' : user.role === 'Patient' ? '#f0fdf4' : '#fefce8',
                      color: user.role === 'Doctor' ? '#1d4ed8' : user.role === 'Patient' ? '#15803d' : '#a16207'
                    }}>
                      {user.role}
                    </span>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <span className={`badge ${user.status === 'Active' ? 'badge-success' : user.status === 'Suspended' ? 'badge-warning' : 'badge-primary'}`} style={{
                      backgroundColor: user.status === 'Suspended' ? '#fee2e2' : undefined,
                      color: user.status === 'Suspended' ? '#b91c1c' : undefined
                    }}>
                      {user.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 24px', color: 'var(--text-muted)' }}>{user.date}</td>
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button className="btn-ghost" style={{ padding: '6px', borderRadius: '4px' }} title="Edit"><Edit size={16} /></button>
                      <button className="btn-ghost" style={{ padding: '6px', borderRadius: '4px', color: 'var(--warning)' }} title="Suspend"><Ban size={16} /></button>
                      <button className="btn-ghost" style={{ padding: '6px', borderRadius: '4px', color: 'var(--danger)' }} title="Delete"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <span>Showing 1 to 5 of {mockUsers.length} entries</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary" style={{ padding: '4px 12px' }}>Previous</button>
            <button className="btn btn-secondary" style={{ padding: '4px 12px' }}>Next</button>
          </div>
        </div>
      </div>
      <style>{`.user-row:hover { background-color: var(--surface-hover); }`}</style>
    </div>
  );
}
