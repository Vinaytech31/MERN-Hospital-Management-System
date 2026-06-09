import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldPlus, Users, Calendar, ShieldCheck, Stethoscope, HeartPulse, Brain, Bone, Baby, Syringe, MessageSquare, Star, ArrowUpRight, PlayCircle } from 'lucide-react';
import { motion } from 'motion/react';
import axios from 'axios';

const services = [
  { icon: HeartPulse, title: 'Cardiology', desc: 'World-class cardiovascular procedures and preventative care.', color: 'bg-rose-50 text-rose-600', trend: '+12%' },
  { icon: Brain, title: 'Neurology', desc: 'Expert neurological diagnosis and advanced surgical recovery.', color: 'bg-purple-50 text-purple-600', trend: '+8%' },
  { icon: Bone, title: 'Orthopedics', desc: 'Specialized joint replacements and sports medicine excellence.', color: 'bg-amber-50 text-amber-600', trend: '+15%' },
  { icon: Baby, title: 'Pediatrics', desc: 'Gentle, professional care for newborns through adolescence.', color: 'bg-blue-50 text-blue-600', trend: '+5%' },
];

const Home = () => {
  const [doctors, setDoctors] = useState<any[]>([]);

  useEffect(() => {
    const fetchTopDoctors = async () => {
      try {
        const { data } = await axios.get('/api/v1/user/doctors');
        setDoctors(data.doctors.slice(0, 4));
      } catch (err) {}
    };
    fetchTopDoctors();
  }, []);

  return (
    <div className="bg-white overflow-hidden">
      {/* Dynamic Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 rounded-bl-[10rem] -z-10 hidden lg:block" />
        <div className="absolute top-40 right-40 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl -z-10 animate-pulse" />
        
        <div className="max-w-7xl mx-auto px-4 w-full grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white shadow-xl shadow-blue-100/50 text-blue-600 font-bold mb-8 text-xs uppercase tracking-widest-xl border border-blue-50">
              <ShieldCheck size={16} /> Elite Healthcare 2026
            </div>
            <h1 className="text-7xl lg:text-8xl font-serif italic font-bold tracking-tightest text-gray-900 leading-[0.95] mb-8">
              A New Era of <br />
              <span className="text-blue-600 not-italic font-sans font-black uppercase">Wellness.</span>
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed max-w-xl mb-12 font-medium">
              Experience medical excellence with our AI-integrated healthcare system, where precision meets personalized care for you and your family.
            </p>
            
            <div className="flex flex-wrap gap-6 items-center">
              <Link
                to="/appointment"
                className="group px-10 py-6 bg-gray-900 text-white font-bold rounded-[2.5rem] hover:bg-blue-600 transition-all shadow-2xl flex items-center gap-4 text-sm uppercase tracking-widest"
              >
                Secure Booking <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="flex items-center gap-3 text-gray-900 font-bold hover:text-blue-600 transition-colors">
                <div className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center bg-white shadow-sm">
                   <PlayCircle size={24} />
                </div>
                <span>Watch Video</span>
              </button>
            </div>

            <div className="mt-20 flex items-center gap-8 pt-8 border-t border-gray-100">
               <div>
                  <p className="text-3xl font-black text-gray-900 leading-none mb-1">99.8%</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Satisfaction</p>
               </div>
               <div className="w-px h-10 bg-gray-200" />
               <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/150?u=${i+20}`} className="w-10 h-10 rounded-full border-2 border-white" alt="Patient" />
                  ))}
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative lg:h-[700px]"
          >
             <div className="relative h-full rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] group">
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop" 
                  alt="Modern Hospital Architecture" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
             </div>

             {/* Floating Achievement Cards */}
             <motion.div 
               animate={{ y: [0, -10, 0] }} 
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-10 -right-10 glass-card p-6 rounded-[2.5rem] max-w-[240px]"
             >
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                      <Star size={20} fill="currentColor" />
                   </div>
                   <span className="text-xs font-black uppercase tracking-widest text-gray-400">Awarded</span>
                </div>
                <p className="text-lg font-bold leading-tight">Best Private Hospital 2025</p>
             </motion.div>

             <div className="absolute -bottom-8 -left-8 bg-gray-900 text-white p-8 rounded-[3rem] shadow-2xl flex items-center gap-6">
                <div className="shrink-0 w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                   <ShieldPlus size={32} className="text-blue-400" />
                </div>
                <div>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Live Patients</p>
                   <p className="text-3xl font-black">1.2k+</p>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Specialized Departments - Redesigned Grid */}
      <section className="section-padding px-4 bg-gray-50 rounded-[5rem] mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
            <div className="max-w-xl">
              <div className="inline-flex px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest-xl mb-6 shadow-sm border border-white">
                Expertise
              </div>
              <h2 className="text-5xl lg:text-7xl font-serif italic text-gray-900 tracking-tightest leading-[0.9]">
                Specialized <br /> <span className="not-italic font-black text-blue-600 uppercase">Departments</span>
              </h2>
            </div>
            <p className="text-lg text-gray-500 font-medium max-w-sm ml-auto">
               Our departments provide advanced diagnostic and clinical solutions tailored to your unique biology.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative p-10 bg-white rounded-[4rem] transition-all hover:shadow-2xl hover:shadow-blue-200/40 border border-gray-100"
              >
                <Link to={`/departments/${s.title}`} className="block h-full">
                  <div className={`w-16 h-16 ${s.color} rounded-2xl flex items-center justify-center mb-12 shadow-sm group-hover:scale-110 transition-transform`}>
                    <s.icon size={32} />
                  </div>
                  <div className="mb-6">
                    <h3 className="text-2xl font-black text-gray-900 mb-3 uppercase tracking-tight">{s.title}</h3>
                    <p className="text-sm font-medium text-gray-400 line-clamp-2 leading-relaxed">{s.desc}</p>
                  </div>
                  <div className="flex items-center justify-between pt-8 border-t border-gray-50 mt-auto">
                     <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Explore</span>
                     <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <ArrowUpRight size={20} />
                     </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Doctors Preview */}
      <section className="section-padding px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
             <h2 className="text-5xl lg:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-4">World Class Specialists</h2>
             <p className="text-gray-500 font-medium">Global expertise, local care. Meet our leading medical practitioners.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {doctors.map((doc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="aspect-[3/4] rounded-[4rem] overflow-hidden mb-8 bg-gray-50 shadow-sm transition-all group-hover:shadow-2xl group-hover:-translate-y-2">
                   <img src={doc.docAvatar?.url || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop"} alt={doc.firstName} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                   <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black text-gray-900 uppercase tracking-widest-xl border border-white opacity-0 group-hover:opacity-100 transition-opacity">
                      {doc.doctorDepartment}
                   </div>
                </div>
                <div className="text-center">
                   <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-1">{doc.firstName} {doc.lastName}</h3>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">{doc.qualification || 'Specialist M.D.'}</p>
                   <Link to={`/doctors/${doc._id}`} className="inline-flex items-center gap-2 text-xs font-black text-blue-600 uppercase tracking-widest-xl hover:translate-x-2 transition-transform">
                      View Dossier <ArrowRight size={14} />
                   </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-32 p-16 bg-gray-900 rounded-[4rem] text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full" />
             <div className="relative z-10">
                <h3 className="text-4xl lg:text-5xl font-serif italic text-white mb-8">Ready to start your journey <br /> to <span className="not-italic font-black uppercase text-blue-400">optimal health?</span></h3>
                <Link to="/appointment" className="inline-block px-12 py-6 bg-white text-gray-900 font-black rounded-full hover:bg-blue-400 hover:text-white transition-all uppercase tracking-widest-xl text-sm shadow-2xl">
                   Book Your Session
                </Link>
             </div>
          </div>
        </div>
      </section>

      {/* AI Bot Trigger */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => (window as any).toggleChatbot()}
        className="fixed bottom-12 right-12 w-24 h-24 bg-gray-900 text-white rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] flex items-center justify-center z-[100] group overflow-hidden"
      >
        <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        <MessageSquare size={32} className="relative z-10" />
      </motion.button>
    </div>
  );
};

export default Home;
