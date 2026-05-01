import React, { useState } from 'react';
import { Mail, ArrowLeft } from 'lucide-react';

const ForgotPassword = ({ onBack, onSendOtp, initialEmail = '' }) => {
  const [email, setEmail] = useState(initialEmail);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError("Please enter your registered email or phone.");
      return;
    }
    
    // Basic contact validation
    if (email.length < 5) {
      setError("Please enter a valid email address or phone number.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSendOtp(email);
    } catch (err) {
      setError(err.message || 'Failed to send OTP. Please try again.');
    } finally {
      setIsSubmitting(false);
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
        <h2 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>Reset Password</h2>
        <p style={{ color: 'var(--text-muted)' }}>Enter your registered email or phone number to receive a One-Time Password (OTP) for resetting your password.</p>
      </div>

      {error && (
        <div style={{ padding: '12px', background: '#fee2e2', color: '#991b1b', borderRadius: '8px', marginBottom: '16px', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}

      <div className="form-group">
        <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>Email Address or Phone Number</label>
        <div style={{ position: 'relative' }}>
          <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input 
            type="text" 
            className="form-input" 
            placeholder="Enter your registered email or phone"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            required
            style={{ width: '100%', paddingLeft: '44px' }}
          />
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={isSubmitting}
          style={{ width: '100%', padding: '16px', fontSize: '1rem', opacity: isSubmitting ? 0.7 : 1 }}
        >
          <span>{isSubmitting ? 'Sending...' : 'Send OTP'}</span>
        </button>
      </div>
    </form>
  );
};

export default ForgotPassword;
