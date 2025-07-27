
import express, { Router } from 'express';
import { updateTask, createTask, getTasks, deleteTask, getTaskById, getOpenTasksByFamily,getTasksByFamilyId ,getAllTasks  } from "../controllers/taskController";

const router: Router = express.Router();


router.get('/getTasks', getTasks);
router.get('/getAllTasks', getAllTasks);
router.get('/getTasksByFamilyId', getTasksByFamilyId); 
router.get('/getOpenTasksByFamily', getOpenTasksByFamily);
router.post('/createTask', createTask);
router.put('/updateTask/:id', updateTask);
router.delete('/deleteTask/:id', deleteTask);

export default router;
