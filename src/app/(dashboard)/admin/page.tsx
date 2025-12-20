'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { QuizUploadForm } from '@/features/admin/components/QuizUploadForm';
import { AllQuizzes } from '@/features/admin/components/AllQuizzes';
import { LiveLeaderboard } from '@/features/admin/components/LiveLeaderboard';
import { AdminManagement } from '@/features/admin/components/AdminManagement';
import { StudentList } from '@/features/admin/components/StudentList';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { Loader2, Users, BookOpenCheck, Trophy, Settings, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

interface AdminStats {
  student_count: number;
  quiz_count: number;
}

export default function AdminPage() {
  const { user, loading } = useAdminAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    if (user) {
      api.get('/auth/admin/stats/').then(res => setStats(res.data)).catch(console.error);
    }
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <DashboardLayout title="Admin Dashboard" isAdmin user={user}>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Manage quizzes, view results, and monitor student performance.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border flex items-center gap-4 min-w-[150px]">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Students</p>
                <p className="text-xl font-bold">{stats?.student_count ?? '...'}</p>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border flex items-center gap-4 min-w-[150px]">
              <div className="p-2 bg-purple-50 rounded-lg">
                <BookOpenCheck className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Quizzes</p>
                <p className="text-xl font-bold">{stats?.quiz_count ?? '...'}</p>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="all-quizzes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto p-1 bg-muted/50 rounded-xl">
            <TabsTrigger
              value="all-quizzes"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all gap-2"
            >
              <BookOpenCheck className="h-4 w-4" /> All Quizzes
            </TabsTrigger>
            <TabsTrigger
              value="upload"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all gap-2"
            >
              <Plus className="h-4 w-4" /> Upload
            </TabsTrigger>
            <TabsTrigger
              value="students"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all gap-2"
            >
              <Users className="h-4 w-4" /> Students
            </TabsTrigger>
            <TabsTrigger
              value="leaderboard"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all gap-2"
            >
              <Trophy className="h-4 w-4" /> Live Board
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all gap-2"
            >
              <Settings className="h-4 w-4" /> Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all-quizzes" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <AllQuizzes />
          </TabsContent>

          <TabsContent value="upload" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <QuizUploadForm />
          </TabsContent>

          <TabsContent value="students" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <StudentList />
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <LiveLeaderboard />
          </TabsContent>

          <TabsContent value="settings" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <div className="grid gap-6 md:grid-cols-2">
              <AdminManagement />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
