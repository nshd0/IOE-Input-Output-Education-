
export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar?: string;
  school?: string;
}

export interface Permission {
  id: string;
  label: string;
  roles: UserRole[];
}

export const NAVIGATION_PERMISSIONS: Record<string, UserRole[]> = {
  teacher: ['ADMIN', 'TEACHER'],
  parent: ['ADMIN', 'PARENT'],
  student: ['ADMIN', 'STUDENT'],
  admin: ['ADMIN'],
};
