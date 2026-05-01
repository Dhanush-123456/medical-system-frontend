import React, { useState } from 'react';
import { KeyRound, ArrowLeft } from 'lucide-react';

const OTPVerification = ({ onBack, onVerifyOtp, onResendOtp, successMessage, email }) => {
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onVerifyOtp(email, otp);
    } catch (err) {
      setError(err.message || 'Invalid or expired OTP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    try {
      await onResendOtp(email);
    } catch (err) {
      console.error(err);
      setError('Failed to resend OTP.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <button 
        type="button"
        onClick={onBack}
        style={{
          background: 'none', border: 'none', color: 'var(--text-muted)',
          display: 'flex', alignItems: 'center', gap: '8px',
          cursor: 'pointer', padding: 0, marginBottom: '32px', alignSelf: 'flex-start',
          fontSize: '0.875rem'
        }}
        className="btn-back"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>Verify OTP</h2>
        <p style={{ color: 'var(--success)', marginBottom: '8px' }}>{successMessage}</p>
        <p style={{ color: 'var(--text-muted)' }}>We sent a secure code to <strong>{email}</strong></p>
      </div>

      {error && (
        <div style={{ padding: '12px', background: '#fee2e2', color: '#991b1b', borderRadius: '8px', marginBottom: '16px', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}

      <div className="form-group" style={{ marginBottom: '16px' }}>
        <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>Enter 6-digit OTP</label>
        <div style={{ position: 'relative' }}>
          <KeyRound size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g. 123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            disabled={isSubmitting}
            required
            style={{ width: '100%', paddingLeft: '44px', letterSpacing: '4px', fontSize: '1.25rem' }}
          />
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
         <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
           Didn't receive the OTP? <button type="button" className="text-link" style={{ background: 'none', border: 'none', padding: 0 }} onClick={handleResend}>Resend</button>
         </p>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={otp.length !== 6 || isSubmitting}
          style={{ width: '100%', padding: '16px', fontSize: '1rem', opacity: (otp.length === 6 && !isSubmitting) ? 1 : 0.6 }}
        >
          <span>{isSubmitting ? 'Verifying...' : 'Verify and Continue'}</span>
        </button>
      </div>
    </form>
  );
};

export default OTPVerification;
