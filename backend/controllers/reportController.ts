import { Report } from '../lib/models/Report.ts';
import { v2 as cloudinary } from 'cloudinary';

export const uploadReport = async (req: any, res: any) => {
  if (!req.files || !req.files.reportFile) return res.status(400).json({ message: "Report file required" });
  const { patientId, title, description, category } = req.body;

  const cloudinaryResponse = await cloudinary.uploader.upload(req.files.reportFile.tempFilePath, {
    resource_type: "auto"
  });

  const report = await (Report as any).create({
    patientId,
    doctorId: req.user._id,
    title,
    description,
    category,
    reportFile: {
      public_id: cloudinaryResponse.public_id,
      url: cloudinaryResponse.secure_url
    }
  });

  res.status(200).json({ success: true, message: "Report uploaded!", report });
};

export const getReports = async (req: any, res: any) => {
  const { patientId } = req.params;
  const reports = await (Report as any).find({ patientId }).populate('doctorId', 'firstName lastName');
  res.status(200).json({ success: true, reports });
};

export const getMyReports = async (req: any, res: any) => {
  const reports = await (Report as any).find({ patientId: req.user._id }).populate('doctorId', 'firstName lastName');
  res.status(200).json({ success: true, reports });
};
