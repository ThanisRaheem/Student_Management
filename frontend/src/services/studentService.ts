import api from '@/lib/api';
import { Student, StudentFormData } from '@/types/student';
import { ApiResponse, PaginatedStudentData } from '@/types/api';

export const studentService = {
  getStudents: async (
    page: number = 0,
    size: number = 10,
    sortBy: string = 'createdAt',
    direction: string = 'desc'
  ): Promise<ApiResponse<PaginatedStudentData>> => {
    const response = await api.get<ApiResponse<PaginatedStudentData>>('/api/students', {
      params: { page, size, sortBy, direction },
    });
    return response.data;
  },

  searchStudents: async (keyword: string): Promise<ApiResponse<PaginatedStudentData>> => {
    const response = await api.get<ApiResponse<PaginatedStudentData>>('/api/students/search', {
      params: { keyword },
    });
    return response.data;
  },

  getStudentById: async (id: string): Promise<ApiResponse<Student>> => {
    const response = await api.get<ApiResponse<Student>>(`/api/students/${id}`);
    return response.data;
  },

  createStudent: async (studentData: StudentFormData): Promise<ApiResponse<Student>> => {
    const response = await api.post<ApiResponse<Student>>('/api/students', studentData);
    return response.data;
  },

  updateStudent: async (id: string, studentData: StudentFormData): Promise<ApiResponse<Student>> => {
    const response = await api.put<ApiResponse<Student>>(`/api/students/${id}`, studentData);
    return response.data;
  },

  deleteStudent: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.delete<ApiResponse<void>>(`/api/students/${id}`);
    return response.data;
  },
};
