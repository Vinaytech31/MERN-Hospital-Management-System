import jwt from 'jsonwebtoken';
import { User } from '../models/User.ts';
import { Request, Response, NextFunction } from 'express';

export const isAdminAuthenticated = async (req: any, res: Response, next: NextFunction): Promise<any> => {
  const token = req.cookies?.adminToken || req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Admin not authenticated" });

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = await (User as any).findById(decoded.id);
    if (req.user?.role !== "Admin") return res.status(403).json({ message: "Access denied" });
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const isPatientAuthenticated = async (req: any, res: Response, next: NextFunction): Promise<any> => {
  const token = req.cookies?.patientToken || req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Patient not authenticated" });

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = await (User as any).findById(decoded.id);
    if (req.user?.role !== "Patient") return res.status(403).json({ message: "Access denied" });
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
