import express from 'express';
import { uploadReport, getReports, getMyReports } from '../controllers/reportController.ts';
import { isAdminAuthenticated, isPatientAuthenticated } from '../lib/middleware/auth.ts';

const router = express.Router();

router.post("/upload", uploadReport);
router.get("/patient/:patientId", getReports);
router.get("/me", isPatientAuthenticated, getMyReports);

export default router;
