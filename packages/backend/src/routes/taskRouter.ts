import { Router } from 'express';
import { updateTask, createTask, getTasks ,deleteTask,getTaskById} from "../controllers/taskController";

const router: Router = Router();

router.get('/getTasks', getTasks);
router.post('/createTask', createTask);
router.put('/updateTask/:id', updateTask);
router.delete('/deleteTask/:id', deleteTask);

export default router;