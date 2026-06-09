import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import fileUpload from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
import { connectDB } from "./lib/db.ts";

// Routes
import userRouter from "./routes/userRouter.ts";
import appointmentRouter from "./routes/appointmentRouter.ts";
import messageRouter from "./routes/messageRouter.ts";
import prescriptionRouter from "./routes/prescriptionRouter.ts";
import reportRouter from "./routes/reportRouter.ts";
import departmentRouter from "./routes/departmentRouter.ts";
import { errorMiddleware } from "./lib/middleware/error.ts";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;

  // Cloudinary config
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  // DB Connection
  await connectDB();

  // Middleware
  app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  }));

  // API Routes
  app.use("/api/v1/user", userRouter);
  app.use("/api/v1/appointment", appointmentRouter);
  app.use("/api/v1/message", messageRouter);
  app.use("/api/v1/prescription", prescriptionRouter);
  app.use("/api/v1/report", reportRouter);
  app.use("/api/v1/department", departmentRouter);

  app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "ok" });
  });

  app.use(errorMiddleware);



  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
