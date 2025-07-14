export enum UserRole {
  MENTOR = 'mentor',
  ADMIN = 'admin'
}

export enum FamilyStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  COMPLETED = 'completed'
}

export enum TaskStatus {
  PENDING = 'pending',
  COMPLETED = 'completed'
}

export enum NotificationStatus {
  UNREAD = 'unread',
  READ = 'read'
}

export enum NotificationType {
  MEETING_REMINDER = 'meeting_reminder',
  TASK_REMINDER = 'task_reminder',
  FAMILY_INACTIVE = 'family_inactive'
}

export enum RelatedEntityType {
  MEETING = 'meeting',
  TASK = 'task',
  FAMILY = 'family'
}

interface BaseEntity {
  _id: string;
  created_at: Date;
  updated_at: Date;
}

export interface Notification extends BaseEntity {
  user_id: string;
  type: NotificationType;
  content: string;
  date_time: Date;
  status: NotificationStatus;
  related_entity_id: string;
  related_entity_type: RelatedEntityType;
}
export type CreateNotificationDTO = Omit<Notification, '_id' | 'createdAt' | 'updatedAt'>;




