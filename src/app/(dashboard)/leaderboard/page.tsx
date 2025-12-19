'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LeaderboardPage() {
  const router = useRouter();

  return (
    <DashboardLayout title="Leaderboard">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center space-y-6">
            <Trophy className="h-20 w-20 text-primary mx-auto" />
            <div>
              <h2 className="text-2xl font-bold mb-2">Leaderboards Are Now Per-Quiz!</h2>
              <p className="text-muted-foreground">
                View leaderboards for individual quizzes in the Past Quizzes section.
              </p>
            </div>
            <Button onClick={() => router.push('/past-quizzes')} className="gap-2">
              Go to Past Quizzes
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
