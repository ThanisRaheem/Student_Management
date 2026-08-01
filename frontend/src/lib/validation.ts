import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const studentSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required'),
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  course: z.string().min(1, 'Course is required'),
  age: z
    .number({ invalid_type_error: 'Age must be a number' })
    .min(15, 'Age must be at least 15')
    .max(100, 'Age must be at most 100'),
  gender: z.enum(['Male', 'Female', 'Other'], {
    errorMap: () => ({ message: 'Please select a gender' }),
  }),
  address: z.string().min(1, 'Address is required'),
});

export type StudentSchemaType = z.infer<typeof studentSchema>;
