'use client';

import { useRouter } from 'next/navigation';
import { LogOut, User, Shield, BookOpen, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NavbarProps {
    user: {
        username: string;
        is_admin: boolean;
        profile_image?: string;
    };
    title?: string;
}

export function Navbar({ user, title }: NavbarProps) {
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        router.push('/login');
    };

    const goToAdminDashboard = () => {
        router.push('/admin');
    };

    const goToStudentDashboard = () => {
        router.push('/dashboard');
    };

    const goToProfile = () => {
        router.push('/profile');
    };

    const goToResources = () => {
        router.push('/resources');
    };

    return (
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 pl-16 lg:pl-6 sticky top-0 z-30 shadow-sm">
            <div>
                {title && <h2 className="text-lg sm:text-xl font-semibold text-gray-800">{title}</h2>}
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                {user.is_admin && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={goToAdminDashboard}
                        className="gap-2 hidden sm:flex"
                    >
                        <Shield className="h-4 w-4" />
                        <span className="hidden md:inline">Admin Panel</span>
                    </Button>
                )}

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="gap-2 h-10 px-2">
                            {user.profile_image ? (
                                <img
                                    src={user.profile_image}
                                    alt={user.username}
                                    className="h-8 w-8 rounded-full object-cover border border-gray-200"
                                />
                            ) : (
                                <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                                    {user.username.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <span className="hidden sm:inline font-medium text-gray-700">{user.username}</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={goToProfile}>
                            <UserCircle className="mr-2 h-4 w-4" />
                            <span>My Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={goToResources}>
                            <BookOpen className="mr-2 h-4 w-4" />
                            <span>Study Resources</span>
                        </DropdownMenuItem>
                        {user.is_admin && (
                            <DropdownMenuItem onClick={goToStudentDashboard}>
                                <User className="mr-2 h-4 w-4" />
                                <span>Student Dashboard</span>
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-red-600 lg:hidden">
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Logout</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    );
}
