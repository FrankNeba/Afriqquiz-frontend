'use client';

import { useState } from 'react';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserPlus, Shield, Mail, Lock, User, Loader2 } from 'lucide-react';

export function AdminManagement() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleCreateAdmin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            await api.post('/auth/admin/create/', {
                username,
                email,
                password,
            });

            setMessage('success:Admin user created successfully!');
            setUsername('');
            setEmail('');
            setPassword('');
        } catch (error: any) {
            console.error('Failed to create admin:', error);
            if (error.response?.data) {
                const errorData = error.response.data;
                if (typeof errorData === 'object') {
                    const messages = Object.entries(errorData)
                        .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
                        .join('\n');
                    setMessage(`error:${messages}`);
                } else {
                    setMessage(`error:${errorData.detail || 'Failed to create admin user.'}`);
                }
            } else {
                setMessage('error:Network error. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="shadow-md border-0 bg-white">
            <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-xl font-bold text-gray-800">Create New Admin</CardTitle>
                        <CardDescription>Grant administrative access to a new user</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {message && (
                    <div className={`p-4 rounded-lg mb-6 border-l-4 ${message.startsWith('success')
                        ? 'bg-green-50 border-green-500 text-green-700'
                        : 'bg-red-50 border-red-500 text-red-700'
                        }`}>
                        <p className="text-sm font-medium whitespace-pre-line">
                            {message.split(':')[1]}
                        </p>
                    </div>
                )}

                <form onSubmit={handleCreateAdmin} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <User className="h-4 w-4" /> Username
                        </label>
                        <Input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="admin_username"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Mail className="h-4 w-4" /> Email Address
                        </label>
                        <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@example.com"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Lock className="h-4 w-4" /> Password
                        </label>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Strong password"
                            required
                            minLength={8}
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full mt-4"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating Admin...
                            </>
                        ) : (
                            <>
                                <UserPlus className="mr-2 h-4 w-4" />
                                Create Admin User
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
