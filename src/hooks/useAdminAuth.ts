'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

interface User {
    id: number;
    username: string;
    is_admin: boolean;
    is_student: boolean;
    profile_image?: string;
}

export function useAdminAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const token = localStorage.getItem('access_token');
                if (!token) {
                    router.push('/login');
                    return;
                }

                const response = await api.get('/auth/me/');
                const userData = response.data;

                if (!userData.is_admin) {
                    alert('Access denied. Admin privileges required.');
                    router.push('/dashboard');
                    return;
                }

                setUser(userData);
            } catch (error) {
                console.error('Auth check failed:', error);
                router.push('/login');
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [router]);

    return { user, loading };
}
