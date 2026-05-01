import React from 'react';
import { Pill, FileCheck, Plus, Check } from 'lucide-react';

export default function DoctorPrescriptions() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Create E-Prescription</h1>
        <p style={{ color: 'var(--text-muted)' }}>Digitally prescribe medications securely linked to the patient's record.</p>
      </div>

      <div className="card" style={{ padding: '32px' }}>
        
        <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
          <div style={{ flex: 1 }}>
            <label className="label">Patient Name</label>
            <select className="input-field">
              <option disabled>Select a patient...</option>
              <option>Michael Chen (PT-1920X)</option>
              <option>Sarah Jenkins (PT-2841Y)</option>
              <option>Robert Fox (PT-5510Z)</option>
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label className="label">Date</label>
            <input type="date" className="input-field" defaultValue={new Date().toISOString().split('T')[0]} />
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Pill size={20} className="text-primary" /> Prescribed Medications
            </h3>
            <button className="btn btn-secondary btn-sm" style={{ padding: '6px 12px' }}><Plus size={16} /> Add Drug</button>
          </div>

          <div style={{ border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
            {/* Form row mockup */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 2fr', gap: '1px', background: 'var(--border)' }}>
              <div style={{ background: 'var(--surface)', padding: '16px' }}>
                <label className="label" style={{ fontSize: '0.75rem' }}>Medication Name</label>
                <input type="text" className="input-field" defaultValue="Amoxicillin" />
              </div>
              <div style={{ background: 'var(--surface)', padding: '16px' }}>
                <label className="label" style={{ fontSize: '0.75rem' }}>Dosage</label>
                <input type="text" className="input-field" defaultValue="500mg" />
              </div>
              <div style={{ background: 'var(--surface)', padding: '16px' }}>
                <label className="label" style={{ fontSize: '0.75rem' }}>Frequency</label>
                <select className="input-field">
                  <option>1x Daily</option>
                  <option>2x Daily</option>
                  <option selected>3x Daily</option>
                </select>
              </div>
              <div style={{ background: 'var(--surface)', padding: '16px' }}>
                <label className="label" style={{ fontSize: '0.75rem' }}>Instructions / Duration</label>
                <input type="text" className="input-field" defaultValue="Take after meals for 7 days" />
              </div>
            </div>
            {/* Second row mockup */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 2fr', gap: '1px', background: 'var(--border)' }}>
               <div style={{ background: 'var(--surface)', padding: '16px' }}>
                <input type="text" className="input-field" defaultValue="Lisinopril" />
              </div>
              <div style={{ background: 'var(--surface)', padding: '16px' }}>
                <input type="text" className="input-field" defaultValue="10mg" />
              </div>
              <div style={{ background: 'var(--surface)', padding: '16px' }}>
                <select className="input-field">
                  <option selected>1x Daily</option>
                  <option>2x Daily</option>
                </select>
              </div>
              <div style={{ background: 'var(--surface)', padding: '16px' }}>
                <input type="text" className="input-field" defaultValue="Take in the morning" />
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <label className="label">Doctor's Notes (Visible to Pharmacist)</label>
          <textarea className="input-field" rows="4" placeholder="Additional instructions..." defaultValue="Patient reported mild sensitivity to penicillin family previously, but Amoxicillin has been tolerated well in the last course. Monitor closely."></textarea>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success)', fontSize: '0.875rem', marginRight: 'auto' }}>
            <Check size={18} /> Digital Signature Attached Automatically
          </div>
          <button className="btn btn-secondary">Save as Draft</button>
          <button className="btn btn-primary" style={{ padding: '12px 24px' }}>
            <FileCheck size={20} /> Authorize & Send to Pharmacy
          </button>
        </div>

      </div>
    </div>
  );
}
