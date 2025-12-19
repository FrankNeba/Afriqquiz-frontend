'use client';

import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { useAuth } from '@/hooks/useAuth';

interface DashboardLayoutProps {
    children: ReactNode;
    title?: string;
    isAdmin?: boolean;
    user?: any;
}

export function DashboardLayout({ children, title, isAdmin = false, user: initialUser }: DashboardLayoutProps) {
    const { user: authUser, loading } = useAuth();
    const user = initialUser || authUser;

    if (loading && !initialUser) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return null; // useAuth will redirect to login
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar isAdmin={isAdmin} />
            {/* No margin on mobile, margin on desktop */}
            <div className="lg:ml-64 transition-all duration-300">
                <Navbar user={user} title={title} />
                <main className="p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
