'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Medal, Award, Eye } from 'lucide-react';

interface LeaderboardEntry {
    rank: number;
    student_name: string;
    student_school: string;
    score: number;
}

export default function QuizLeaderboardPage() {
    const { id } = useParams();
    const router = useRouter();
    const { user, loading } = useAuth();
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [quizTitle, setQuizTitle] = useState('');
    const [fetchLoading, setFetchLoading] = useState(true);
    const [userRank, setUserRank] = useState<number | null>(null);
    const [canReviewAnswers, setCanReviewAnswers] = useState(false);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const response = await api.get(`/results/quiz/${id}/leaderboard/`);
                setLeaderboard(response.data);

                // Find user's rank and check if they participated
                if (user) {
                    const userEntry = response.data.find(
                        (entry: LeaderboardEntry) => entry.student_name === user.username
                    );
                    if (userEntry) {
                        setUserRank(userEntry.rank);
                        setCanReviewAnswers(true); // User participated, can review answers
                    } else {
                        setUserRank(null);
                        setCanReviewAnswers(false); // User did not participate
                    }
                }
            } catch (error) {
                console.error('Failed to fetch leaderboard', error);
            } finally {
                setFetchLoading(false);
            }
        };

        if (user) {
            fetchLeaderboard();
        }
    }, [user, id]);

    const handleReviewAnswers = () => {
        router.push(`/quiz/${id}/review`);
    };

    const getRankIcon = (rank: number) => {
        switch (rank) {
            case 1:
                return <Trophy className="h-6 w-6 text-yellow-500" />;
            case 2:
                return <Medal className="h-6 w-6 text-gray-400" />;
            case 3:
                return <Award className="h-6 w-6 text-amber-600" />;
            default:
                return null;
        }
    };

    if (loading || fetchLoading) {
        return (
            <DashboardLayout title="Quiz Leaderboard">
                <div className="flex items-center justify-center py-12">
                    <div className="animate-pulse">Loading leaderboard...</div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout title="Quiz Leaderboard">
            <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6 px-2 sm:px-4">
                <div className="text-center">
                    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
                        <Trophy className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-500" />
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Quiz Leaderboard</h1>
                    </div>
                    {userRank && (
                        <p className="text-base sm:text-lg text-muted-foreground">
                            Your Rank: <span className="font-bold text-primary">#{userRank}</span>
                        </p>
                    )}
                </div>

                {canReviewAnswers && (
                    <div className="flex justify-center">
                        <Button onClick={handleReviewAnswers} variant="outline" className="gap-2 text-sm sm:text-base" size="sm">
                            <Eye className="h-4 w-4" />
                            Review My Answers
                        </Button>
                    </div>
                )}

                <Card className="shadow-xl border-0 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[500px]">
                            <thead className="bg-primary text-primary-foreground">
                                <tr>
                                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider">Rank</th>
                                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider">Student</th>
                                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider hidden sm:table-cell">School</th>
                                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider">Score</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {leaderboard.map((entry) => (
                                    <tr
                                        key={entry.rank}
                                        className={`hover:bg-gray-50 transition-colors ${entry.rank <= 3 ? 'bg-yellow-50/50' : ''
                                            } ${entry.student_name === user?.username ? 'bg-blue-50' : ''}`}
                                    >
                                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-1 sm:gap-2">
                                                {getRankIcon(entry.rank)}
                                                <span className={`font-bold text-sm sm:text-base ${entry.rank <= 3 ? 'sm:text-lg' : 'text-gray-500'}`}>
                                                    #{entry.rank}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                                            <div className="flex flex-col">
                                                <span className="text-xs sm:text-sm font-medium text-gray-900">
                                                    {entry.student_name}
                                                    {entry.student_name === user?.username && (
                                                        <span className="ml-1 text-xs text-primary">(You)</span>
                                                    )}
                                                </span>
                                                <span className="text-xs text-gray-600 sm:hidden">{entry.student_school}</span>
                                            </div>
                                        </td>
                                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-600 hidden sm:table-cell">
                                            {entry.student_school}
                                        </td>
                                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                                {entry.score} pts
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {leaderboard.length === 0 && (
                        <div className="p-8 sm:p-12 text-center text-gray-500 flex flex-col items-center gap-4">
                            <Trophy className="h-10 w-10 sm:h-12 sm:w-12 text-gray-300" />
                            <p className="text-sm sm:text-base">No submissions yet for this quiz.</p>
                        </div>
                    )}
                </Card>

                <div className="flex justify-center">
                    <Button onClick={() => router.push('/past-quizzes')} variant="outline" size="sm" className="text-sm sm:text-base">
                        Back to Past Quizzes
                    </Button>
                </div>
            </div>
        </DashboardLayout>
    );
}
