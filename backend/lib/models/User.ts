import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  nic: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
  password: { type: String, required: true, select: false },
  role: { type: String, required: true, enum: ['Admin', 'Patient', 'Doctor'] },
  doctorDepartment: { type: String },
  docAvatar: {
    public_id: String,
    url: String,
  },
  // Added fields
  qualification: { type: String },
  experience: { type: Number }, // in years
  fees: { type: Number },
  bio: { type: String },
  availability: [{
    day: String,
    startTime: String,
    endTime: String
  }],
  status: { type: String, enum: ['Active', 'On Leave', 'Retired'], default: 'Active' },
}, { timestamps: true });

userSchema.pre('save', async function(this: any, next: any) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function(enteredPassword: string) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.models.User || mongoose.model('User', userSchema);
