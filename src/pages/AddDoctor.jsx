import React, { useState } from 'react';
import { ArrowLeft, Stethoscope, Mail, Lock, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AddDoctor() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialization: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const specializations = [
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Gynecology',
    'Dermatology',
    'General Practice',
    'Surgery',
    'Psychiatry',
    'Oncology',
    'Radiology',
    'Pathology',
    'Dental Medicine',
    'ENT (Otolaryngology)',
    'Other',
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Doctor name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and numbers';
    }

    if (!formData.specialization) {
      newErrors.specialization = 'Specialization is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call to create doctor account
      await new Promise(resolve => setTimeout(resolve, 1500));

      setSuccessMessage('Doctor account created successfully!');
      setFormData({ name: '', email: '', password: '', specialization: '' });

      // Redirect after success
      setTimeout(() => {
        navigate('/users');
      }, 2000);
    } catch (error) {
      console.error(error);
      setErrors({ submit: 'Failed to create doctor account. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <button
        onClick={() => navigate('/')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'none',
          border: 'none',
          color: 'var(--primary)',
          cursor: 'pointer',
          fontSize: '1rem',
          marginBottom: '24px',
          padding: '8px',
        }}
      >
        <ArrowLeft size={20} />
        Back to Dashboard
      </button>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'var(--success-light)',
              color: 'var(--success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Stethoscope size={28} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Add New Doctor</h1>
              <p style={{ color: 'var(--text-muted)' }}>Create a new doctor account with professional credentials</p>
            </div>
          </div>
        </div>

        {successMessage && (
          <div style={{
            padding: '16px',
            background: '#f0fdf4',
            border: '1px solid #86efac',
            borderRadius: '8px',
            display: 'flex',
            gap: '12px',
            marginBottom: '24px',
            color: '#166534',
          }}>
            <CheckCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Success!</strong>
              <p style={{ fontSize: '0.875rem', margin: '4px 0 0 0' }}>{successMessage}</p>
            </div>
          </div>
        )}

        {errors.submit && (
          <div style={{
            padding: '16px',
            background: '#fee2e2',
            border: '1px solid #fca5a5',
            borderRadius: '8px',
            display: 'flex',
            gap: '12px',
            marginBottom: '24px',
            color: '#991b1b',
          }}>
            <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Error</strong>
              <p style={{ fontSize: '0.875rem', margin: '4px 0 0 0' }}>{errors.submit}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="card" style={{ padding: '32px' }}>
            {/* Name Field */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Dr. John Doe"
                className="input-field"
                style={{
                  width: '100%',
                  borderColor: errors.name ? 'var(--danger)' : undefined,
                }}
              />
              {errors.name && (
                <p style={{ color: 'var(--danger)', fontSize: '0.875rem', marginTop: '6px' }}>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: '500' }}>
                <Mail size={16} /> Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="doctor@medsync.local"
                className="input-field"
                style={{
                  width: '100%',
                  borderColor: errors.email ? 'var(--danger)' : undefined,
                }}
              />
              {errors.email && (
                <p style={{ color: 'var(--danger)', fontSize: '0.875rem', marginTop: '6px' }}>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: '500' }}>
                <Lock size={16} /> Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Set a strong password"
                className="input-field"
                style={{
                  width: '100%',
                  borderColor: errors.password ? 'var(--danger)' : undefined,
                }}
              />
              {errors.password && (
                <p style={{ color: 'var(--danger)', fontSize: '0.875rem', marginTop: '6px' }}>
                  {errors.password}
                </p>
              )}
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                Password must be at least 8 characters with uppercase, lowercase, and numbers
              </p>
            </div>

            {/* Specialization Field */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: '500' }}>
                <BookOpen size={16} /> Medical Specialization
              </label>
              <select
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                className="input-field"
                style={{
                  width: '100%',
                  borderColor: errors.specialization ? 'var(--danger)' : undefined,
                }}
              >
                <option value="">Select a specialization</option>
                {specializations.map(spec => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
              {errors.specialization && (
                <p style={{ color: 'var(--danger)', fontSize: '0.875rem', marginTop: '6px' }}>
                  {errors.specialization}
                </p>
              )}
            </div>

            {/* Form Actions */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn btn-secondary"
                style={{ flex: 1 }}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating Account...' : 'Create Doctor Account'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
