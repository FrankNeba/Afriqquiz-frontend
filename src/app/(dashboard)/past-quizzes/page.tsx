'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, GraduationCap, CheckCircle, Trophy } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Quiz {
    id: number;
    title: string;
    description: string;
    subject_name: string;
    date_to_be_taken: string;
    duration_minutes: number;
    quiz_type: string;
    is_completed: boolean;
}

export default function PastQuizzesPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [fetchLoading, setFetchLoading] = useState(true);

    useEffect(() => {
        const fetchPastQuizzes = async () => {
            try {
                const response = await api.get('/quiz/past/');
                setQuizzes(response.data);
            } catch (error) {
                console.error('Failed to fetch past quizzes', error);
            } finally {
                setFetchLoading(false);
            }
        };

        if (user) {
            fetchPastQuizzes();
        }
    }, [user]);

    const handleViewLeaderboard = (quizId: number) => {
        router.push(`/quiz/${quizId}/leaderboard`);
    };

    if (loading || fetchLoading) {
        return (
            <DashboardLayout title="Past Quizzes">
                <div className="flex items-center justify-center py-12">
                    <div className="animate-pulse">Loading past quizzes...</div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout title="Past Quizzes">
            <div className="space-y-4 sm:space-y-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Past Quizzes</h1>
                    <p className="text-sm sm:text-base text-muted-foreground mt-2">
                        View leaderboards for all past quizzes
                    </p>
                </div>

                {quizzes.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center text-gray-500">
                            No past quizzes available yet.
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        {quizzes.map((quiz) => (
                            <Card key={quiz.id} className="hover:shadow-lg transition-shadow border-0 shadow-md flex flex-col">
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start gap-2">
                                        <div className="flex-1 min-w-0">
                                            <CardTitle className="text-lg sm:text-xl text-primary line-clamp-2">{quiz.title}</CardTitle>
                                            <p className="text-xs sm:text-sm text-muted-foreground mt-1">{quiz.subject_name}</p>
                                            {quiz.description && (
                                                <p className="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-2">{quiz.description}</p>
                                            )}
                                        </div>
                                        {quiz.is_completed && (
                                            <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 flex-shrink-0" />
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3 flex-1 flex flex-col">
                                    <div className="space-y-2 flex-1">
                                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                                            <span className="truncate">{quiz.date_to_be_taken}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                                            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                                            <span>{quiz.duration_minutes} mins</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                                            <GraduationCap className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                                            <span className="truncate">{quiz.quiz_type}</span>
                                        </div>
                                    </div>

                                    <div className="pt-2 mt-auto">
                                        <Button
                                            onClick={() => handleViewLeaderboard(quiz.id)}
                                            className="w-full gap-2 text-xs sm:text-sm"
                                            size="sm"
                                            variant={quiz.is_completed ? "default" : "outline"}
                                        >
                                            <Trophy className="h-3 w-3 sm:h-4 sm:w-4" />
                                            <span className="hidden xs:inline">
                                                {quiz.is_completed ? 'View My Results & Leaderboard' : 'View Leaderboard'}
                                            </span>
                                            <span className="xs:hidden">Leaderboard</span>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
