import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Loader2, CheckCircle2, Clock, XCircle, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAppointments = async () => {
    try {
      const { data } = await axios.get('/api/v1/appointment/getall', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setAppointments(data.appointments);
    } catch (err: any) {
      setError('Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await axios.put(`/api/v1/appointment/update/${id}`, { status }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchAppointments();
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 p-6 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Admin Dashboard</h1>
            <p className="text-gray-500 mt-2">Manage appointments and doctor registrations</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500">Total Appointments</span>
            <span className="text-2xl font-bold text-blue-600">{appointments.length}</span>
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-600" size={48} /></div>
        ) : error ? (
          <div className="text-red-600 p-8 bg-red-50 rounded-2xl text-center">{error}</div>
        ) : (
          <div className="grid gap-6">
            {appointments.map((apt) => (
              <motion.div
                key={apt._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow grid lg:grid-cols-4 gap-6 items-center"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{apt.firstName} {apt.lastName}</h3>
                  <p className="text-sm text-gray-500">{apt.email}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Appointment</p>
                  <p className="text-sm font-semibold text-gray-700">{new Date(apt.appointment_date).toLocaleDateString()}</p>
                  <p className="text-xs text-blue-600 font-medium">Dr. {apt.doctor.firstName} ({apt.department})</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    apt.status === 'Confirmed' ? 'bg-green-100 text-green-600' :
                    apt.status === 'Cancelled' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {apt.status}
                  </span>
                </div>
                <div className="flex justify-end gap-2">
                  <button onClick={() => handleStatusUpdate(apt._id, 'Confirmed')} className="p-2 text-green-600 hover:bg-green-50 rounded-xl transition-colors" title="Confirm"><CheckCircle2 size={24}/></button>
                  <button onClick={() => handleStatusUpdate(apt._id, 'Cancelled')} className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors" title="Cancel"><XCircle size={24}/></button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
