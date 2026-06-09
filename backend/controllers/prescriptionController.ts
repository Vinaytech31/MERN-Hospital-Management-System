import { Prescription } from '../lib/models/Prescription.ts';
import { Appointment } from '../lib/models/Appointment.ts';

export const createPrescription = async (req: any, res: any) => {
  const { patientId, appointmentId, medicines, notes } = req.body;
  if (!patientId || !medicines || medicines.length === 0) {
    return res.status(400).json({ message: "Patient and medicines are required" });
  }

  const prescription = await (Prescription as any).create({
    patientId,
    doctorId: req.user._id,
    appointmentId,
    medicines,
    notes
  });

  if (appointmentId) {
    await (Appointment as any).findByIdAndUpdate(appointmentId, { status: 'Confirmed' }); // Mark as completed or confirmed
  }

  res.status(200).json({ success: true, message: "Prescription created!", prescription });
};

export const getPrescriptions = async (req: any, res: any) => {
  const { patientId } = req.params;
  const prescriptions = await (Prescription as any).find({ patientId }).populate('doctorId', 'firstName lastName doctorDepartment');
  res.status(200).json({ success: true, prescriptions });
};

export const getMyPrescriptions = async (req: any, res: any) => {
  const prescriptions = await (Prescription as any).find({ patientId: req.user._id }).populate('doctorId', 'firstName lastName doctorDepartment');
  res.status(200).json({ success: true, prescriptions });
};
