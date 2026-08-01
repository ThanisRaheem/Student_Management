'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Users, UserCheck, UserPlus, PlusCircle, ArrowUpRight, AlertCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { RecentStudents } from '@/components/dashboard/RecentStudents';
import { dashboardService } from '@/services/dashboardService';
import { DashboardSummary } from '@/types/api';
import { Button } from '@/components/ui/Button';

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getSummary();
      setSummary(data);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to load dashboard summary';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Overview Dashboard</h2>
            <p className="text-blue-100 text-sm mt-1 max-w-xl">
              Welcome back! Here is a summary of student registrations and system statistics.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/students/add">
              <Button variant="secondary" className="bg-white text-blue-700 hover:bg-blue-50 border-0 shadow-md">
                <PlusCircle className="w-4 h-4 mr-2" /> Add Student
              </Button>
            </Link>
            <Link href="/students">
              <Button variant="outline" className="text-white border-white/30 hover:bg-white/10">
                View All <ArrowUpRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-white rounded-2xl border border-gray-100 shadow-xs animate-pulse p-6">
                <div className="h-4 bg-gray-200 rounded-md w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded-md w-1/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error Retry Card */}
        {error && !loading && (
          <div className="p-6 bg-red-50 border border-red-100 rounded-2xl text-red-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <p className="text-sm font-medium">{error}</p>
            </div>
            <Button size="sm" variant="danger" onClick={fetchDashboardData}>
              <RefreshCw className="w-4 h-4 mr-1.5" /> Retry
            </Button>
          </div>
        )}

        {/* Stat Cards Grid */}
        {!loading && summary && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <StatCard
                title="Total Students"
                value={summary.totalStudents || 0}
                icon={Users}
                color="blue"
              />
              <StatCard
                title="Male Students"
                value={summary.maleStudents || 0}
                icon={UserCheck}
                color="emerald"
              />
              <StatCard
                title="Female Students"
                value={summary.femaleStudents || 0}
                icon={UserPlus}
                color="purple"
              />
            </div>

            {/* Recent Registrations Table */}
            <RecentStudents students={summary.recentlyAddedStudents || []} />
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
