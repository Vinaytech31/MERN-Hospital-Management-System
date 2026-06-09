import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Filter, Search, Star, Clock, MapPin, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const DoctorsListing = () => {
    const [doctors, setDoctors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [specialization, setSpecialization] = useState('All');

    const specialities = ['All', 'Pediatrics', 'Orthopedics', 'Cardiology', 'Neurology', 'Oncology', 'Radiology', 'Physical Therapy', 'Dermatology', 'ENT'];

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data } = await axios.get('/api/v1/user/doctors');
                setDoctors(data.doctors);
            } catch (err) {} finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    const filteredDoctors = doctors.filter(doc => {
        const matchesSearch = `${doc.firstName} ${doc.lastName}`.toLowerCase().includes(search.toLowerCase());
        const matchesSpec = specialization === 'All' || doc.doctorDepartment === specialization;
        return matchesSearch && matchesSpec;
    });

    return (
        <div className="pt-28 pb-20 px-4 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-5xl font-bold text-gray-900 tracking-tight">Our Specialists</h1>
                    <p className="text-gray-500 mt-2">Expert medical professionals dedicated to your health.</p>
                </header>

                {/* Filters */}
                <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 mb-12">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <Filter className="text-gray-400" size={18} />
                        <select
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                            className="bg-gray-50 border-none rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none font-medium pr-10 relative"
                        >
                            {specialities.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center p-20"><div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredDoctors.map((doc, i) => (
                            <motion.div
                                key={doc._id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-white p-4 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all group border border-gray-100"
                            >
                                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden mb-6 bg-gray-100 relative">
                                    <img src={doc.docAvatar?.url || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"} alt={doc.firstName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-gray-700 uppercase tracking-widest flex items-center gap-1">
                                        <Star size={10} className="fill-blue-600 text-blue-600" /> 4.9 (120 Reviews)
                                    </div>
                                </div>
                                <div className="px-4">
                                    <h3 className="text-xl font-bold text-gray-900">{doc.firstName} {doc.lastName}</h3>
                                    <p className="text-sm font-semibold text-blue-600 mb-4">{doc.doctorDepartment}</p>
                                    
                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-center gap-2 text-xs text-gray-500 font-medium"><Award size={14} className="text-gray-400" /> {doc.qualification || 'M.D. Specialist'}</div>
                                        <div className="flex items-center gap-2 text-xs text-gray-500 font-medium"><Clock size={14} className="text-gray-400" /> Mon - Sat, 09:00 - 18:00</div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                        <span className="text-lg font-bold text-gray-900">${doc.fees || 120} <span className="text-xs text-gray-400 font-normal">/ Session</span></span>
                                        <Link to={`/doctors/${doc._id}`} className="px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded-xl hover:bg-blue-600 transition-all">Book Now</Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DoctorsListing;
