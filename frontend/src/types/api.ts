import { Student } from './student';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedStudentData {
  content: Student[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

export interface DashboardSummary {
  totalStudents: number;
  maleStudents: number;
  femaleStudents: number;
  recentlyAddedStudents: Student[];
}
