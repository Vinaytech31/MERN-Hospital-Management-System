import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  nic: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
  appointment_date: { type: Date, required: true },
  department: { type: String, required: true },
  doctor: {
    firstName: String,
    lastName: String,
  },
  hasVisited: { type: Boolean, default: false },
  address: { type: String, required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
}, { timestamps: true });

export const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
