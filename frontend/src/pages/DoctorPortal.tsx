import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, Users, Calendar, ClipboardList, PenTool, User as UserIcon, Plus, Check, X, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const DoctorPortal = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [appointments, setAppointments] = useState<any[]>([]);
    const [stats, setStats] = useState({ today: 0, total: 0, earnings: 0 });

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const { data } = await axios.get('/api/v1/appointment/getall', {
                    headers: { doctorToken: localStorage.getItem('doctorToken') }
                });
                setAppointments(data.appointments);
                
                // Mock stats
                setStats({
                    today: data.appointments.filter((a: any) => new Date(a.appointment_date).toDateString() === new Date().toDateString()).length,
                    total: data.appointments.length,
                    earnings: data.appointments.filter((a: any) => a.status === 'Confirmed').length * 150
                });
            } catch (err) {}
        };
        fetchAppointments();
    }, []);

    const updateStatus = async (id: string, status: string) => {
        try {
            await axios.put(`/api/v1/appointment/status/${id}`, { status }, {
                headers: { doctorToken: localStorage.getItem('doctorToken') }
            });
            toast.success(`Appointment ${status}`);
            setAppointments(prev => prev.map(a => a._id === id ? { ...a, status } : a));
        } catch (err) {
            toast.error("Failed to update status");
        }
    };

    return (
        <div className="pt-28 pb-20 px-4 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
                {/* Sidebar */}
                <div className="lg:w-64 shrink-0 space-y-4">
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold">DR</div>
                        <div>
                            <p className="text-sm font-bold text-gray-900">{user?.firstName} {user?.lastName}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{user?.doctorDepartment}</p>
                        </div>
                    </div>

                    {[
                        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                        { id: 'appointments', icon: Calendar, label: 'Appointments' },
                        { id: 'patients', icon: Users, label: 'My Patients' },
                        { id: 'prescriptions', icon: PenTool, label: 'Prescriptions' },
                        { id: 'profile', icon: UserIcon, label: 'Profile Settings' }
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' : 'bg-white text-gray-400 hover:text-blue-600 border border-gray-100'}`}
                        >
                            <item.icon size={20} /> {item.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-8">
                    {activeTab === 'dashboard' && (
                        <>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Today's Appointments</p>
                                    <p className="text-4xl font-black text-gray-900">{stats.today}</p>
                                </div>
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Total Patients</p>
                                    <p className="text-4xl font-black text-gray-900">{stats.total}</p>
                                </div>
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Estimated Earnings</p>
                                    <p className="text-4xl font-black text-green-600">${stats.earnings}</p>
                                </div>
                            </div>

                            <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                                <h3 className="text-2xl font-bold text-gray-900 mb-8">Pending Reviews</h3>
                                <div className="space-y-4">
                                    {appointments.filter(a => a.status === 'Pending').map(apt => (
                                        <div key={apt._id} className="p-6 bg-gray-50 rounded-3xl flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-bold text-gray-400"><Users size={20} /></div>
                                                <div>
                                                    <p className="font-bold text-gray-900">{apt.patientId?.firstName} {apt.patientId?.lastName}</p>
                                                    <p className="text-xs text-gray-400">{apt.appointment_date} • {apt.appointment_time}</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button onClick={() => updateStatus(apt._id, 'Confirmed')} className="p-3 bg-green-100 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all"><Check size={20} /></button>
                                                <button onClick={() => updateStatus(apt._id, 'Rejected')} className="p-3 bg-red-100 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><X size={20} /></button>
                                            </div>
                                        </div>
                                    ))}
                                    {appointments.filter(a => a.status === 'Pending').length === 0 && (
                                        <p className="text-center text-gray-400 py-10">No pending appointments.</p>
                                    )}
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'appointments' && (
                        <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                             <h3 className="text-2xl font-bold text-gray-900 mb-8">All Appointments</h3>
                             <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Patient</th>
                                            <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Date/Time</th>
                                            <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                            <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {appointments.map(apt => (
                                            <tr key={apt._id} className="group">
                                                <td className="py-6">
                                                    <p className="font-bold text-gray-900">{apt.patientId?.firstName} {apt.patientId?.lastName}</p>
                                                    <p className="text-xs text-gray-400">ID: {apt._id.slice(-6)}</p>
                                                </td>
                                                <td className="py-6">
                                                    <p className="font-bold text-gray-900">{apt.appointment_date}</p>
                                                    <p className="text-xs text-gray-400">{apt.appointment_time}</p>
                                                </td>
                                                <td className="py-6">
                                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                                                        apt.status === 'Confirmed' ? 'bg-green-100 text-green-600' :
                                                        apt.status === 'Rejected' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                                                    }`}>
                                                        {apt.status}
                                                    </span>
                                                </td>
                                                <td className="py-6 text-right">
                                                    <button className="p-2 hover:bg-gray-100 rounded-xl"><ClipboardList size={18} className="text-gray-400" /></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                             </div>
                        </div>
                    )}

                    {activeTab === 'prescriptions' && (
                        <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                             <div className="flex justify-between items-center mb-10">
                                <h3 className="text-2xl font-bold text-gray-900">Digital Prescriptions</h3>
                                <button className="px-6 py-3 bg-blue-600 text-white text-sm font-bold rounded-2xl flex items-center gap-2 hover:bg-blue-700 transition-all"><Plus size={18} /> Create New</button>
                             </div>
                             <div className="p-20 text-center border-4 border-dashed border-gray-100 rounded-[3rem]">
                                <p className="text-gray-400 mb-4 font-medium">Create prescriptions for your patients and they will be able to download them from their dashboard.</p>
                             </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DoctorPortal;
