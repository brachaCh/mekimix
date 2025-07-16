import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { databaseService } from './services/database';
import dashboardRoutes from './routes/dashboardRoutes';
import admindashboardRoutes from './routes/admindashboardRoutes';
import taskRouter from './routes/taskRouter';
import calendarRoutes from './routes/calendarRoutes';
import userRoutes from './routes/userRoute';
import notificationsRoutes from './routes/notificationRoutes';
import meetingRoutes from './routes/meetingRoutes';
import authRoutes from './routes/authRoutes';
import familyRoutes from './routes/familyRoutes'; // ← חדש
import admindashboardRoutes from './routes/admindashboardRoutes';
import familyRoutes from './routes/familyRoutes'
import cookieParser from 'cookie-parser';

const app = express();
const PORT = process.env.PORT;
const CORS_ORIGIN = process.env.CORS_ORIGIN;

app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// ראוטים
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/admin-dashboard', admindashboardRoutes); // ← תיקון
app.use('/api/tasks', taskRouter);
app.use('/api/calendar', calendarRoutes);
app.use('/api/user', userRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/families', familyRoutes); // ← חדש

app.use('/api/auth' ,authRoutes);
app.use('/api/admin',admindashboardRoutes);
app.use('/api/families',familyRoutes);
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
