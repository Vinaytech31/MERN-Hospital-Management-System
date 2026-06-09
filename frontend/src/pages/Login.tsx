import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Loader2, UserCog, ShieldCheck, ShieldPlus, ArrowRight, Chrome, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'Patient' | 'Doctor' | 'Admin'>('Patient');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();
  const searchParams = new URLSearchParams(window.location.search);
  const redirectPath = searchParams.get('redirect');

  const roleOptions = [
    { id: 'Patient', label: 'Patient', icon: ShieldPlus, desc: 'Health Records' },
    { id: 'Doctor', label: 'Doctor', icon: UserCog, desc: 'Practice Console' },
    { id: 'Admin', label: 'Admin', icon: ShieldCheck, desc: 'System Admin' }
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const { data } = await axios.post('/api/v1/user/login', { email, password, role });
      login(data.user, data.token);
      
      if (redirectPath === 'appointment') {
        navigate('/appointment');
        return;
      }

      if (role === 'Admin') navigate('/dashboard/admin');
      else if (role === 'Doctor') navigate('/dashboard/doctor');
      else navigate('/dashboard/patient');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (platform: 'google' | 'phone') => {
    if (platform === 'phone') {
      setShowOtp(true);
      return;
    }

    setLoading(true);
    setError('');
    try {
      await loginWithGoogle();
      if (redirectPath === 'appointment') navigate('/appointment');
      else navigate('/dashboard/patient');
    } catch (err: any) {
      setError('Google Sign-In failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('Phone authentication is currently in sandbox mode. Please use Google for full access.');
  };

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center bg-white px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gray-50/50 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-2xl w-full bg-white rounded-[4rem] shadow-2xl shadow-blue-100/40 p-12 lg:p-20 border border-white relative"
      >
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-xl shadow-blue-200">
             <ShieldPlus size={32} />
          </div>
          <h2 className="text-5xl font-serif italic text-gray-900 tracking-tightest uppercase mb-4">Account <span className="not-italic font-sans font-black text-blue-600">Portal</span></h2>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest-xl">Select your identity to continue</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mb-10 p-6 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-black uppercase tracking-widest leading-relaxed rounded-3xl flex items-center gap-4">
            <div className="w-1.5 h-10 bg-rose-600 rounded-full shrink-0" />
            {error}
          </motion.div>
        )}

        {!showOtp ? (
          <>
            <div className="grid grid-cols-3 gap-6 mb-16">
              {roleOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRole(opt.id as any)}
                  className={`p-8 rounded-[3rem] border transition-all text-center flex flex-col items-center gap-4 group relative overflow-hidden ${
                    role === opt.id 
                    ? 'bg-gray-900 border-gray-900 text-white shadow-2xl lg:scale-105' 
                    : 'bg-white border-gray-100 text-gray-400 hover:border-blue-200 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${role === opt.id ? 'bg-white/10 text-blue-400' : 'bg-gray-50 text-gray-400 group-hover:text-blue-600'}`}>
                    <opt.icon size={28} />
                  </div>
                  <div className="flex flex-col">
                     <span className={`text-xs font-black uppercase tracking-widest ${role === opt.id ? 'text-white' : 'text-gray-900'}`}>{opt.label}</span>
                     <span className={`text-[8px] font-bold uppercase tracking-widest mt-1 opacity-50`}>{opt.desc}</span>
                  </div>
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest-xl ml-6">Email Credential</label>
                 <div className="relative group">
                   <Mail className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                   <input
                     type="email"
                     required
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     placeholder="identity@smartmedicare.com"
                     className="w-full pl-20 pr-8 py-7 bg-gray-50 border-2 border-transparent rounded-[2.5rem] focus:bg-white focus:border-blue-600 outline-none font-bold text-sm transition-all shadow-sm"
                   />
                 </div>
              </div>

              <div className="space-y-3">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest-xl ml-6">Secure Password</label>
                 <div className="relative group">
                   <Lock className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                   <input
                     type="password"
                     required
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     placeholder="••••••••••••"
                     className="w-full pl-20 pr-8 py-7 bg-gray-50 border-2 border-transparent rounded-[2.5rem] focus:bg-white focus:border-blue-600 outline-none font-bold text-sm transition-all shadow-sm"
                   />
                 </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group w-full py-7 bg-gray-900 text-white font-black rounded-[2.5rem] hover:bg-blue-600 transition-all flex items-center justify-center gap-4 disabled:opacity-50 shadow-2xl uppercase tracking-widest text-xs"
              >
                {loading ? <Loader2 className="animate-spin text-white" /> : (
                  <>
                    Initialize Access <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-8">
            <div className="space-y-3">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest-xl ml-6">Mobile Identity</label>
               <div className="relative group">
                 <Phone className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                 <input
                   type="tel"
                   required
                   value={phoneNumber}
                   onChange={(e) => setPhoneNumber(e.target.value)}
                   placeholder="+1 (000) 000-0000"
                   className="w-full pl-20 pr-8 py-7 bg-gray-50 border-2 border-transparent rounded-[2.5rem] focus:bg-white focus:border-blue-600 outline-none font-bold text-sm transition-all shadow-sm"
                 />
               </div>
            </div>

            <div className="space-y-3">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest-xl ml-6">One-Time Passcode</label>
               <input
                 type="text"
                 required
                 value={otp}
                 onChange={(e) => setOtp(e.target.value)}
                 placeholder="6-digit code"
                 className="w-full px-8 py-7 bg-gray-50 border-2 border-transparent rounded-[2.5rem] focus:bg-white focus:border-blue-600 outline-none font-bold text-center text-2xl tracking-[1em] transition-all shadow-sm"
               />
            </div>

            <button
              type="submit"
              className="group w-full py-7 bg-blue-600 text-white font-black rounded-[2.5rem] hover:bg-gray-900 transition-all flex items-center justify-center gap-4 shadow-2xl uppercase tracking-widest text-xs"
            >
              Verify OTP <ArrowRight size={18} />
            </button>
            
            <button 
              type="button" 
              onClick={() => setShowOtp(false)}
              className="w-full text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-blue-600 transition-colors"
            >
              Return to Credentials
            </button>
          </form>
        )}

        <div className="mt-12 pt-12 border-t border-gray-100 grid grid-cols-2 gap-4">
           <button onClick={() => handleSocialLogin('google')} className="flex items-center justify-center gap-3 py-5 bg-white border border-gray-100 rounded-3xl hover:bg-gray-50 transition-all text-[10px] font-black uppercase tracking-widest text-gray-500">
              <Chrome size={18} className="text-rose-500" /> Google Auth
           </button>
           <button onClick={() => handleSocialLogin('phone')} className="flex items-center justify-center gap-3 py-5 bg-white border border-gray-100 rounded-3xl hover:bg-gray-50 transition-all text-[10px] font-black uppercase tracking-widest text-gray-500">
              <Phone size={18} className="text-emerald-500" /> Mobile OTP
           </button>
        </div>

        <p className="mt-16 text-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
          No medical record?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            Establish new identity
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
