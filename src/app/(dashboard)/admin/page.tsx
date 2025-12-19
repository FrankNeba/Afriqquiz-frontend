'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { QuizUploadForm } from '@/features/admin/components/QuizUploadForm';
import { AllQuizzes } from '@/features/admin/components/AllQuizzes';
import { LiveLeaderboard } from '@/features/admin/components/LiveLeaderboard';
import { AdminManagement } from '@/features/admin/components/AdminManagement';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { Loader2 } from 'lucide-react';

export default function AdminPage() {
  const { user, loading } = useAdminAuth();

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
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Manage quizzes, view results, and monitor student performance.
          </p>
        </div>

        <Tabs defaultValue="all-quizzes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-muted/50 rounded-xl">
            <TabsTrigger
              value="all-quizzes"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all"
            >
              All Quizzes
            </TabsTrigger>
            <TabsTrigger
              value="upload"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all"
            >
              Upload Quiz
            </TabsTrigger>
            <TabsTrigger
              value="leaderboard"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all"
            >
              Live Board
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all"
            >
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all-quizzes" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <div className="flex flex-col gap-2 mb-4">
              <h2 className="text-2xl font-bold">Quiz Management</h2>
              <p className="text-muted-foreground">
                View and manage all quizzes (past, present, and upcoming).
              </p>
            </div>
            <AllQuizzes />
          </TabsContent>

          <TabsContent value="upload" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <QuizUploadForm />
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <div className="flex flex-col gap-2 mb-4">
              <h2 className="text-2xl font-bold">Live Leaderboard</h2>
              <p className="text-muted-foreground">
                Real-time rankings updated every 10 seconds.
              </p>
            </div>
            <LiveLeaderboard />
          </TabsContent>

          <TabsContent value="settings" className="space-y-4 focus-visible:outline-none focus-visible:ring-0">
            <div className="flex flex-col gap-2 mb-4">
              <h2 className="text-2xl font-bold">Admin Settings</h2>
              <p className="text-muted-foreground">
                Manage admin users and system configuration.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <AdminManagement />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
