import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import AppLayout from './components/layout/AppLayout';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import PlatformSettings from './pages/PlatformSettings';
import AddDoctor from './pages/AddDoctor';
import ChangePassword from './pages/ChangePassword';

// Doctor Pages
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorAppointments from './pages/DoctorAppointments';
import DoctorPatients from './pages/DoctorPatients';
import DoctorPrescriptions from './pages/DoctorPrescriptions';

// Mock Patient/Pharmacist pages
import PatientDashboard from './pages/PatientDashboard';
import PharmacistDashboard from './pages/PharmacistDashboard';

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Routes>
        {/* Landing Page is public */}
        <Route path="/" element={<LandingPage />} />
        
        <Route path="/login" element={!user ? <Login onLogin={setUser} /> : <Navigate to={user.role === 'admin' ? '/admin-dashboard' : `/${user.role}-dashboard`} replace />} />
        
        {user ? (
          <Route element={<AppLayout user={user} onLogout={() => setUser(null)} />}>
            
            {/* Dashboard redirector or specific paths */}
            <Route path="/admin-dashboard" element={<AdminDashboard user={user} />} />
            <Route path="/doctor-dashboard" element={<DoctorDashboard user={user} />} />
            <Route path="/patient-dashboard" element={<PatientDashboard user={user} />} />
            <Route path="/pharmacist-dashboard" element={<PharmacistDashboard user={user} />} />
            
            {/* Admin Routes */}
            {user.role === 'admin' && (
              <>
                <Route path="/users" element={<UserManagement />} />
                <Route path="/add-doctor" element={<AddDoctor />} />
                <Route path="/change-password" element={<ChangePassword user={user} onPasswordChange={() => {}} />} />
                <Route path="/settings" element={<PlatformSettings />} />
              </>
            )}

            {/* Doctor Routes */}
            {user.role === 'doctor' && (
              <>
                <Route path="/appointments" element={<DoctorAppointments />} />
                <Route path="/patients" element={<DoctorPatients />} />
                <Route path="/prescriptions" element={<DoctorPrescriptions />} />
              </>
            )}

            {/* Patient Routes */}
            {user.role === 'patient' && (
              <>
                <Route path="/appointments" element={<PatientDashboard />} />
                <Route path="/records" element={<PatientDashboard />} />
                <Route path="/prescriptions" element={<PatientDashboard />} />
              </>
            )}

            {/* Pharmacist Routes */}
            {user.role === 'pharmacist' && (
              <>
                <Route path="/orders" element={<PharmacistDashboard />} />
                <Route path="/inventory" element={<PharmacistDashboard />} />
              </>
            )}

          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;
