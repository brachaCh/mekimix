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
