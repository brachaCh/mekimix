// Enums for commonly used values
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

// Base interface for all entities
interface BaseEntity {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}

// Notification interface 
export interface Notification extends BaseEntity {
  userId: string;
  type: NotificationType;
  content: string;
  dateTime: Date;
  status: NotificationStatus;
  relatedEntityId: string;
  relatedEntityType: RelatedEntityType;
}
