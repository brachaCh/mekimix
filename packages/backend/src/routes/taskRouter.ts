
import express, { Request, Response } from "express";
import { updateTask, createTask, getTasks ,deleteTask,getTaskById} from "../controllers/taskController";
const router = express.Router();

router.get('/getTasks', getTasks);
router.get('/getTasks/:id', getTaskById);
router.post('/createTask', createTask);
router.patch('/updateTask/:id', updateTask);
router.delete('/deleteTask/:id', deleteTask);

export default router;