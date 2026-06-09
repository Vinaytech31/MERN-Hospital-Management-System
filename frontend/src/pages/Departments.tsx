import React from 'react';
import { HeartPulse, Brain, Bone, Baby, Syringe, Stethoscope, Activity, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const departments = [
  { 
    id: 1,
    name: 'Cardiology',
    title: 'Heart & Vascular Care',
    icon: HeartPulse,
    desc: 'Comprehensive cardiovascular care from diagnostics to complex procedures.',
    color: 'bg-rose-50 text-rose-600',
    stats: ['99% Success Rate', '12+ Specialists']
  },
  { 
    id: 2,
    name: 'Neurology',
    title: 'Brain & Nervous System',
    icon: Brain,
    desc: 'Expert care for neurological disorders with advanced imaging and therapy.',
    color: 'bg-purple-50 text-purple-600',
    stats: ['AI Diagnostics', 'Top Rankings']
  },
  { 
    id: 3,
    name: 'Orthopedics',
    title: 'Trauma & Bone Health',
    icon: Bone,
    desc: 'Advanced surgery and rehabilitation for bones, joints, and sports injuries.',
    color: 'bg-amber-50 text-amber-600',
    stats: ['Robot Surgery', 'Fast Recovery']
  },
  { 
    id: 4,
    name: 'Pediatrics',
    title: 'Newborn & Child Care',
    icon: Baby,
    desc: 'Gentle and professional healthcare dedicated to children and adolescents.',
    color: 'bg-blue-50 text-blue-600',
    stats: ['Family Centric', '24/7 Unit']
  },
  { 
    id: 5,
    name: 'Dermatology',
    title: 'Skin Care & Aesthetics',
    icon: Syringe,
    desc: 'Modern treatments for skin conditions and aesthetic enhancements.',
    color: 'bg-emerald-50 text-emerald-600',
    stats: ['Laser Tech', 'Expert Care']
  },
  { 
    id: 6,
    name: 'Internal Medicine',
    title: 'General Health Services',
    icon: Stethoscope,
    desc: 'Preventive care, routine checkups, and management of chronic conditions.',
    color: 'bg-indigo-50 text-indigo-600',
    stats: ['Comprehensive', 'Long-term Care']
  },
];

const Departments = () => {
    return (
        <div className="pt-28 pb-20 px-4 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <header className="mb-20">
                    <div className="flex items-center gap-2 text-blue-600 font-bold mb-4 uppercase tracking-[0.2em] text-xs">
                       <Activity size={16} /> Our Departments
                    </div>
                    <div className="grid lg:grid-cols-2 gap-8 items-end">
                        <h1 className="text-6xl font-bold text-gray-900 leading-none tracking-tight">Expert solutions in <span className="text-blue-600">every direction</span></h1>
                        <p className="text-gray-500 text-lg max-w-lg mb-2">We provide a full spectrum of world-class medical services delivered by dedicated teams of professionals.</p>
                    </div>
                </header>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-32">
                    {departments.map((dept, i) => (
                        <motion.div
                            key={dept.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 bg-gray-50 rounded-[4rem] border border-gray-100 hover:border-blue-100 group transition-all hover:bg-white hover:shadow-2xl hover:shadow-blue-50 relative overflow-hidden"
                        >
                            <div className={`w-16 h-16 ${dept.color} rounded-2xl flex items-center justify-center mb-12 group-hover:scale-110 transition-transform`}>
                                <dept.icon size={32} />
                            </div>
                            <h2 className="text-sm font-bold text-blue-600 mb-2 uppercase tracking-widest">{dept.name}</h2>
                            <h3 className="text-3xl font-black text-gray-900 mb-6 leading-tight">{dept.title}</h3>
                            <p className="text-gray-500 mb-10 leading-relaxed">{dept.desc}</p>
                            
                            <div className="space-y-4 mb-12">
                                {dept.stats.map(s => (
                                    <div key={s} className="flex items-center gap-3 text-xs font-bold text-gray-800">
                                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" /> {s}
                                    </div>
                                ))}
                            </div>

                            <Link to={`/departments/${dept.name}`} className="flex items-center justify-between w-full p-4 bg-white rounded-2xl text-gray-900 font-bold text-sm group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                View Department <ArrowRight size={18} />
                            </Link>

                            <Activity className="absolute -right-10 -bottom-10 w-48 h-48 opacity-0 group-hover:opacity-5 transition-opacity duration-700 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>

                <section className="bg-gray-900 p-20 rounded-[5rem] text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                         <div className="absolute top-10 left-10 w-96 h-96 bg-blue-600 rounded-full blur-[100px]" />
                         <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600 rounded-full blur-[100px]" />
                    </div>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8 border border-white/10">
                            <Sparkles size={14} /> Quick Assistance
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 max-w-3xl mx-auto tracking-tight">Need help choosing the right department?</h2>
                        <button onClick={() => (window as any).toggleChatbot()} className="px-10 py-5 bg-blue-600 text-white font-bold rounded-[2rem] hover:bg-blue-700 transition-all shadow-2xl shadow-blue-900 flex items-center gap-3 mx-auto">
                            Ask AI Assistant <ArrowRight size={20} />
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Departments;
