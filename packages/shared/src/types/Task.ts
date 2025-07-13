export enum TaskStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
}

export interface Task {
  id?: string;
  meeting_id: string;
  family_id: string;
  description: string;
  status: TaskStatus;
  comments?: string;
  original_meeting_id?: string;
  completed_at?: string | null;
  created_at?: string;  
  updated_at?: string;
}
