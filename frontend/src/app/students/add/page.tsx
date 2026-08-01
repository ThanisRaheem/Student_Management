'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StudentForm } from '@/components/students/StudentForm';
import { studentService } from '@/services/studentService';
import { StudentFormData } from '@/types/student';

export default function AddStudentPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (data: StudentFormData) => {
    setIsLoading(true);
    try {
      await studentService.createStudent(data);
      toast.success('Student added successfully!');
      router.push('/students');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to create student. Please check input fields.';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">Add New Student</h2>
          <p className="text-sm text-gray-500">Fill in the details below to register a new student</p>
        </div>

        <StudentForm
          onSubmit={handleSubmit}
          isLoading={isLoading}
          onCancel={() => router.push('/students')}
        />
      </div>
    </DashboardLayout>
  );
}
