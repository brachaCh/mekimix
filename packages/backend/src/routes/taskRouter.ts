
import express, { Request, Response } from "express";
import { updateTask, createTask,getTasks } from "../controllers/taskController";
const router = express.Router();


router.get('/getTasks', getTasks);
router.post('/createTask', createTask); 
router.patch('/updateTask/:id', updateTask);

export default router;