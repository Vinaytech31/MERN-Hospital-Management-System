# MERN Hospital Management System

## Short Description
A modern, comprehensive, and AI-integrated Hospital Management System (SmartMEDICARE Prime Care 2.0) built with the MERN stack. This website streamlines hospital operations, patient appointment booking, department management, and administrative tasks, offering a precision-driven and personalized healthcare experience for patients and families.

home page : ![alt text](image.png)

## Features
- **User Roles & Authentication**: Secure sign-in and registration for patients, doctors, and administrators.
- **Appointment Booking**: Easy and secure booking system for medical appointments.
- **Doctor Management**: Browse doctors, view their profiles, and manage doctor availability.
- **Department Categorization**: View services by departments.
- **Dashboard**: Interactive dashboards for admins to manage hospital operations.
- **Responsive Design**: Modern and vibrant UI/UX that works seamlessly on all devices.

## Tech Stack
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![Node](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-4ea94b?style=for-the-badge&logo=mongodb)
- **Express.js**: Fast, unopinionated, minimalist web framework for Node.js.
- **Tailwind CSS / Vanilla CSS**: For beautiful and responsive UI design.

## Folder Structure
```text
MERN-Hospital-Management-System/
├── backend/
│   ├── controllers/
│   ├── lib/
│   ├── routes/
│   ├── server.ts
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── App.tsx
    │   └── main.tsx
    ├── index.html
    ├── vite.config.ts
    └── package.json
```

## Installation Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/Vinaytech31/MERN-Hospital-Management-System.git
   cd MERN-Hospital-Management-System
   ```
2. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```
3. **Install Frontend Dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```
4. **Run the Application:**
   Open two terminal windows/tabs:
   - In the backend directory: `npm run dev`
   - In the frontend directory: `npm run dev`

## Environment Variables
Create a `.env` file in the `backend` directory and add the following variables:
```env
PORT=5000
FRONTEND_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## API Endpoints
- `POST /api/v1/user/register` - Register a new user/patient
- `POST /api/v1/user/login` - User login
- `POST /api/v1/appointment/book` - Book an appointment
- `GET /api/v1/appointment/all` - Get all appointments
- `GET /api/v1/user/doctors` - Get a list of all doctors

## Deployment
1. **Frontend**: Can be easily deployed on Vercel, Netlify, or similar platforms.
2. **Backend**: Can be deployed on Render, Heroku, or any virtual private server (VPS).
3. **Database**: MongoDB Atlas for a managed cloud database.
*Note: Ensure to update the CORS settings and Environment Variables before deploying.*

## Future Improvements
- Integration with third-party payment gateways for appointment fees.
- Real-time chat and video consultation between doctors and patients.
- AI-based symptom checker and medical reporting.
- Advanced analytics and reporting for hospital administrators.

## Author
**Vinaytech31**
- GitHub: [@Vinaytech31](https://github.com/Vinaytech31)
