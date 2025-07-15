
import express, { Request, Response } from "express";
import { updateTask, createTask, getTasks,getAllTasks  } from "../controllers/taskController";
const router = express.Router();

router.get('/getTasks', getTasks);
router.get('/getAllTasks', getAllTasks);
router.post('/createTask', createTask);
router.patch('/updateTask/:id', updateTask);

export default router;