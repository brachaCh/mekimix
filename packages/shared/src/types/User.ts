import { BaseEntity } from "./BaseEntity";

export enum UserRole {
  MENTOR = 'mentor',
  ADMIN = 'admin',
}

export interface User extends BaseEntity{
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  phone?: string;
  address?: string | null;
   notifications?: {
    email: boolean;
    inApp: boolean;
  };
  active: boolean;
  last_login?: string | null;
  receive_emails?:boolean;
}

export interface UserToken{
  id:string;
  name:string;
  email:string;
  role:UserRole;
  phone:string;
  last_login?: string | null;
}
