import { supabase } from "./supabaseClient";
import type { Task } from "../../../shared/src/types/Task"

type CreateTaskDTO = Omit<Task, 'id'>;

export const getTasksService = async (meetingId: string): Promise<Task[] | null> => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('meeting_id', meetingId)
    .order('created_at', { ascending: true });
  if (error) {
    if (error.code === "PGRST116" || error.code === "406") {
      return null;
    }
    throw error;
  }

  return data as Task[];

}

export const getOpenTasksByFamilyService = async (familyId: string): Promise<Task[]> => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('family_id', familyId)
    .neq('status', 'הושלם') 
    .order('created_at', { ascending: false }); 

  if (error) {
    if (error.code === "PGRST116" || error.code === "406") {
      return []; 
    }
    throw error;
  }

  return data as Task[];
};

export const getTaskByIdService = async (id: string): Promise<Task | null> => {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116" || error.code === "406") {
      return null;
    }
    throw error;
  }

  return data as Task;
};
export const createTaskService = async (task:CreateTaskDTO): Promise<Task | null> => {
  const { data, error } = await supabase
    .from("tasks")
    .insert([task])
    .select()
    .single();
  if (error) {
    if (error.code === "PGRST116" || error.code === "406") {
      return null;
    }
    throw error;
  }
  return data as Task;
}
export const updateTaskService = async (task: Task): Promise<Task|null> => {
  console.log("🚀 ~ file: taskService.ts:61 ~ updateTaskService ~ task:", task)
  const { data, error } = await supabase
    .from("tasks")
    .update(task)
    .eq("id", task.id)
    .select()
    .single();
  if (error) {
    if (error.code === "PGRST116" || error.code === "406") {
      return null;
    }
    throw error;
  }
  return data as Task;
}
export const deleteTaskById = async (taskId: string): Promise<string | null> => {
  const { data, error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", taskId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      return null;
    }
    throw error;
  }

  return taskId;
};

export async function getTasksServiceByFamilyId(family_id: string) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('family_id', family_id);

  if (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }

  return data;
}