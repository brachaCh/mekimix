import dotenv from 'dotenv';
// Load environment variables
dotenv.config();

import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health';
import itemsRoutes from './routes/items';
import { databaseService } from './services/database';
import dashboardRoutes from './routes/dashboardRoutes'
import taskRouter from './routes/taskRouter'
import calendarRoutes from './routes/calendarRoutes';
import userRoutes from './routes/userRoute';
import notificationsRoutes from './routes/notificationRoutes';
import meetingRoutes from "./routes/meetingRoutes";
import authRoutes from './routes/authRoutes';

const app = express();
const PORT = process.env.PORT;
const CORS_ORIGIN = process.env.CORS_ORIGIN;

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/items', itemsRoutes);
app.use('/api/dashboard',dashboardRoutes);
app.use('/api/tasks', taskRouter);
app.use('/api/calendar', calendarRoutes);
app.use('/api/user', userRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/auth' ,authRoutes);


app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${CORS_ORIGIN}`);
  
  // Initialize database with sample data if using Supabase
  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    console.log('🗄️ Initializing database...');
    try {
      databaseService.canInitialize();
      try {
        // await databaseService.initializeSampleData();
        console.log('✅ Database initialized successfully');  
      } catch (error) {
        console.error('❌ Database sample-data initialization failed');
      }
    } catch (error) {
      console.error('❌ Database not connected');
    }
  } else {
    console.log('📝 Using mock data - Supabase not configured');
  }
});
