import React from 'react';
import { Save, Shield, Database, Bell, Mail } from 'lucide-react';

export default function PlatformSettings() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Platform Settings</h1>
        <p style={{ color: 'var(--text-muted)' }}>Configure core system behavior and modules.</p>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Shield className="text-primary" />
          <h2 style={{ fontSize: '1.125rem', margin: 0 }}>Security Configuration</h2>
        </div>
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'center' }}>
            <div>
              <label className="label">Require Two-Factor Authentication</label>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Enforce 2FA for all medical staff (Doctors, Pharmacists).</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '26px' }}>
                <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                <span style={{ 
                  position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, 
                  backgroundColor: 'var(--primary)', transition: '.4s', borderRadius: '34px'
                }}>
                  <span style={{
                    position: 'absolute', height: '20px', width: '20px', left: '26px', bottom: '3px',
                    backgroundColor: 'white', transition: '.4s', borderRadius: '50%'
                  }}></span>
                </span>
              </label>
            </div>
          </div>
          <hr style={{ border: 0, borderTop: '1px solid var(--border)' }} />
          <div>
            <label className="label">Session Timeout (minutes)</label>
            <input type="number" className="input-field" defaultValue={30} style={{ maxWidth: '200px' }} />
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Mail className="text-primary" />
          <h2 style={{ fontSize: '1.125rem', margin: 0 }}>Email & Notifications</h2>
        </div>
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label className="label">System Reply-To Address</label>
            <input type="email" className="input-field" defaultValue="noreply@medsync.local" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', alignItems: 'center' }}>
            <div>
              <label className="label">Send Welcome Emails Automatically</label>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
        <button className="btn btn-secondary">Cancel</button>
        <button className="btn btn-primary">
          <Save size={18} /> Save Settings
        </button>
      </div>
    </div>
  );
}
