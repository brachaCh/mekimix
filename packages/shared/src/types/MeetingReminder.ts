import { BaseEntity } from "./BaseEntity";

export interface MeetingReminder extends BaseEntity{
  meeting_id: string;
  user_id: string;
  content: string;
  is_private?: boolean;
}
