'use client';

import { QuizInterface } from '@/features/quiz/components/QuizInterface';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function QuizPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [canAccess, setCanAccess] = useState<boolean | null>(null);
  const [accessMessage, setAccessMessage] = useState('');

  useEffect(() => {
    const checkAccess = async () => {
      if (!user) return;

      try {
        await api.get(`/quiz/${id}/can-access/`);
        setCanAccess(true);
      } catch (error: any) {
        setCanAccess(false);
        setAccessMessage(error.response?.data?.message || 'You cannot access this quiz.');
      }
    };

    if (user) {
      checkAccess();
    }
  }, [user, id]);

  if (loading || canAccess === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null; // useAuth will redirect to login
  }

  if (!canAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <AlertCircle className="h-16 w-16 text-yellow-500 mx-auto" />
              <h2 className="text-2xl font-bold">Quiz Already Completed</h2>
              <p className="text-muted-foreground">{accessMessage}</p>
              <Button onClick={() => router.push('/dashboard')} className="w-full">
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <QuizInterface quizId={id as string} />;
}
