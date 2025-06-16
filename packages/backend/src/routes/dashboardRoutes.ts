import { Router, Request, Response } from 'express';

const router = Router();

// נתוני דמו
const mentorDashboardMock = {
  families: [
    { id: 1, name: 'משפחת כהן', status: 'OK' },
    { id: 2, name: 'משפחת לוי', status: 'Needs Attention' }
  ],
  tasks: [
    { id: 1, title: 'בדיקת מסמכים', completed: false },
    { id: 2, title: 'שיחת טלפון עם המשפחה', completed: true }
  ],
  meetings: [
    { id: 1, date: '2025-06-01', with: 'משפחת כהן' },
    { id: 2, date: '2025-06-10', with: 'משפחת לוי' }
  ],
  status: 'Active'
};

// GET /api/dashboard/mentor
router.get('/mentor', (req: Request, res: Response) => {
  res.json(mentorDashboardMock);
});

export default router;