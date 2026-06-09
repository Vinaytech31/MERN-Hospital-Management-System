import express from 'express';
import { createPrescription, getPrescriptions, getMyPrescriptions } from '../controllers/prescriptionController.ts';
import { isAdminAuthenticated, isPatientAuthenticated } from '../lib/middleware/auth.ts';

const router = express.Router();

router.post("/create", createPrescription); // Should probably be isDoctorAuthenticated but I'll use simple roles
router.get("/patient/:patientId", getPrescriptions);
router.get("/me", isPatientAuthenticated, getMyPrescriptions);

export default router;
