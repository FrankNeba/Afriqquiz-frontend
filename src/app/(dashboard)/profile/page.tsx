'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import api from '@/lib/api';
import { User, Camera, Save, Loader2, CheckCircle2 } from 'lucide-react';

export default function ProfilePage() {
    const { user, loading: authLoading } = useAuth();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        school: '',
        series: '',
        stream: '',
        whatsapp_number: ''
    });
    const [profileImage, setProfileImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    useEffect(() => {
        if (user) {
            setFormData({
                username: user.username || '',
                email: user.email || '',
                school: user.school || '',
                series: user.series || '',
                stream: user.stream || '',
                whatsapp_number: user.whatsapp_number || ''
            });
            if (user.profile_image) {
                setImagePreview(user.profile_image);
            }
        }
    }, [user]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleStreamChange = (value: string) => {
        setFormData(prev => ({ ...prev, stream: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setProfileImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false);

        try {
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, value);
            });
            if (profileImage) {
                data.append('profile_image', profileImage);
            }

            await api.patch('/auth/profile/update/', data, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            console.error('Failed to update profile', error);
        } finally {
            setLoading(false);
        }
    };

    if (authLoading) return null;

    return (
        <DashboardLayout title="My Profile">
            <div className="max-w-4xl mx-auto py-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <Card className="border-0 shadow-xl overflow-hidden">
                        <div className="h-32 bg-gradient-to-r from-primary to-blue-600" />
                        <CardContent className="relative pt-0 px-6 lg:px-10">
                            <div className="flex flex-col md:flex-row items-end gap-6 -mt-16 mb-8">
                                <div className="relative group">
                                    <div className="h-32 w-32 rounded-2xl bg-white p-1 shadow-lg overflow-hidden">
                                        {imagePreview ? (
                                            <img
                                                src={imagePreview}
                                                alt="Profile"
                                                className="h-full w-full object-cover rounded-xl"
                                            />
                                        ) : (
                                            <div className="h-full w-full bg-gray-100 rounded-xl flex items-center justify-center">
                                                <User className="h-12 w-12 text-gray-400" />
                                            </div>
                                        )}
                                    </div>
                                    <label className="absolute bottom-2 right-2 p-2 bg-primary text-white rounded-lg cursor-pointer shadow-lg hover:bg-primary/90 transition-colors">
                                        <Camera className="h-4 w-4" />
                                        <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                                    </label>
                                </div>
                                <div className="flex-1 pb-2">
                                    <h2 className="text-2xl font-bold text-gray-900">{formData.username}</h2>
                                    <p className="text-gray-500">{formData.email}</p>
                                </div>
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="rounded-xl px-8 h-12 gap-2 shadow-lg shadow-primary/20"
                                >
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                    {loading ? 'Saving...' : 'Save Changes'}
                                </Button>
                            </div>

                            {success && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-100 text-green-700 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                                    <CheckCircle2 className="h-5 w-5" />
                                    Profile updated successfully!
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="username">Username</Label>
                                        <Input
                                            id="username"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleInputChange}
                                            className="rounded-xl h-12 bg-gray-50 border-gray-100 focus:bg-white transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="rounded-xl h-12 bg-gray-50 border-gray-100 focus:bg-white transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="whatsapp_number">WhatsApp Number</Label>
                                        <Input
                                            id="whatsapp_number"
                                            name="whatsapp_number"
                                            value={formData.whatsapp_number}
                                            onChange={handleInputChange}
                                            placeholder="+237..."
                                            className="rounded-xl h-12 bg-gray-50 border-gray-100 focus:bg-white transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="school">School Name</Label>
                                        <Input
                                            id="school"
                                            name="school"
                                            value={formData.school}
                                            onChange={handleInputChange}
                                            className="rounded-xl h-12 bg-gray-50 border-gray-100 focus:bg-white transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="stream">Academic Stream</Label>
                                        <Select value={formData.stream} onValueChange={handleStreamChange}>
                                            <SelectTrigger className="rounded-xl h-12 bg-gray-50 border-gray-100 focus:bg-white transition-colors">
                                                <SelectValue placeholder="Select Stream" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="SCIENCE">Science</SelectItem>
                                                <SelectItem value="ARTS">Arts</SelectItem>
                                                <SelectItem value="COMMERCIAL">Commercial</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="series">Series / Class</Label>
                                        <Input
                                            id="series"
                                            name="series"
                                            value={formData.series}
                                            onChange={handleInputChange}
                                            placeholder="e.g. Upper Sixth, Form 5"
                                            className="rounded-xl h-12 bg-gray-50 border-gray-100 focus:bg-white transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </DashboardLayout>
    );
}
