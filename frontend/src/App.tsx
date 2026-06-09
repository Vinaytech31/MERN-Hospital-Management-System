import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Appointment from './pages/Appointment';
import DoctorsListing from './pages/DoctorsListing';
import DoctorDetails from './pages/DoctorDetails';
import Departments from './pages/Departments';
import DepartmentDetails from './pages/DepartmentDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import PatientPortal from './pages/PatientPortal';
import DoctorPortal from './pages/DoctorPortal';
import Chatbot from './components/Chatbot';

const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) => {
  const { isAuthenticated, user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>;
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user?.role || '')) return <Navigate to="/" />;
  
  return <>{children}</>;
};

function AppRoutes() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/doctors" element={<DoctorsListing />} />
        <Route path="/doctors/:id" element={<DoctorDetails />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/departments/:name" element={<DepartmentDetails />} />
        <Route path="/appointment" element={<Appointment />} />
        
        {/* Dashboards */}
        <Route path="/dashboard/admin" element={
          <ProtectedRoute allowedRoles={['Admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/patient" element={
          <ProtectedRoute allowedRoles={['Patient']}>
            <PatientPortal />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/doctor" element={
          <ProtectedRoute allowedRoles={['Doctor']}>
            <DoctorPortal />
          </ProtectedRoute>
        } />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Chatbot />
      
      <footer className="bg-gray-900 pt-20 pb-12 mt-20 rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-12 mb-20">
                <div className="col-span-2">
                    <h2 className="text-3xl font-black text-white mb-6">SmartMedi<span className="text-blue-600">Care</span></h2>
                    <p className="text-gray-400 max-w-sm">Dedicated to provide the best medical services for you and your family. Your health is our top priority.</p>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
                    <ul className="space-y-4 text-gray-400 font-medium">
                        <li><Link to="/doctors" className="hover:text-blue-600">Find Doctors</Link></li>
                        <li><Link to="/departments" className="hover:text-blue-600">Our Services</Link></li>
                        <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Support</h4>
                    <ul className="space-y-4 text-gray-400 font-medium">
                        <li><Link to="/contact" className="hover:text-blue-600">Contact Us</Link></li>
                        <li><Link to="/faq" className="hover:text-blue-600">FAQs</Link></li>
                        <li><Link to="/terms" className="hover:text-blue-600">Terms of Service</Link></li>
                    </ul>
                </div>
            </div>
            <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                <p>© 2026 SmartMediCare Medical Group. All rights reserved.</p>
            </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
