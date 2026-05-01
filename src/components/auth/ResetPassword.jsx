import React, { useState } from 'react';
import { Lock, ArrowLeft } from 'lucide-react';

const ResetPassword = ({ onBack, onResetPassword, email }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onResetPassword(email, newPassword);
    } catch (err) {
      setError(err.message || 'Failed to reset password. Please try again.');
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
        <h2 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>Create New Password</h2>
        <p style={{ color: 'var(--text-muted)' }}>Enter a new secure password for your account.</p>
      </div>

      {error && (
        <div style={{ padding: '12px', background: '#fee2e2', color: '#991b1b', borderRadius: '8px', marginBottom: '16px', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="form-group">
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>New Password</label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input 
              type="password" 
              className="form-input" 
              placeholder="Min. 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={isSubmitting}
              required
              style={{ width: '100%', paddingLeft: '44px' }}
            />
          </div>
        </div>

        <div className="form-group">
          <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>Confirm Password</label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input 
              type="password" 
              className="form-input" 
              placeholder="Confirm your new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isSubmitting}
              required
              style={{ width: '100%', paddingLeft: '44px' }}
            />
          </div>
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={isSubmitting || !newPassword || !confirmPassword}
          style={{ width: '100%', padding: '16px', fontSize: '1rem', opacity: (isSubmitting || !newPassword || !confirmPassword) ? 0.7 : 1 }}
        >
          <span>{isSubmitting ? 'Resetting...' : 'Reset Password'}</span>
        </button>
      </div>
    </form>
  );
};

export default ResetPassword;
