'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    Home,
    Clock,
    Upload,
    Users,
    X,
    LogOut,
    Menu,
    BookOpen,
    UserCircle
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface SidebarProps {
    isAdmin?: boolean;
}

export function Sidebar({ isAdmin = false }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    const studentLinks = [
        { href: '/dashboard', label: 'Dashboard', icon: Home },
        { href: '/past-quizzes', label: 'Past Quizzes', icon: Clock },
        { href: '/resources', label: 'Study Resources', icon: BookOpen },
        { href: '/profile', label: 'My Profile', icon: UserCircle },
    ];

    const adminLinks = [
        { href: '/admin', label: 'Upload Quiz', icon: Upload },
        { href: '/admin/past-quizzes', label: 'Past Quizzes', icon: Clock },
        { href: '/admin/leaderboard', label: 'Live Leaderboard', icon: Users },
    ];

    const links = isAdmin ? adminLinks : studentLinks;

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        router.push('/login');
    };

    const closeSidebar = () => setIsOpen(false);

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-white rounded-lg shadow-lg hover:bg-primary/90 transition-colors"
            >
                <Menu className="h-6 w-6" />
            </button>

            {/* Backdrop for mobile */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
                    onClick={closeSidebar}
                />
            )}

            {/* Sidebar */}
            <div
                className={cn(
                    'fixed left-0 top-0 h-screen bg-gradient-to-b from-primary to-primary/90 text-white transition-transform duration-300 z-50 flex flex-col',
                    'w-64',
                    // Mobile: slide in from left
                    'lg:translate-x-0',
                    isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                )}
            >
                {/* Header */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 flex-shrink-0">
                    <h1 className="text-xl font-bold">
                        {isAdmin ? 'Admin Panel' : 'AfriQQuiz'}
                    </h1>
                    <button
                        onClick={closeSidebar}
                        className="lg:hidden p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href || pathname.startsWith(link.href + '/');

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeSidebar}
                                className={cn(
                                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                                    isActive
                                        ? 'bg-white text-primary font-medium shadow-lg'
                                        : 'hover:bg-white/10 text-white/90 hover:text-white'
                                )}
                            >
                                <Icon className="h-5 w-5 flex-shrink-0" />
                                <span>{link.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout Button */}
                <div className="p-4 border-t border-white/10 flex-shrink-0">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
                    >
                        <LogOut className="h-5 w-5 flex-shrink-0" />
                        <span>Logout</span>
                    </button>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/10 flex-shrink-0">
                    <p className="text-xs text-white/60 text-center">
                        © 2025 AfriQQuiz
                    </p>
                </div>
            </div>
        </>
    );
}
