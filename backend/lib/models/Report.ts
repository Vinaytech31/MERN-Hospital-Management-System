import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  reportFile: {
    public_id: String,
    url: String,
  },
  category: { type: String, enum: ['Lab', 'X-Ray', 'MRI', 'Other'], default: 'Lab' },
  date: { type: Date, default: Date.now },
}, { timestamps: true });

export const Report = mongoose.models.Report || mongoose.model('Report', reportSchema);
