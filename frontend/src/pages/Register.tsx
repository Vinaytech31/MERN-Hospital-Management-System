import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Phone, Lock, Hash, Calendar as CalendarIcon, UserCircle, ShieldPlus, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', nic: '', dob: '', gender: '', password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('/api/v1/user/patient/register', formData);
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full pl-16 pr-6 py-6 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-blue-600 outline-none font-bold text-sm transition-all shadow-sm";

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center bg-white px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/3" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gray-50/50 rounded-full blur-[100px] translate-y-1/3 translate-x-1/4" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-4xl w-full bg-white rounded-[4rem] shadow-2xl shadow-blue-100/40 p-12 lg:p-20 border border-white relative"
      >
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-xl shadow-blue-200">
             <ShieldPlus size={32} />
          </div>
          <h2 className="text-5xl font-serif italic text-gray-900 tracking-tightest uppercase mb-4">New <span className="not-italic font-sans font-black text-blue-600">Identity</span></h2>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest-xl">Join the elite medical network</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mb-10 p-6 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-black uppercase tracking-widest leading-relaxed rounded-3xl flex items-center gap-4">
            <div className="w-1.5 h-10 bg-rose-600 rounded-full shrink-0" />
            {error}
          </motion.div>
        )}

        <form onSubmit={handleRegister} className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Personal Name</label>
            <div className="relative group">
              <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input type="text" placeholder="First Name" required value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className={inputClasses} />
            </div>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Family Name</label>
             <div className="relative group">
               <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
               <input type="text" placeholder="Last Name" required value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className={inputClasses} />
             </div>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Email Contact</label>
             <div className="relative group">
               <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
               <input type="email" placeholder="Email Address" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className={inputClasses} />
             </div>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Mobile Interface</label>
             <div className="relative group">
               <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
               <input type="tel" placeholder="+1 (000) 000-0000" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className={inputClasses} />
             </div>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">National Identifier</label>
             <div className="relative group">
               <Hash className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
               <input type="text" placeholder="NIC / Passport Nr." required value={formData.nic} onChange={(e) => setFormData({...formData, nic: e.target.value})} className={inputClasses} />
             </div>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Birth Chronology</label>
             <div className="relative group">
               <CalendarIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
               <input type="date" required value={formData.dob} onChange={(e) => setFormData({...formData, dob: e.target.value})} className={inputClasses} />
             </div>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Biological Identity</label>
             <div className="relative group">
               <UserCircle className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
               <select required value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value})} className={inputClasses + " appearance-none"}>
                 <option value="">Select Identity</option>
                 <option value="Male">Male</option>
                 <option value="Female">Female</option>
                 <option value="Other">Other</option>
               </select>
             </div>
          </div>

          <div className="space-y-2">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Security Phrase</label>
             <div className="relative group">
               <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
               <input type="password" placeholder="••••••••••••" required value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className={inputClasses} />
             </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 mt-8 group w-full py-7 bg-gray-900 text-white font-black rounded-[2.5rem] hover:bg-blue-600 transition-all flex items-center justify-center gap-4 disabled:opacity-50 shadow-2xl uppercase tracking-widest text-xs"
          >
            {loading ? <Loader2 className="animate-spin text-white" /> : (
              <>
                Confirm Registration <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </>
            )}
          </button>
        </form>

        <p className="mt-16 text-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
          Existing medical record?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">
            Authenticate Access
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
