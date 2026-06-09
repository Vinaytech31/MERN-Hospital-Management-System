import { User } from '../lib/models/User.ts';
import { Message } from '../lib/models/Message.ts';
import jwt from 'jsonwebtoken';
import { v2 as cloudinary } from 'cloudinary';
import { catchAsync } from '../lib/utils/catchAsync.ts';
import { ErrorHandler } from '../lib/middleware/error.ts';

export const registerPatient = catchAsync(async (req: any, res: any, next: any) => {
  const { firstName, lastName, email, phone, nic, dob, gender, password } = req.body;
  if (!firstName || !lastName || !email || !phone || !nic || !dob || !gender || !password) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }

  let user = await (User as any).findOne({ email });
  if (user) return next(new ErrorHandler("User already registered!", 400));

  user = await (User as any).create({ firstName, lastName, email, phone, nic, dob, gender, password, role: "Patient" });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { 
    expiresIn: process.env.JWT_EXPIRES as any 
  });

  res.status(200).json({ success: true, message: "User Registered!", token, user });
});

export const login = catchAsync(async (req: any, res: any, next: any) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) return next(new ErrorHandler("Please fill all details", 400));

  const user = await (User as any).findOne({ email }).select("+password");
  if (!user) return next(new ErrorHandler("Invalid Email or Password!", 400));

  const isPasswordMatch = await (user as any).comparePassword(password);
  if (!isPasswordMatch) return next(new ErrorHandler("Invalid Email or Password!", 400));

  if (role !== user.role) return next(new ErrorHandler("User with this role not found!", 400));

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { 
    expiresIn: process.env.JWT_EXPIRES as any 
  });
  res.status(200).json({ success: true, message: "Login Successful!", token, user });
});

export const addNewAdmin = catchAsync(async (req: any, res: any, next: any) => {
  const { firstName, lastName, email, phone, nic, dob, gender, password } = req.body;
  if (!firstName || !lastName || !email || !phone || !nic || !dob || !gender || !password) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }

  const isRegistered = await (User as any).findOne({ email });
  if (isRegistered) return next(new ErrorHandler(`${isRegistered.role} with this email already exists!`, 400));

  const admin = await (User as any).create({ firstName, lastName, email, phone, nic, dob, gender, password, role: "Admin" });
  res.status(200).json({ success: true, message: "New Admin Registered!", admin });
});

export const addNewDoctor = catchAsync(async (req: any, res: any, next: any) => {
  if (!req.files || Object.keys(req.files).length === 0) return next(new ErrorHandler("Doctor Avatar Required!", 400));
  const { docAvatar } = req.files;
  const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedFormats.includes(docAvatar.mimetype)) return next(new ErrorHandler("File Format Not Supported!", 400));

  const { firstName, lastName, email, phone, nic, dob, gender, password, doctorDepartment } = req.body;
  if (!firstName || !lastName || !email || !phone || !nic || !dob || !gender || !password || !doctorDepartment || !docAvatar) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }

  const isRegistered = await (User as any).findOne({ email });
  if (isRegistered) return next(new ErrorHandler("Doctor with this email already exists!", 400));

  const cloudinaryResponse = await cloudinary.uploader.upload(docAvatar.tempFilePath);
  if (!cloudinaryResponse || cloudinaryResponse.error) return next(new ErrorHandler("Cloudinary Error", 500));

  const doctor = await (User as any).create({
    firstName, lastName, email, phone, nic, dob, gender, password, role: "Doctor", doctorDepartment,
    docAvatar: { public_id: cloudinaryResponse.public_id, url: cloudinaryResponse.secure_url }
  });
  res.status(200).json({ success: true, message: "New Doctor Registered!", doctor });
});

export const getAllDoctors = catchAsync(async (req: any, res: any) => {
  const doctors = await (User as any).find({ role: "Doctor" });
  res.status(200).json({ success: true, doctors });
});

export const getUserDetails = catchAsync(async (req: any, res: any) => {
  const user = req.user;
  res.status(200).json({ success: true, user });
});

export const logoutAdmin = catchAsync(async (req: any, res: any) => {
  res.status(200).json({ success: true, message: "Admin Logged Out!" });
});

export const logoutPatient = catchAsync(async (req: any, res: any) => {
  res.status(200).json({ success: true, message: "Patient Logged Out!" });
});

