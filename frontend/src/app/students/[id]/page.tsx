'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StudentDetails } from '@/components/students/StudentDetails';
import { DeleteStudentModal } from '@/components/students/DeleteStudentModal';
import { Loader } from '@/components/ui/Loader';
import { Button } from '@/components/ui/Button';
import { studentService } from '@/services/studentService';
import { Student } from '@/types/student';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function StudentDetailsPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const studentId = resolvedParams.id;
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const router = useRouter();

  const fetchStudent = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await studentService.getStudentById(studentId);
      setStudent(res.data);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Student record not found';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, [studentId]);

  const handleDeleteConfirm = async () => {
    setIsDeleting(true);
    try {
      await studentService.deleteStudent(studentId);
      toast.success('Student record deleted successfully');
      router.push('/students');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to delete student';
      toast.error(msg);
      setIsDeleting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {loading ? (
          <Loader message="Loading student details..." />
        ) : error ? (
          <div className="p-8 bg-white rounded-2xl border border-gray-100 shadow-xs text-center">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-1">{error}</h3>
            <p className="text-sm text-gray-500 mb-6">
              The requested student ID standard could not be retrieved from the server.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={() => router.push('/students')}>
                Back to Students List
              </Button>
              <Button variant="danger" onClick={fetchStudent}>
                <RefreshCw className="w-4 h-4 mr-1.5" /> Retry
              </Button>
            </div>
          </div>
        ) : student ? (
          <>
            <StudentDetails
              student={student}
              onDeleteClick={() => setIsDeleteModalOpen(true)}
            />

            <DeleteStudentModal
              isOpen={isDeleteModalOpen}
              onClose={() => setIsDeleteModalOpen(false)}
              onConfirm={handleDeleteConfirm}
              studentName={student.fullName}
              isDeleting={isDeleting}
            />
          </>
        ) : null}
      </div>
    </DashboardLayout>
  );
}
