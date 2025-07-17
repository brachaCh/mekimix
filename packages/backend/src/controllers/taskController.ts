import { Request, Response } from 'express';
import type { Task } from '../../../shared/src/types/Task';
import { deleteTaskById, getTaskByIdService, getTasksService, createTaskService, updateTaskService, getTasksServiceByFamilyId } from '../services/taskService';

type CreateTaskDTO = Omit<Task, 'id'>;

export const getTasks = async (req: Request, res: Response) => {
  const { meeting_id } = req.query;

  if (!meeting_id || typeof meeting_id !== 'string') {
    console.error("meetingId missing or not a string:", meeting_id);
    return res.status(400).json({ error: 'Missing or invalid meetingId (not a string)' });
  }
  if (!checkIdValidity(meeting_id)) {
    console.error("meetingId is not a valid UUID format:", meeting_id);
    return res.status(400).json({ error: 'Invalid meetingId format (must be UUID)' });
  }

  try {
    const tasks = await getTasksService(meeting_id);
   if (!tasks) {
      console.warn("Task not found for id:", meeting_id);
      return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json(tasks);


  } catch (e) {
    console.error("Unexpected error in getTasks:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};

export const getTasksByFamilyId = async (req: Request, res: Response) => {
  const { family_id } = req.query;

  if (!family_id || typeof family_id !== 'string') {
    console.error("familyId missing or not a string:", family_id);
    return res.status(400).json({ error: 'Missing or invalid familyId (not a string)' });
  }
  if (!checkIdValidity(family_id)) {
    console.error(" familyId is not a valid UUID format:", family_id);
    return res.status(400).json({ error: 'Invalid familyId format (must be UUID)' });
  }

  try {
    const tasks = await getTasksServiceByFamilyId(family_id);
   if (!tasks) {
      console.warn("Task not found for id:", family_id);
      return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json(tasks);


  } catch (e) {
    console.error("Unexpected error in getTasks:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};


export const getTaskById = async (req: Request, res: Response) => {
  const { id } = req.params;
  console.log("Received task id:", id);

  if (!id || typeof id !== 'string') {
    console.error("Missing or invalid task id parameter");
    return res.status(400).json({ error: 'Missing or invalid task id parameter' });
  }

  if (!checkIdValidity(id)) {
    console.error("Task id is not a valid UUID:", id);
    return res.status(400).json({ error: 'Task id must be a valid UUID' });
  }

  try {
    const task = await getTaskByIdService(id);

    if (!task) {
      console.warn("Task not found for id:", id);
      return res.status(404).json({ error: "Task not found" });
    }

    console.log("Task found:", task);
    return res.status(200).json(task);
  } catch (error) {
    console.error("Error fetching task by id:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const createTask = async (req: Request, res: Response) => {
  console.log("Incoming body:", req.body);

  const {
    meeting_id,
    family_id,
    description,
    status,
    comments,
    original_meeting_id,
    completed_at
  } = req.body;

  const insertObject: CreateTaskDTO= {
    meeting_id: meeting_id,
    family_id: family_id,
    description,
    status,
    comments,
    original_meeting_id: original_meeting_id,
    completed_at: completed_at ?? null
  };

  console.log("Insert object:", insertObject);

  try {
    const insertedTask = await createTaskService(insertObject);

    if (!insertedTask) {
      return res.status(400).json({ error: "Task insertion failed (maybe constraint violation)" });
    }

    return res.status(201).json(insertedTask);

  } catch (error: any) {
    console.error("Unexpected error while inserting task:", error);
    return res.status(500).json({
      error: "Internal server error", errorMessage: error.message
    });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  console.log("Received task id:", id);

  if (!id || typeof id !== 'string') {
    console.error("Missing or invalid task id parameter");
    return res.status(400).json({ error: 'Missing or invalid task id parameter' });
  }

  if (!checkIdValidity(id)) {
    console.error("Task id is not a valid UUID:", id);
    return res.status(400).json({ error: 'Task id must be a valid UUID' });
  }

  const {
    description,
    status,
    comments,
    completed_at
  } = req.body;
  const taskOriginal = await getTaskByIdService(id);
  if (!taskOriginal) {
    console.error("Task not found for id:", id);
    return res.status(404).json({ error: "Task not found" });
  }
  const updateObject: Task = {
    id: taskOriginal.id,
    meeting_id: taskOriginal.meeting_id,
    family_id: taskOriginal.family_id,
    description: description ?? taskOriginal?.description,
    status: status ?? taskOriginal?.status,
    comments: comments ?? taskOriginal?.comments,
    original_meeting_id: taskOriginal?.original_meeting_id,
    completed_at: completed_at ?? taskOriginal?.completed_at,
    updated_at: new Date()
  };


  try {
    const updatedTask = await updateTaskService(updateObject);

    if (!updatedTask) {
      return res.status(400).json({ error: "Task update failed (maybe constraint violation)" });
    }

    return res.status(200).json(updatedTask);

  } catch (error: any) {
    return res.status(500).json({
      error: 'Unexpected server error',
    });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  try {
    if (!id || typeof id !== 'string') {
      console.error("Missing or invalid task id parameter");
      return res.status(400).json({ error: 'Missing or invalid task id parameter' });
    }
    if (!uuidRegex.test(id)) {
      console.error(" Task id is not a valid UUID:", id);
      return res.status(400).json({ error: 'Task id must be a valid UUID' });
    }

    const deletedId = await deleteTaskById(id);

    if (!deletedId) {
      console.error(" Task not found for deletion:", id);
      return res.status(404).json({ error: 'Task not found' });
    }

    console.log("Task deleted successfully:", deletedId);
    return res.status(204).send(); 
  } catch (error: any) {
    console.error("Unexpected error while deleting task:", error.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
};


const checkIdValidity = (id: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
};