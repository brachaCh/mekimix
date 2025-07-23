import express from 'express';
import {
  getTasks,
  getTasksByFamilyId,
  getOpenTasksByFamily,
  createTask,
  updateTask,
  deleteTask
} from '../controllers/taskController';

const router = express.Router();

router.get('/getTasks', getTasks);
router.get('/getTasksByFamilyId', getTasksByFamilyId); // תוקן ל־getTasksByFamilyId
router.get('/getOpenTasksByFamily', getOpenTasksByFamily);
router.post('/createTask', createTask);
router.put('/updateTask/:id', updateTask);
router.delete('/deleteTask/:id', deleteTask);

export default router;
