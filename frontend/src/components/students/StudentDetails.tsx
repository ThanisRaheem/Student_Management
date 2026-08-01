import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Edit, Trash2, Calendar, Mail, Phone, BookOpen, MapPin, UserIcon, ShieldAlert } from 'lucide-react';
import { Student } from '@/types/student';
import { Button } from '@/components/ui/Button';

interface StudentDetailsProps {
  student: Student;
  onDeleteClick: () => void;
}

export const StudentDetails: React.FC<StudentDetailsProps> = ({ student, onDeleteClick }) => {
  return (
    <div className="space-y-6">
      {/* Top Header Actions */}
      <div className="flex items-center justify-between">
        <Link href="/students">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Students
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <Link href={`/students/edit/${student.id || student.studentId}`}>
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" /> Edit Student
            </Button>
          </Link>
          <Button variant="danger" size="sm" onClick={onDeleteClick}>
            <Trash2 className="w-4 h-4 mr-2" /> Delete
          </Button>
        </div>
      </div>

      {/* Main Student Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-gray-100 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-2xl">
              {student.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{student.fullName}</h2>
              <p className="text-sm font-medium text-blue-600">ID: {student.studentId}</p>
            </div>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              student.gender === 'Male'
                ? 'bg-blue-50 text-blue-700 border border-blue-100'
                : student.gender === 'Female'
                ? 'bg-pink-50 text-pink-700 border border-pink-100'
                : 'bg-gray-50 text-gray-700 border border-gray-100'
            }`}
          >
            {student.gender} • {student.age} Years Old
          </span>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-gray-50 text-gray-500 rounded-xl">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Email Address</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">{student.email}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-gray-50 text-gray-500 rounded-xl">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Phone Number</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">{student.phoneNumber}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-gray-50 text-gray-500 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Course Enrolled</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">{student.course}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-gray-50 text-gray-500 rounded-xl">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Registration Date</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">
                {student.registrationDate || student.createdAt || 'N/A'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 md:col-span-2">
            <div className="p-2.5 bg-gray-50 text-gray-500 rounded-xl">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Residential Address</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">{student.address}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
