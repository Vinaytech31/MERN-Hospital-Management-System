import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Calendar, ClipboardList, PenTool, User as UserIcon, FileText, CreditCard, Bell, Download, Clock, Activity, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PatientPortal = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [appointments, setAppointments] = useState<any[]>([]);
    const [prescriptions, setPrescriptions] = useState<any[]>([]);
    const [reports, setReports] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [aptRes, preRes, repRes] = await Promise.all([
                    axios.get('/api/v1/appointment/getall'),
                    axios.get('/api/v1/prescription/me'),
                    axios.get('/api/v1/report/me')
                ]);
                
                // Filter appointments for me (or ideally backend handles it)
                setAppointments(aptRes.data.appointments.filter((a: any) => a.patientId?._id === user?._id || a.patientId === user?._id));
                setPrescriptions(preRes.data.prescriptions || []);
                setReports(repRes.data.reports || []);
            } catch (err) {} finally {
                setLoading(false);
            }
        };
        if (user) fetchData();
    }, [user]);

    return (
        <div className="pt-28 pb-20 px-4 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
                {/* Sidebar */}
                <div className="lg:w-72 shrink-0">
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 mb-8 text-center">
                         <div className="w-24 h-24 bg-blue-50 rounded-[2rem] mx-auto mb-4 flex items-center justify-center text-blue-600">
                            <UserIcon size={40} />
                         </div>
                         <h2 className="text-xl font-bold text-gray-900">{user?.firstName} {user?.lastName}</h2>
                         <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Patient ID: {user?._id?.slice(-6)}</p>
                    </div>

                    <div className="flex flex-col gap-2">
                        {[
                            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                            { id: 'appointments', icon: Calendar, label: 'My Appointments' },
                            { id: 'reports', icon: FileText, label: 'Medical Reports' },
                            { id: 'prescriptions', icon: PenTool, label: 'Prescriptions' },
                            { id: 'billing', icon: CreditCard, label: 'Billing' },
                            { id: 'settings', icon: UserIcon, label: 'Profile Settings' }
                        ].map(item => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' : 'bg-white text-gray-400 hover:text-blue-600 border border-gray-100'}`}
                            >
                                <item.icon size={20} /> {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-8">
                    {activeTab === 'dashboard' && (
                        <>
                             <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                                    <Activity className="text-blue-600 mb-4" size={24} />
                                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Health Status</p>
                                    <p className="text-2xl font-black text-gray-900">Excellent</p>
                                </div>
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                                    <Bell className="text-amber-500 mb-4" size={24} />
                                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Notifications</p>
                                    <p className="text-2xl font-black text-gray-900">{appointments.filter(a => a.status === 'Pending').length} Pending</p>
                                </div>
                                <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-xl shadow-blue-200 text-white">
                                    <Clock className="text-blue-100 mb-4" size={24} />
                                    <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mb-1">Next Visit</p>
                                    <p className="text-2xl font-black">{appointments.find(a => a.status === 'Confirmed')?.appointment_date || 'None scheduled'}</p>
                                </div>
                             </div>

                             <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                                <div className="flex justify-between items-center mb-8">
                                    <h3 className="text-2xl font-bold text-gray-900">Upcoming Appointments</h3>
                                    <button onClick={() => setActiveTab('appointments')} className="text-sm font-bold text-blue-600 flex items-center gap-2">View all <ArrowRight size={16} /></button>
                                </div>
                                <div className="space-y-4">
                                    {appointments.slice(0, 3).map(apt => (
                                        <div key={apt._id} className="p-6 bg-gray-50 rounded-3xl flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 font-bold mb-0 shadow-sm"><Calendar size={20} /></div>
                                                <div>
                                                    <p className="font-bold text-gray-900">Dr. {apt.doctor?.firstName} {apt.doctor?.lastName}</p>
                                                    <p className="text-xs text-gray-400">{apt.appointment_date} • {apt.appointment_time}</p>
                                                </div>
                                            </div>
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                                                apt.status === 'Confirmed' ? 'bg-green-100 text-green-600' :
                                                apt.status === 'Cancelled' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                                            }`}>{apt.status}</span>
                                        </div>
                                    ))}
                                    {appointments.length === 0 && <p className="text-center py-10 text-gray-400">No appointments scheduled.</p>}
                                </div>
                             </div>
                        </>
                    )}

                    {activeTab === 'appointments' && (
                        <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8">History & Schedule</h3>
                            <div className="space-y-4">
                                {appointments.map(apt => (
                                    <div key={apt._id} className="p-8 bg-gray-50 rounded-[2.5rem] flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 bg-white rounded-[1.5rem] flex items-center justify-center text-blue-600 shadow-sm"><Calendar size={28} /></div>
                                            <div>
                                                <p className="text-lg font-bold text-gray-900">Dr. {apt.doctor?.firstName} {apt.doctor?.lastName}</p>
                                                <p className="text-sm text-gray-400 font-medium uppercase tracking-widest">{apt.doctorDepartment}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="text-right hidden md:block">
                                                <p className="font-bold text-gray-900">{apt.appointment_date}</p>
                                                <p className="text-xs text-gray-400">{apt.appointment_time}</p>
                                            </div>
                                            <span className={`px-5 py-2 rounded-2xl text-xs font-bold uppercase tracking-widest ${
                                                apt.status === 'Confirmed' ? 'bg-green-500 text-white' :
                                                apt.status === 'Cancelled' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
                                            }`}>{apt.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'prescriptions' && (
                         <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8">My Prescriptions</h3>
                            <div className="space-y-4">
                                {prescriptions.map(p => (
                                    <div key={p._id} className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 flex items-center justify-between">
                                        <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm"><PenTool size={24} /></div>
                                            <div>
                                                <p className="text-lg font-bold text-gray-900">Prescription from Dr. {p.doctorId?.lastName}</p>
                                                <p className="text-sm text-gray-400">{new Date(p.date).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-bold rounded-2xl hover:bg-blue-600 transition-all"><Download size={18} /> PDF</button>
                                    </div>
                                ))}
                                {prescriptions.length === 0 && (
                                    <div className="p-20 text-center border-4 border-dashed border-gray-100 rounded-[3rem]">
                                        <p className="text-gray-400 font-medium">No prescriptions found yet.</p>
                                    </div>
                                )}
                            </div>
                         </div>
                    )}

                    {activeTab === 'reports' && (
                         <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                             <h3 className="text-2xl font-bold text-gray-900 mb-8">Lab Results & Reports</h3>
                             <div className="grid md:grid-cols-2 gap-6">
                                 {reports.map(r => (
                                     <div key={r._id} className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 group hover:border-blue-200 transition-all">
                                         <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-6 shadow-sm"><FileText size={20} /></div>
                                         <h4 className="text-lg font-bold text-gray-900 mb-1">{r.title}</h4>
                                         <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-6">{r.category} Report</p>
                                         <a href={r.reportFile?.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:gap-4 transition-all">Download Report <ArrowRight size={16} /></a>
                                     </div>
                                 ))}
                                {reports.length === 0 && (
                                    <div className="md:col-span-2 p-20 text-center border-4 border-dashed border-gray-100 rounded-[3rem]">
                                        <p className="text-gray-400 font-medium font-bold uppercase tracking-widest text-[10px]">Your medical records will appear here.</p>
                                    </div>
                                )}
                             </div>
                         </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PatientPortal;
