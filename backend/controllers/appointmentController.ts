import { Appointment } from '../lib/models/Appointment.ts';
import { User } from '../lib/models/User.ts';
import { catchAsync } from '../lib/utils/catchAsync.ts';
import { ErrorHandler } from '../lib/middleware/error.ts';

export const postAppointment = catchAsync(async (req: any, res: any, next: any) => {
  const { firstName, lastName, email, phone, nic, dob, gender, appointment_date, department, doctor_firstName, doctor_lastName, hasVisited, address } = req.body;

  if (!firstName || !lastName || !email || !phone || !nic || !dob || !gender || !appointment_date || !department || !doctor_firstName || !doctor_lastName || !address) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }

  const isConflict = await User.find({
    firstName: doctor_firstName as any,
    lastName: doctor_lastName as any,
    role: "Doctor" as any,
    doctorDepartment: department as any,
  } as any);

  if (isConflict.length === 0) return next(new ErrorHandler("Doctor not found", 404));
  if (isConflict.length > 1) return next(new ErrorHandler("Doctors Conflict! Please contact via Email or Phone!", 400));

  const doctorId = isConflict[0]._id;
  const patientId = req.user._id;

  const appointment = await Appointment.create({
    firstName, lastName, email, phone, nic, dob, gender, appointment_date, department,
    doctor: { firstName: doctor_firstName, lastName: doctor_lastName },
    hasVisited, address, doctorId, patientId
  });

  res.status(200).json({ success: true, message: "Appointment Sent!", appointment });
});

export const getAllAppointments = catchAsync(async (req: any, res: any) => {
  const appointments = await Appointment.find();
  res.status(200).json({ success: true, appointments });
});

export const updateAppointmentStatus = catchAsync(async (req: any, res: any, next: any) => {
  const { id } = req.params;
  let appointment = await (Appointment as any).findById(id);
  if (!appointment) return next(new ErrorHandler("Appointment not found!", 404));

  appointment = await (Appointment as any).findByIdAndUpdate(id, req.body as any, { new: true, runValidators: true } as any);
  res.status(200).json({ success: true, message: "Appointment Status Updated!", appointment });
});

export const deleteAppointment = catchAsync(async (req: any, res: any, next: any) => {
  const { id } = req.params;
  const appointment = await (Appointment as any).findById(id);
  if (!appointment) return next(new ErrorHandler("Appointment not found!", 404));

  await appointment.deleteOne();
  res.status(200).json({ success: true, message: "Appointment Deleted!" });
});
