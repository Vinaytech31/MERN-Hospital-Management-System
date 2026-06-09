import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HeartPulse, Brain, Bone, Baby, Syringe, Stethoscope, ArrowRight, Star, Activity, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import axios from 'axios';

const departmentInfo: Record<string, any> = {
  Cardiology: {
    title: 'Advanced Heart & Vascular Care',
    icon: HeartPulse,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
    desc: 'Our cardiology department is equipped with latest diagnostic tools for comprehensive heart health management.',
    image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=1600'
  },
  Neurology: {
    title: 'Expert Brain & Nervous System Care',
    icon: Brain,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    desc: 'Specializing in complex neurological conditions with a focus on patient recovery and neurological health.',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1600'
  },
  Orthopedics: {
    title: 'Comprehensive Trauma & Bone Health',
    icon: Bone,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    desc: 'Advanced solutions for joint replacements, sports injuries, and complex bone traumas.',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=1600'
  },
  Pediatrics: {
    title: 'Gentle & Professional Child Care',
    icon: Baby,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    desc: 'Dedicated to providing the best medical support for newborns, children, and teenagers.',
    image: 'https://images.unsplash.com/photo-1626344590694-b90dca415511?auto=format&fit=crop&q=80&w=1600'
  },
  Dermatology: {
    title: 'Modern Skin Care & Aesthetic Clinic',
    icon: Syringe,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    desc: 'Treating all types of skin conditions with advanced dermatological technology.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1600'
  },
  General: {
    title: 'Comprehensive General Health Services',
    icon: Stethoscope,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    desc: 'Your first point of contact for family health, preventative care, and routine checkups.',
    image: 'https://images.unsplash.com/photo-1504813184591-01592fd03cfd?auto=format&fit=crop&q=80&w=1600'
  }
};

const DepartmentDetails = () => {
  const { name } = useParams();
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const dept = departmentInfo[name || 'General'] || departmentInfo['General'];

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get('/api/v1/user/doctors');
        const filtered = data.doctors.filter((d: any) => d.doctorDepartment === name);
        setDoctors(filtered);
      } catch (err) {} finally {
        setLoading(false);
      }
    };
    fetchDoctors();
    window.scrollTo(0, 0);
  }, [name]);

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      {/* Hero */}
      <section className="px-4 mb-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${dept.bgColor} ${dept.color} font-bold mb-6 text-sm uppercase tracking-widest`}>
              <dept.icon size={18} /> {name} Department
            </div>
            <h1 className="text-6xl font-black text-gray-900 leading-[1.1] mb-8 tracking-tighter">
              {dept.title}
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed max-w-xl mb-12">
              {dept.desc}
            </p>
            <div className="flex gap-6">
               <div className="flex flex-col gap-1">
                  <span className="text-3xl font-black text-gray-900">12+</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Specialists</span>
               </div>
               <div className="w-px h-12 bg-gray-100" />
               <div className="flex flex-col gap-1">
                  <span className="text-3xl font-black text-gray-900">99%</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Success Rate</span>
               </div>
               <div className="w-px h-12 bg-gray-100" />
               <div className="flex flex-col gap-1">
                  <span className="text-3xl font-black text-gray-900">24/7</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Emergency</span>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[4rem] overflow-hidden shadow-2xl relative group"
          >
             <img src={dept.image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
             <div className="absolute inset-0 bg-blue-600/5" />
          </motion.div>
        </div>
      </section>

      {/* Available Specialists */}
      <section className="px-4 py-32 bg-gray-50 rounded-[5rem]">
        <div className="max-w-7xl mx-auto">
           <div className="flex justify-between items-end mb-20">
              <div>
                <div className="inline-flex items-center gap-2 text-blue-600 font-bold mb-4 uppercase tracking-[0.2em] text-xs">
                    <Activity size={16} /> Available Specialists
                </div>
                <h2 className="text-4xl font-black text-gray-900 tracking-tighter">Meet our <span className="text-blue-600">{name}</span> experts</h2>
              </div>
              <Link to="/doctors" className="hidden md:flex px-8 py-4 bg-white rounded-2xl text-gray-900 font-bold text-sm border border-gray-100 hover:bg-gray-900 hover:text-white transition-all shadow-sm">
                View All Doctors
              </Link>
           </div>

           {loading ? (
             <div className="flex justify-center py-20">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
             </div>
           ) : (
             <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {doctors.map((doc, i) => (
                  <motion.div
                    key={doc._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-4 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all group border border-gray-100 flex flex-col"
                  >
                    <div className="aspect-[4/5] rounded-[3rem] overflow-hidden mb-6 bg-gray-50 relative">
                      <img src={doc.docAvatar?.url || "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=1000&auto=format&fit=crop"} alt={doc.firstName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 right-4 flex gap-2">
                         <div className="bg-white/90 backdrop-blur p-2 rounded-xl text-amber-500 shadow-sm"><Star size={14} fill="currentColor" /></div>
                         <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl text-[10px] font-bold text-gray-900 uppercase tracking-widest border border-white flex items-center">Verified</div>
                      </div>
                    </div>
                    <div className="px-4 pb-4 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold text-gray-900">{doc.firstName} {doc.lastName}</h3>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1 mb-8">{doc.qualification || 'M.D. Specialist'}</p>
                      
                      <div className="mt-auto space-y-4">
                        <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                           <Clock size={14} className="text-blue-600" /> 09:00 AM - 05:00 PM
                        </div>
                        <Link 
                          to={`/doctors/${doc._id}`} 
                          className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-2xl text-gray-900 font-bold text-sm hover:bg-blue-600 hover:text-white transition-all group/btn"
                        >
                          Book Appointment <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {doctors.length === 0 && (
                  <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border border-dashed border-gray-200">
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No doctors available for this department at the moment.</p>
                  </div>
                )}
             </div>
           )}
        </div>
      </section>

      {/* Facilities */}
      <section className="px-4 py-32">
         <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
               {[
                 { icon: ShieldCheck, title: 'Safe Protocols', desc: 'Strict hygiene and sterilization standards in every department.' },
                 { icon: MapPin, title: 'Central Access', desc: 'Conveniently located in the main health plaza for easy patient access.' },
                 { icon: Activity, title: 'Real-time Health', desc: 'Digital monitoring systems to keep track of your recovery progress.' }
               ].map((item, i) => (
                 <div key={i} className="flex gap-6">
                    <div className="shrink-0 w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center">
                       <item.icon size={28} />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                       <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default DepartmentDetails;
