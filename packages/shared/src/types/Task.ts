export enum TaskStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
}

export interface Task extends BaseEntity {
  meeting_id: string;
  original_meeting_id?: string;
  name:string;
  family_id: string;
  description: string;
  status: TaskStatus;
  comments?: string;
  completed_at?: string | null;
}
