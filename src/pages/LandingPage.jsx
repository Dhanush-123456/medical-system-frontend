import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Mail, MapPin, Calendar, Users, Activity, HeartPulse, Stethoscope, Clock, CheckCircle } from 'lucide-react';

// Simple Hook for animated counters
function useCounter(end, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);
  
  return count;
}

export default function LandingPage() {
  const navigate = useNavigate();
  
  // Stats Counters
  const patientsTreated = useCounter(15420);
  const surgeriesDone = useCounter(3250);
  const bedsAvailable = useCounter(450);
  
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', doctor: '', date: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleBooking = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', doctor: '', date: '' });
  };

  return (
    <div style={{ fontFamily: 'var(--font-family, Inter, sans-serif)', color: 'var(--text-main)', background: '#fff' }}>
      {/* Top Banner Contact Info */}
      <div style={{ background: 'var(--primary)', color: 'white', padding: '8px 24px', display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
        <div style={{ display: 'flex', gap: '24px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={14} /> +91 93902 61528</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} /> contact@jeevanjyotihospital.com</span>
        </div>
        <div>
          <span>Emergency: 108</span>
        </div>
      </div>

      {/* 1. Header / Navigation Bar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 48px', boxShadow: 'var(--shadow-sm)', position: 'sticky', top: 0, background: 'white', zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src="/logo.png" alt="Jeevan Jyothi Hospital Logo" style={{ width: '48px', height: '48px', objectFit: 'contain' }} />
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, color: 'var(--primary)' }}>Jeevan Jyothi</h1>
            <span style={{ fontSize: '0.875rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '1px' }}>HOSPITAL</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center', fontWeight: '500' }}>
          <a href="#home" style={{ color: 'var(--primary)' }}>Home</a>
          <a href="#about" style={{ transition: 'color 0.2s', color: 'var(--text-main)' }}>About</a>
          <a href="#specialties" style={{ transition: 'color 0.2s', color: 'var(--text-main)' }}>Services</a>
          <a href="#doctors" style={{ transition: 'color 0.2s', color: 'var(--text-main)' }}>Doctors</a>
          <a href="#contact" style={{ transition: 'color 0.2s', color: 'var(--text-main)' }}>Contact</a>
        </div>
        
        <div style={{ display: 'flex', gap: '16px' }}>
          <button onClick={() => navigate('/login')} className="btn btn-secondary">Login</button>
          <a href="#appointment" className="btn btn-accent">Book Appointment</a>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section id="home" style={{ 
        background: 'linear-gradient(135deg, var(--primary-light) 0%, rgba(255,255,255,1) 100%)',
        padding: '80px 48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: '80vh',
        gap: '40px'
      }}>
        <div style={{ flex: 1, maxWidth: '600px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'var(--accent-light)', color: 'var(--accent)', borderRadius: '99px', fontSize: '0.875rem', fontWeight: 600, marginBottom: '24px' }}>
            <Activity size={16} /> Best Healthcare in Town
          </div>
          <h1 style={{ fontSize: '4rem', fontWeight: 700, lineHeight: 1.1, color: 'var(--text-main)', marginBottom: '24px' }}>
            Light of Life,<br/><span style={{ color: 'var(--primary)' }}>Care You Trust.</span>
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: 1.6 }}>
            Experience world-class healthcare with a compassionate touch. Jeevan Jyothi Hospital blends traditional care values with modern medical technology.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="#appointment" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>Book Appointment</a>
            <button className="btn btn-accent" style={{ padding: '16px 32px', fontSize: '1.125rem', display: 'flex', gap: '8px' }}>
              <Phone size={20} /> Emergency
            </button>
          </div>
        </div>
        <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center' }}>
          {/* Abstract aesthetic shape/image placeholder */}
          <div style={{ 
            width: '500px', height: '500px', background: 'var(--primary)', 
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', 
            position: 'absolute', zIndex: 0, opacity: 0.1 
          }}></div>
          <img src="/hero-new.png" alt="Hospital Hero" style={{ width: '100%', maxWidth: '500px', zIndex: 1, objectFit: 'cover', borderRadius: '32px', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.1))' }} />
        </div>
      </section>

      {/* 3. Specialties Section */}
      <section id="specialties" style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '16px' }}>Our Specialties</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>We offer a wide range of specialized medical services using state-of-the-art technology and dedicated experts.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
          {[
            { title: 'Cardiology', icon: <HeartPulse size={32} />, desc: 'Comprehensive heart care, from diagnostics to advanced surgeries.' },
            { title: 'Neurology', icon: <Activity size={32} />, desc: 'Expert treatment for brain, spine, and nervous system disorders.' },
            { title: 'Orthopedics', icon: <Users size={32} />, desc: 'Joint replacements, sports medicine, and bone health.' },
            { title: 'Emergency', icon: <Stethoscope size={32} />, desc: '24/7 rapid response trauma and critical care team.' },
          ].map((spec, i) => (
            <div key={i} className="card" style={{ padding: '32px', textAlign: 'center', borderTop: '4px solid var(--accent)' }}>
              <div style={{ width: '64px', height: '64px', margin: '0 auto 24px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {spec.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{spec.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.5 }}>{spec.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Statistics Section */}
      <section style={{ padding: '80px 48px', background: 'var(--primary)', color: 'white', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '32px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3.5rem', fontWeight: 700, marginBottom: '8px', color: 'var(--accent)' }}>{patientsTreated}+</div>
          <div style={{ fontSize: '1.25rem', opacity: 0.9 }}>Patients Treated</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3.5rem', fontWeight: 700, marginBottom: '8px', color: 'var(--accent)' }}>{surgeriesDone}+</div>
          <div style={{ fontSize: '1.25rem', opacity: 0.9 }}>Surgeries Done</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3.5rem', fontWeight: 700, marginBottom: '8px', color: 'var(--accent)' }}>{bedsAvailable}</div>
          <div style={{ fontSize: '1.25rem', opacity: 0.9 }}>Beds Available</div>
        </div>
      </section>

      {/* 4. Doctors Section */}
      <section id="doctors" style={{ padding: '80px 48px', background: 'var(--surface-hover)' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '16px' }}>Meet Our Experts</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>Highly qualified and experienced specialists dedicated to your health and well-being.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          {[
            { name: 'Dr. Dhanush Gondela', spec: 'General Physician', exp: '15 Years', img: '/dhanushgondela2.jpg' },
            { name: 'Dr. Priya Sharma', spec: 'Cardiologist', exp: '12 Years', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80' },
            { name: 'Dr. Mohith', spec: 'Neurologist', exp: '18 Years', img: '/rohan_verma.jpg' },
          ].map((doc, i) => (
            <div key={i} className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <img src={doc.img} alt={doc.name} style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{doc.name}</h3>
                <p style={{ color: 'var(--accent)', fontWeight: 600, marginBottom: '8px' }}>{doc.spec}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '24px' }}>
                  <Clock size={16} /> {doc.exp} Experience
                </div>
                <button className="btn btn-secondary" style={{ marginTop: 'auto', width: '100%' }}>Book Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Appointment Booking Section */}
      <section id="appointment" style={{ padding: '80px 48px', background: '#fff' }}>
        <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '16px' }}>Book an Appointment</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '1.125rem' }}>
              Schedule your visit with our specialists today. Fill out the form, and our desk will confirm your appointment shortly.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ padding: '12px', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '12px' }}><Phone size={24}/></div>
                <div><h4 style={{ margin: 0 }}>Call for Help</h4><p style={{ margin: 0, color: 'var(--text-muted)' }}>+91 93902 61528</p></div>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ padding: '12px', background: 'var(--accent-light)', color: 'var(--accent)', borderRadius: '12px' }}><MapPin size={24}/></div>
                <div><h4 style={{ margin: 0 }}>Location</h4><p style={{ margin: 0, color: 'var(--text-muted)' }}>Benz Circle, Vijayawada, India</p></div>
              </div>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <div className="card" style={{ padding: '32px', boxShadow: 'var(--shadow-lg)' }}>
              {formSubmitted ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <CheckCircle size={64} style={{ color: 'var(--success)', margin: '0 auto 16px' }} />
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Request Sent!</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Our team will contact you shortly to confirm your slot.</p>
                </div>
              ) : (
                <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <input type="text" placeholder="Your Name" required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <input type="email" placeholder="Email Address" required className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    <input type="tel" placeholder="Phone Number" required className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <select className="input-field" required value={formData.doctor} onChange={e => setFormData({...formData, doctor: e.target.value})}>
                    <option value="" disabled>Select Department/Doctor</option>
                    <option value="cardio">Cardiology</option>
                    <option value="neuro">Neurology</option>
                    <option value="ortho">Orthopedics</option>
                    <option value="general">General Medicine</option>
                  </select>
                  <input type="date" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                  <button type="submit" className="btn btn-primary" style={{ padding: '16px', fontSize: '1.125rem', marginTop: '8px' }}>Book Appointment</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer id="contact" style={{ background: '#0f172a', color: '#cbd5e1', padding: '64px 48px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px', marginBottom: '48px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <img src="/logo.png" alt="Logo" style={{ width: '40px', height: '40px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
              <h2 style={{ color: 'white', margin: 0, fontSize: '1.5rem' }}>Jeevan Jyothi</h2>
            </div>
            <p style={{ lineHeight: 1.6, marginBottom: '24px' }}>Light of Life, Care You Trust. Bringing world-class healthcare right to your neighborhood.</p>
          </div>
          <div>
            <h3 style={{ color: 'white', marginBottom: '24px' }}>Quick Links</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="#home" style={{ transition: 'color 0.2s' }}>Home</a>
              <a href="#about" style={{ transition: 'color 0.2s' }}>About Us</a>
              <a href="#doctors" style={{ transition: 'color 0.2s' }}>Our Doctors</a>
              <a href="#appointment" style={{ transition: 'color 0.2s' }}>Book Appointment</a>
            </div>
          </div>
          <div>
            <h3 style={{ color: 'white', marginBottom: '24px' }}>Contact Us</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <span style={{ display: 'flex', gap: '12px' }}><MapPin size={20} style={{ color: 'var(--accent)' }}/> Benz Circle, Vijayawada, India</span>
              <span style={{ display: 'flex', gap: '12px' }}><Phone size={20} style={{ color: 'var(--accent)' }}/> +91 93902 61528</span>
              <span style={{ display: 'flex', gap: '12px' }}><Mail size={20} style={{ color: 'var(--accent)' }}/> contact@jeevanjyotihospital.com</span>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #334155', paddingTop: '32px', textAlign: 'center', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} Jeevan Jyothi Hospital. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
