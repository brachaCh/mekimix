import dotenv from 'dotenv';
// Load environment variables.
dotenv.config();
import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health';
import itemsRoutes from './routes/items';
import { databaseService } from './services/database';
import dashboardRoutes from './routes/dashboardRoutes'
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
app.use('/api/calendar', calendarRoutes);
app.use('/api/user', userRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/auth', authRoutes); 

app.listen(PORT, async () => {
  console.log(`:rocket: Server running on port ${PORT}`);
  console.log(`:memo: Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`:globe_with_meridians: CORS enabled for: ${CORS_ORIGIN}`);
  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    console.log(':file_cabinet: Initializing database...');
    try {
      databaseService.canInitialize();
      try {
        console.log(':white_check_mark: Database initialized successfully');
      } catch (error) {
        console.error(':x: Database sample-data initialization failed');
      }
    } catch (error) {
      console.error(':x: Database not connected');
    }
  } else {
    console.log(':memo: Using mock data - Supabase not configured');
  }
});