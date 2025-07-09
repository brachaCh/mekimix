export enum UserRole {
  MENTOR = 'mentor',
  ADMIN = 'admin',
}

export interface User {
  id?: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  phone?: string;
  address?: string | null;
   notifications?: {
    email: boolean;
    inApp: boolean;
  };
  active: boolean;
  lastLogin?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserToken{
  id:string;
  name:string;
  email:string;
  role:UserRole;
  phone:string;
}
