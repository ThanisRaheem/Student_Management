'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { PlusCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StudentTable } from '@/components/students/StudentTable';
import { StudentSearch } from '@/components/students/StudentSearch';
import { DeleteStudentModal } from '@/components/students/DeleteStudentModal';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';
import { Loader } from '@/components/ui/Loader';
import { Button } from '@/components/ui/Button';
import { useDebounce } from '@/hooks/useDebounce';
import { studentService } from '@/services/studentService';
import { Student } from '@/types/student';
import { PaginatedStudentData } from '@/types/api';

export default function StudentListPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Search and Pagination State
  const [searchTerm, setSearchTerm] = useState<string>('');
  const debouncedSearchTerm = useDebounce(searchTerm, 400);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(1);
  const pageSize = 10;

  // Delete Modal State
  const [selectedStudentForDelete, setSelectedStudentForDelete] = useState<Student | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (debouncedSearchTerm.trim() !== '') {
        setIsSearching(true);
        const res = await studentService.searchStudents(debouncedSearchTerm);
        const paginated = res.data as PaginatedStudentData;
        setStudents(paginated.content || []);
        setTotalPages(paginated.totalPages || 1);
      } else {
        const res = await studentService.getStudents(currentPage, pageSize);
        const paginated = res.data as PaginatedStudentData;
        setStudents(paginated.content || []);
        setTotalPages(paginated.totalPages || 1);
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to load students list';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
      setIsSearching(false);
    }
  }, [currentPage, debouncedSearchTerm]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleDeleteConfirm = async () => {
    if (!selectedStudentForDelete) return;
    setIsDeleting(true);
    try {
      const targetId = selectedStudentForDelete.id || selectedStudentForDelete.studentId;
      await studentService.deleteStudent(targetId);
      toast.success('Student deleted successfully');
      setSelectedStudentForDelete(null);
      fetchStudents();
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to delete student';
      toast.error(msg);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">Student Directory</h2>
            <p className="text-sm text-gray-500">Manage and search all registered student records</p>
          </div>
          <Link href="/students/add">
            <Button variant="primary">
              <PlusCircle className="w-4 h-4 mr-2" /> Add Student
            </Button>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex items-center justify-between gap-4">
          <StudentSearch
            value={searchTerm}
            onChange={(val) => {
              setSearchTerm(val);
              setCurrentPage(0);
            }}
            isSearching={isSearching}
          />
        </div>

        {/* Content States */}
        {loading ? (
          <Loader message="Loading students directory..." />
        ) : error ? (
          <div className="p-6 bg-red-50 border border-red-100 rounded-2xl text-red-800 flex items-center justify-between">
            <p className="text-sm font-medium">{error}</p>
            <Button size="sm" variant="danger" onClick={fetchStudents}>
              <RefreshCw className="w-4 h-4 mr-1.5" /> Retry
            </Button>
          </div>
        ) : students.length === 0 ? (
          <EmptyState
            title={debouncedSearchTerm ? 'No matching students found' : 'No students added yet'}
            description={
              debouncedSearchTerm
                ? `No student record matches "${debouncedSearchTerm}". Try another search term.`
                : 'Get started by creating your first student record in the system.'
            }
            actionLabel={debouncedSearchTerm ? undefined : 'Add Student'}
            onAction={() => (window.location.href = '/students/add')}
          />
        ) : (
          <div className="space-y-4">
            <StudentTable
              students={students}
              onDeleteClick={(student) => setSelectedStudentForDelete(student)}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        )}

        {/* Delete Confirmation Modal */}
        <DeleteStudentModal
          isOpen={!!selectedStudentForDelete}
          onClose={() => setSelectedStudentForDelete(null)}
          onConfirm={handleDeleteConfirm}
          studentName={selectedStudentForDelete?.fullName}
          isDeleting={isDeleting}
        />
      </div>
    </DashboardLayout>
  );
}
