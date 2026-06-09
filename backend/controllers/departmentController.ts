import { Department } from '../lib/models/Department.ts';
import { v2 as cloudinary } from 'cloudinary';

export const addDepartment = async (req: any, res: any) => {
  const { name, description, icon } = req.body;
  let image = {};
  if (req.files && req.files.image) {
    const cloudinaryResponse = await cloudinary.uploader.upload(req.files.image.tempFilePath);
    image = { public_id: cloudinaryResponse.public_id, url: cloudinaryResponse.secure_url };
  }

  const department = await (Department as any).create({ name, description, icon, image });
  res.status(200).json({ success: true, message: "Department added!", department });
};

export const getAllDepartments = async (req: any, res: any) => {
  const departments = await (Department as any).find();
  res.status(200).json({ success: true, departments });
};
