import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  medicines: [{
    name: { type: String, required: true },
    dosage: { type: String, required: true }, // e.g., "1-0-1"
    duration: { type: String, required: true }, // e.g., "7 days"
    instructions: String
  }],
  notes: { type: String },
  date: { type: Date, default: Date.now },
}, { timestamps: true });

export const Prescription = mongoose.models.Prescription || mongoose.model('Prescription', prescriptionSchema);
