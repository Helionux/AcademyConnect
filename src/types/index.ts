export interface Student {
  id: string;
  fullName: string;
  matricule: string;
  email: string;
  dateOfBirth: string;
  universityId: string;
  facultyId: string;
  departmentId: string;
  filiereId: string;
  level: string;
  yearEntry: number;
  profileImage?: string;
  isVerified: boolean;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Faculty {
  id: string;
  name: string;
  code: string;
  description?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  facultyId: string;
  description?: string;
}

export interface Filiere {
  id: string;
  name: string;
  code: string;
  departmentId: string;
  description?: string;
}

export interface Level {
  id: string;
  name: string;
  code: string;
  order: number;
}

export interface University {
  id: string;
  name: string;
}

export interface SearchFilters {
  query?: string;
  facultyId?: string;
  departmentId?: string;
  filiereId?: string;
  level?: string;
  yearEntry?: number;
}

export interface User {
  id: string;
  email: string;
  role: 'student' | 'admin';
  studentProfile?: Student;
}
