import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, Clock, Award, ShieldCheck, MapPin, Star, Heart, Share2, ArrowRight, Activity } from 'lucide-react';
import { motion } from 'motion/react';

const DoctorDetails = () => {
    const { id } = useParams();
    const [doctor, setDoctor] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const { data } = await axios.get(`/api/v1/user/doctors`);
                const found = data.doctors.find((d: any) => d._id === id);
                setDoctor(found);
            } catch (err) {} finally {
                setLoading(false);
            }
        };
        fetchDoctor();
    }, [id]);

    if (loading) return <div className="flex justify-center p-40"><div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>;
    if (!doctor) return <div className="p-40 text-center">Doctor not found.</div>;

    return (
        <div className="pt-28 pb-20 px-4 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Left: Info Card */}
                    <div className="lg:col-span-2 space-y-8">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 rounded-[3.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left"
                        >
                            <div className="w-56 h-72 rounded-[2.5rem] overflow-hidden bg-gray-100 shrink-0">
                                <img src={doctor.docAvatar?.url || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"} alt={doctor.firstName} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-3 mb-4 justify-center md:justify-start">
                                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest rounded-full">{doctor.doctorDepartment}</span>
                                    <div className="flex items-center gap-1 text-xs font-bold text-gray-700 bg-gray-50 px-3 py-1 rounded-full"><Star size={12} className="fill-blue-600 text-blue-600" /> 4.9 (120 Reviews)</div>
                                </div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-2">{doctor.firstName} {doctor.lastName}</h1>
                                <p className="text-gray-500 font-medium mb-6">{doctor.qualification || 'Advanced Medical Specialist'}</p>
                                
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                    <div className="bg-gray-50 p-4 rounded-3xl text-center">
                                        <p className="text-xl font-bold text-gray-900">{doctor.experience || '8'}+</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase">Exp. Years</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-3xl text-center">
                                        <p className="text-xl font-bold text-gray-900">2k+</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase">Patients</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-3xl text-center">
                                        <p className="text-xl font-bold text-gray-900">95%</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase">Success</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-3xl text-center">
                                        <p className="text-xl font-bold text-gray-900">12+</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase">Awards</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                                    <Link to={`/appointment?doctorId=${doctor._id}`} className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-200 flex items-center gap-2">Book Appointment <ArrowRight size={18} /></Link>
                                    <button className="p-4 bg-gray-50 text-gray-900 rounded-2xl hover:bg-white border border-gray-100"><Heart size={20} /></button>
                                    <button className="p-4 bg-gray-50 text-gray-900 rounded-2xl hover:bg-white border border-gray-100"><Share2 size={20} /></button>
                                </div>
                            </div>
                        </motion.div>

                        <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                             <h2 className="text-2xl font-bold text-gray-900 mb-6">About Specialist</h2>
                             <p className="text-gray-500 leading-relaxed text-lg mb-8">
                                {doctor.bio || "Dr. " + doctor.lastName + " is a highly skilled specialist in " + doctor.doctorDepartment + " with years of experience in diagnosing and treating complex medical conditions. Known for a patient-centric approach and commitment to excellence."}
                             </p>
                             <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Award size={20} className="text-blue-600" /> Qualifications</h3>
                                    <ul className="space-y-3 text-sm text-gray-500 font-medium">
                                        <li className="flex items-center gap-2 font-bold text-gray-700">Medical Degree from Global University</li>
                                        <li>Specialization in {doctor.doctorDepartment} Medicine</li>
                                        <li>Certified Advanced Medical Researcher</li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><ShieldCheck size={20} className="text-blue-600" /> Specializations</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {['Diagnostics', 'Care Management', 'Patient Advocacy'].map(s => (
                                            <span key={s} className="px-4 py-2 bg-gray-50 rounded-xl text-xs font-bold text-gray-600">{s}</span>
                                        ))}
                                    </div>
                                </div>
                             </div>
                        </div>
                    </div>

                    {/* Right: Booking Info */}
                    <div className="space-y-8">
                         <div className="bg-white p-8 rounded-[3.5rem] shadow-sm border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Working Hours</h3>
                            <div className="space-y-4">
                                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                                    <div key={day} className="flex justify-between items-center text-sm">
                                        <span className="font-bold text-gray-400">{day}</span>
                                        <span className="font-bold text-gray-900">09:00 - 18:00</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-8 border-t border-gray-50">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-2">Location</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center"><MapPin size={20} /></div>
                                    <p className="text-sm font-bold text-gray-900">SmartMediCare Central, Floor 4, Suite 12</p>
                                </div>
                            </div>
                         </div>

                         <div className="bg-blue-600 p-8 rounded-[3.5rem] shadow-2xl shadow-blue-200 text-white relative overflow-hidden">
                            <Activity className="absolute -right-10 -bottom-10 w-48 h-48 opacity-10" />
                            <h3 className="text-2xl font-bold mb-4">Emergency Contact</h3>
                            <p className="text-blue-100 mb-8 font-medium">Need immediate medical assistance? Contact our emergency unit.</p>
                            <a href="tel:123456789" className="text-3xl font-black block">+1 234 567 890</a>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;
