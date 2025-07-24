import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import { databaseService } from './services/database';
import dashboardRoutes from './routes/dashboardRoutes';
import admindashboardRoutes from './routes/authRoutes';
import taskRouter from './routes/taskRouter';
import calendarRoutes from './routes/calendarRoutes';
import userRoutes from './routes/userRoute';
import notificationsRoutes from './routes/notificationRoutes';
import authRoutes from './routes/authRoutes'
import meetingRoutes from "./routes/meetingRoutes";
import familyRoutes from './routes/familyRoutes';
import cookieParser from 'cookie-parser'; 
import pdfRoutes from './routes/pdfRoutes'; 
import mentorRoutes from './routes/mentorRoutes'; 

import { startAppointmentReminderJob } from './Jobs/meetingReminder';

const app = express();
const PORT = process.env.PORT;
const CORS_ORIGIN = process.env.CORS_ORIGIN;

app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/dashboard', dashboardRoutes);
app.use('/api/admin-dashboard', admindashboardRoutes);
app.use('/api/tasks', taskRouter);
app.use('/api/calendar', calendarRoutes);
app.use('/api/user', userRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/auth' ,authRoutes);
app.use('/api/dashboard',admindashboardRoutes);
app.use('/api/families', familyRoutes);
app.use('/api/admin',admindashboardRoutes);
app.use('/api/pdf', pdfRoutes);
app.use('/api/families',familyRoutes);
app.use('/api/mentor', mentorRoutes);

app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);

  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    console.log('🗄️ Initializing database...');
    try {
      databaseService.canInitialize();
      console.log('✅ Database initialized successfully');
    } catch (error) {
      console.error('❌ Database not connected');
    }
  } else {
    console.log('📝 Using mock data - Supabase not configured');
  }
});
startAppointmentReminderJob()