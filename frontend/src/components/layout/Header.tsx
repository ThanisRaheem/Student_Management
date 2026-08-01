'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Menu, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface HeaderProps {
  onOpenMobileSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileSidebar }) => {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const getPageTitle = () => {
    if (pathname === '/dashboard') return 'Dashboard';
    if (pathname === '/students') return 'Students List';
    if (pathname === '/students/add') return 'Add New Student';
    if (pathname.includes('/students/edit')) return 'Edit Student';
    if (pathname.startsWith('/students/')) return 'Student Details';
    return 'Student Management System';
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-8 bg-white border-b border-gray-200 shadow-xs">
      {/* Left Title & Mobile Menu Button */}
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMobileSidebar}
          className="p-2 text-gray-600 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none"
          aria-label="Open sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{getPageTitle()}</h1>
      </div>

      {/* Right User & Logout */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-200">
          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold text-sm">
            <UserIcon className="w-4 h-4" />
          </div>
          <div className="hidden sm:block text-left pr-1">
            <p className="text-xs font-semibold text-gray-800 leading-tight">
              {user?.email || 'Admin'}
            </p>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">{user?.role || 'ADMIN'}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Logout"
          aria-label="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
