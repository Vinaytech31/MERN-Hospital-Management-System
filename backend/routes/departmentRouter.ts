import express from 'express';
import { addDepartment, getAllDepartments } from '../controllers/departmentController.ts';
import { isAdminAuthenticated } from '../lib/middleware/auth.ts';

const router = express.Router();

router.post("/add", isAdminAuthenticated, addDepartment);
router.get("/getall", getAllDepartments);

export default router;
