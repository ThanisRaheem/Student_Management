'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StudentForm } from '@/components/students/StudentForm';
import { Loader } from '@/components/ui/Loader';
import { Button } from '@/components/ui/Button';
import { studentService } from '@/services/studentService';
import { StudentFormData } from '@/types/student';
import { AlertCircle } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditStudentPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const studentId = resolvedParams.id;
  const [initialValues, setInitialValues] = useState<StudentFormData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await studentService.getStudentById(studentId);
        const data = res.data;
        setInitialValues({
          studentId: data.studentId,
          fullName: data.fullName,
          email: data.email,
          phoneNumber: data.phoneNumber,
          course: data.course,
          age: data.age,
          gender: data.gender,
          address: data.address,
        });
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Failed to fetch student details';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [studentId]);

  const handleSubmit = async (data: StudentFormData) => {
    setIsSubmitting(true);
    try {
      await studentService.updateStudent(studentId, data);
      toast.success('Student information updated successfully!');
      router.push('/students');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to update student information';
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">Edit Student Record</h2>
          <p className="text-sm text-gray-500">Update the information for this student</p>
        </div>

        {loading ? (
          <Loader message="Loading student data..." />
        ) : error ? (
          <div className="p-8 bg-white rounded-2xl border border-gray-100 shadow-xs text-center">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-1">{error}</h3>
            <p className="text-sm text-gray-500 mb-6">Could not load the requested student for editing.</p>
            <Button variant="outline" onClick={() => router.push('/students')}>
              Back to Students List
            </Button>
          </div>
        ) : initialValues ? (
          <StudentForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            isLoading={isSubmitting}
            onCancel={() => router.push('/students')}
            isEdit
          />
        ) : null}
      </div>
    </DashboardLayout>
  );
}
