'use client';

import React from 'react';
import Link from 'next/link';
import { Eye, Edit, Trash2 } from 'lucide-react';
import { Student } from '@/types/student';

interface StudentTableProps {
  students: Student[];
  onDeleteClick: (student: Student) => void;
}

export const StudentTable: React.FC<StudentTableProps> = ({ students, onDeleteClick }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50/50 text-xs font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4">Student ID</th>
              <th className="px-6 py-4">Full Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Course</th>
              <th className="px-6 py-4">Age</th>
              <th className="px-6 py-4">Gender</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {students.map((student) => (
              <tr key={student.id || student.studentId} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-gray-900">{student.studentId}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{student.fullName}</td>
                <td className="px-6 py-4 text-gray-600">{student.email}</td>
                <td className="px-6 py-4 text-gray-600">{student.phoneNumber}</td>
                <td className="px-6 py-4 font-medium text-gray-700">{student.course}</td>
                <td className="px-6 py-4 text-gray-600">{student.age}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      student.gender === 'Male'
                        ? 'bg-blue-50 text-blue-700 border border-blue-100'
                        : student.gender === 'Female'
                        ? 'bg-pink-50 text-pink-700 border border-pink-100'
                        : 'bg-gray-50 text-gray-700 border border-gray-100'
                    }`}
                  >
                    {student.gender}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/students/${student.id || student.studentId}`}
                      className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="View Student Details"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/students/edit/${student.id || student.studentId}`}
                      className="p-1.5 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                      title="Edit Student"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => onDeleteClick(student)}
                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Student"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
