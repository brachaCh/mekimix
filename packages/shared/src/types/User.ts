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
  last_login?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserToken{
  id:string;
  name:string;
  email:string;
  role:UserRole;
  phone:string;
  last_login?: string | null;
}
