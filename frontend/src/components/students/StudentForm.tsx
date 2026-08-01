'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { studentSchema, StudentSchemaType } from '@/lib/validation';
import { StudentFormData } from '@/types/student';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

interface StudentFormProps {
  initialValues?: Partial<StudentFormData>;
  onSubmit: (data: StudentFormData) => Promise<void>;
  isLoading?: boolean;
  onCancel: () => void;
  isEdit?: boolean;
}

export const StudentForm: React.FC<StudentFormProps> = ({
  initialValues,
  onSubmit,
  isLoading = false,
  onCancel,
  isEdit = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentSchemaType>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      studentId: initialValues?.studentId || '',
      fullName: initialValues?.fullName || '',
      email: initialValues?.email || '',
      phoneNumber: initialValues?.phoneNumber || '',
      course: initialValues?.course || '',
      age: initialValues?.age || 20,
      gender: (initialValues?.gender as 'Male' | 'Female' | 'Other') || 'Male',
      address: initialValues?.address || '',
    },
  });

  const handleFormSubmit = async (data: StudentSchemaType) => {
    await onSubmit(data as StudentFormData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          label="Student ID"
          placeholder="e.g. STU001"
          required
          disabled={isEdit || isLoading}
          error={errors.studentId?.message}
          {...register('studentId')}
        />

        <Input
          label="Full Name"
          placeholder="e.g. Mohamed Ameen"
          required
          disabled={isLoading}
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="ameen@example.com"
          required
          disabled={isLoading}
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Phone Number"
          placeholder="0771234567"
          required
          disabled={isLoading}
          error={errors.phoneNumber?.message}
          {...register('phoneNumber')}
        />

        <Input
          label="Course"
          placeholder="Information Technology"
          required
          disabled={isLoading}
          error={errors.course?.message}
          {...register('course')}
        />

        <Input
          label="Age"
          type="number"
          placeholder="22"
          required
          disabled={isLoading}
          error={errors.age?.message}
          {...register('age', { valueAsNumber: true })}
        />

        <Select
          label="Gender"
          required
          disabled={isLoading}
          error={errors.gender?.message}
          options={[
            { label: 'Male', value: 'Male' },
            { label: 'Female', value: 'Female' },
            { label: 'Other', value: 'Other' },
          ]}
          {...register('gender')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Address <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={3}
          placeholder="Colombo, Sri Lanka"
          disabled={isLoading}
          className={`w-full px-3.5 py-2 border text-gray-900 bg-white rounded-lg shadow-sm text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.address ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
          }`}
          {...register('address')}
        />
        {errors.address && (
          <p className="mt-1 text-xs text-red-600 font-medium">{errors.address.message}</p>
        )}
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" isLoading={isLoading}>
          {isEdit ? 'Update Student' : 'Save Student'}
        </Button>
      </div>
    </form>
  );
};
