import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, Phone, Mail, Building, Clock, CheckCircle, AlertCircle, ShieldPlus, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

const Appointment = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', nic: '', dob: '', gender: '',
    appointment_date: '', department: '', doctor_firstName: '', doctor_lastName: '', 
    hasVisited: false, address: ''
  });
  const [departments, setDepartments] = useState(['Pediatrics', 'Orthopedics', 'Cardiology', 'Neurology', 'Oncology', 'Radiology', 'Physical Therapy', 'Dermatology', 'ENT']);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login?redirect=appointment');
    }
  }, [isAuthenticated, authLoading, navigate]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get('/api/v1/user/doctors');
        setDoctors(data.doctors);
      } catch (err) {}
    };
    fetchDoctors();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError('');
    try {
      await axios.post('/api/v1/appointment/post', formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setSuccess(true);
      setFormData({ ...formData, appointment_date: '', address: '' });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full pl-16 pr-6 py-6 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-blue-600 outline-none font-bold text-sm transition-all shadow-sm";

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gray-50/50 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="bg-white rounded-[4rem] shadow-2xl shadow-blue-100/40 p-12 lg:p-20 border border-white relative"
        >
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-xl shadow-blue-200">
               <ShieldPlus size={32} />
            </div>
            <h1 className="text-5xl font-serif italic text-gray-900 tracking-tightest uppercase mb-4">Request <span className="not-italic font-sans font-black text-blue-600">Consultation</span></h1>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest-xl">Secure clinical appointment scheduling</p>
          </div>

          {success && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-12 p-8 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-[2.5rem] flex items-center gap-6">
              <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shrink-0">
                <CheckCircle size={24} />
              </div>
              <div>
                <p className="font-black text-xs uppercase tracking-widest mb-1">Success Confirmed</p>
                <p className="text-sm font-medium">Your request for consultation has been logged. Our dispatch will contact you shortly.</p>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-12 p-8 bg-rose-50 border border-rose-100 text-rose-700 rounded-[2.5rem] flex items-center gap-6">
              <div className="w-12 h-12 bg-rose-600 text-white rounded-2xl flex items-center justify-center shrink-0">
                <AlertCircle size={24} />
              </div>
              <div>
                <p className="font-black text-xs uppercase tracking-widest mb-1">Transmission Error</p>
                <p className="text-sm font-medium">{error}</p>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Patient Identifier</label>
                <div className="relative group">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <input type="text" placeholder="First Name" required value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className={inputClasses} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Family Lineage</label>
                <div className="relative group">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <input type="text" placeholder="Last Name" required value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className={inputClasses} />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Digital Contact</label>
                <div className="relative group">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <input type="email" placeholder="Email Address" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className={inputClasses} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Direct Comms</label>
                <div className="relative group">
                  <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <input type="tel" placeholder="Mobile / Phone Nr." required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className={inputClasses} />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Clinical Department</label>
                <div className="relative group">
                  <Building className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <select required value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} className={inputClasses + " appearance-none"}>
                    <option value="">Select Wing</option>
                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Designated MD</label>
                <div className="relative group">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <select required value={formData.doctor_firstName + " " + formData.doctor_lastName} onChange={(e) => {
                    const [f, l] = e.target.value.split(" ");
                    setFormData({...formData, doctor_firstName: f, doctor_lastName: l});
                  }} className={inputClasses + " appearance-none"}>
                    <option value="">Select Specialist</option>
                    {doctors.filter(d => !formData.department || d.doctorDepartment === formData.department).map(d => (
                      <option key={d._id} value={`${d.firstName} ${d.lastName}`}>{d.firstName} {d.lastName}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Schedule Date</label>
                <div className="relative group">
                  <Calendar size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                  <input type="date" required value={formData.appointment_date} onChange={(e) => setFormData({...formData, appointment_date: e.target.value})} className={inputClasses} />
                </div>
              </div>
              <div className="flex items-center h-[76px] mt-6 px-4">
                <label className="flex items-center gap-4 text-xs font-black text-gray-500 uppercase tracking-widest cursor-pointer group">
                  <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all ${formData.hasVisited ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-200 group-hover:border-blue-200'}`}>
                    {formData.hasVisited && <CheckCircle size={16} />}
                  </div>
                  <input type="checkbox" className="hidden" checked={formData.hasVisited} onChange={(e) => setFormData({...formData, hasVisited: e.target.checked})} />
                  Returning Patient
                </label>
              </div>
            </div>

            <div className="space-y-2">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Clinical Notes / Address</label>
               <div className="relative group">
                 <Clock className="absolute left-6 top-8 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                 <textarea placeholder="Specify symptoms or residential location for visit..." required value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className={inputClasses + " h-48 pt-8 pl-16"} />
               </div>
            </div>

            <button type="submit" disabled={loading} className="w-full py-8 bg-gray-900 text-white font-black rounded-[2.5rem] hover:bg-blue-600 transition-all shadow-2xl uppercase tracking-widest-xl text-xs flex items-center justify-center gap-4">
              {loading ? <Clock className="animate-spin" /> : <>Initiate Booking <ArrowRight size={18} /></>}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Appointment;
