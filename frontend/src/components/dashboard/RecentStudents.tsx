import React from 'react';
import Link from 'next/link';
import { Eye, ArrowRight } from 'lucide-react';
import { Student } from '@/types/student';

interface RecentStudentsProps {
  students: Student[];
}

export const RecentStudents: React.FC<RecentStudentsProps> = ({ students }) => {
  if (!students || students.length === 0) {
    return (
      <div className="p-8 bg-white rounded-2xl border border-gray-100 shadow-xs text-center">
        <p className="text-sm text-gray-500">No recently added students found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Recently Added Students</h2>
          <p className="text-xs text-gray-500 mt-0.5">The latest 5 registered students in the system</p>
        </div>
        <Link
          href="/students"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50/50 text-xs font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100">
            <tr>
              <th className="px-6 py-3.5">Student ID</th>
              <th className="px-6 py-3.5">Name</th>
              <th className="px-6 py-3.5">Course</th>
              <th className="px-6 py-3.5">Gender</th>
              <th className="px-6 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {students.slice(0, 5).map((student) => (
              <tr key={student.id || student.studentId} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">{student.studentId}</td>
                <td className="px-6 py-4 font-medium text-gray-800">{student.fullName}</td>
                <td className="px-6 py-4 text-gray-600">{student.course}</td>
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
                  <Link
                    href={`/students/${student.id || student.studentId}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-blue-600 p-1.5 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4" /> View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
