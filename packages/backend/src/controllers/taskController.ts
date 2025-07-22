import { Request, Response } from 'express';
import type { Task } from '../../../shared/src/types/Task';
import { deleteTaskById, getTaskByIdService, getTasksService, createTaskService, updateTaskService, getOpenTasksByFamilyService } from '../services/taskService';

type CreateTaskDTO = Omit<Task, 'id'>;

const checkIdValidity = (id: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
};

export const getTasks = async (req: Request, res: Response) => {
  const { meeting_id } = req.query;

  if (!meeting_id || typeof meeting_id !== 'string') {
    console.error("❌ meetingId missing or not a string:", meeting_id);
    return res.status(400).json({ error: 'Missing or invalid meetingId (not a string)' });
  }
  if (!checkIdValidity(meeting_id)) {
    console.error("❌ meetingId is not a valid UUID format:", meeting_id);
    return res.status(400).json({ error: 'Invalid meetingId format (must be UUID)' });
  }

  try {
    const tasks = await getTasksService(meeting_id);
   if (!tasks) {
      console.warn("⚠️ Task not found for id:", meeting_id);
      return res.status(404).json({ error: "Task not found" });
    }

    return res.status(200).json(tasks);

  } catch (e) {
    console.error("❌ Unexpected error in getTasks:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};

export const getOpenTasksByFamily = async (req: Request, res: Response) => {
  const { family_id } = req.query;

  if (!family_id || typeof family_id !== 'string') {
    console.error("❌ family_id missing or not a string:", family_id);
    return res.status(400).json({ error: 'Missing or invalid family_id (not a string)' });
  }

  if (!checkIdValidity(family_id)) {
    console.error("❌ family_id is not a valid UUID format:", family_id);
    return res.status(400).json({ error: 'Invalid family_id format (must be UUID)' });
  }

  try {
    const openTasks = await getOpenTasksByFamilyService(family_id);
    
    console.log(`✅ Found ${openTasks.length} open tasks for family ${family_id}`);
    return res.status(200).json(openTasks);

  } catch (e) {
    console.error("❌ Unexpected error in getOpenTasksByFamily:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};

export const getTaskById = async (req: Request, res: Response) => {
  const { id } = req.params;
  console.log("📥 Received task id:", id);

  if (!id || typeof id !== 'string') {
    console.error("❌ Missing or invalid task id parameter");
    return res.status(400).json({ error: 'Missing or invalid task id parameter' });
  }

  if (!checkIdValidity(id)) {
    console.error("❌ Task id is not a valid UUID:", id);
    return res.status(400).json({ error: 'Task id must be a valid UUID' });
  }

  try {
    const task = await getTaskByIdService(id);

    if (!task) {
      console.warn("⚠️ Task not found for id:", id);
      return res.status(404).json({ error: "Task not found" });
    }

    console.log("✅ Task found:", task);
    return res.status(200).json(task);
  } catch (e) {
    console.error("❌ Unexpected error in getTaskById:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};

export const createTask = async (req: Request, res: Response) => {
  const taskData: CreateTaskDTO = req.body;
  console.log("📥 Received task data:", taskData);

  try {
    const newTask = await createTaskService(taskData);

    if (!newTask) {
      console.error("❌ Failed to create task");
      return res.status(500).json({ error: "Failed to create task" });
    }

    console.log("✅ Task created successfully:", newTask);
    return res.status(201).json(newTask);

  } catch (e) {
    console.error("❌ Unexpected error in createTask:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const taskData = req.body;
  
  console.log("📥 Received update for task id:", id);
  console.log("📥 Update data:", taskData);

  if (!id || typeof id !== 'string') {
    console.error("❌ Missing or invalid task id parameter");
    return res.status(400).json({ error: 'Missing or invalid task id parameter' });
  }

  if (!checkIdValidity(id)) {
    console.error("❌ Task id is not a valid UUID:", id);
    return res.status(400).json({ error: 'Task id must be a valid UUID' });
  }

  try {
    const taskToUpdate: Task = { ...taskData, id };
    const updatedTask = await updateTaskService(taskToUpdate);

    if (!updatedTask) {
      console.warn("⚠️ Task not found for update, id:", id);
      return res.status(404).json({ error: "Task not found" });
    }

    console.log("✅ Task updated successfully:", updatedTask);
    return res.status(200).json(updatedTask);

  } catch (e) {
    console.error("❌ Unexpected error in updateTask:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  console.log("📥 Received delete request for task id:", id);

  if (!id || typeof id !== 'string') {
    console.error("❌ Missing or invalid task id parameter");
    return res.status(400).json({ error: 'Missing or invalid task id parameter' });
  }

  if (!checkIdValidity(id)) {
    console.error("❌ Task id is not a valid UUID:", id);
    return res.status(400).json({ error: 'Task id must be a valid UUID' });
  }

  try {
    const deletedTaskId = await deleteTaskById(id);

    if (!deletedTaskId) {
      console.warn("⚠️ Task not found for deletion, id:", id);
      return res.status(404).json({ error: "Task not found" });
    }

    console.log("✅ Task deleted successfully, id:", deletedTaskId);
    return res.status(200).json({ message: "Task deleted successfully", id: deletedTaskId });

  } catch (e) {
    console.error("❌ Unexpected error in deleteTask:", e);
    return res.status(500).json({ error: 'Unexpected server error' });
  }
};