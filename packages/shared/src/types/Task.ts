export enum TaskStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
}

export interface Task {
  id?: string;
  meetingId: string;
  familyId: string;
  description: string;
  status: TaskStatus;
  comments?: string;
  originalMeetingId?: string;
  completedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}
