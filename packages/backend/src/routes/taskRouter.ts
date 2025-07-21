import express, { Request, Response } from "express";
import { updateTask, createTask, getTasks ,deleteTask,getTaskById, getTasksByFamilyId, getOpenTasksByFamily} from "../controllers/taskController";
const router = express.Router();

router.get('/getTasks', getTasks);
router.get('/getTasksByFamilyId', getTasksByFamilyId);

router.get('/getTasks', getTasks);
router.get('/getOpenTasksByFamily', getOpenTasksByFamily);
router.post('/createTask', createTask);
router.put('/updateTask/:id', updateTask);
router.delete('/deleteTask/:id', deleteTask);

export default router;