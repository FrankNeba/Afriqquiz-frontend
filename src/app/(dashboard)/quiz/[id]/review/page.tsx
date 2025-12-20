'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { MathRenderer } from '@/components/ui/MathRenderer';

interface Choice {
    id: number;
    text: string;
    is_correct: boolean;
}

interface Answer {
    question_id: number;
    question_text: string;
    question_image: string;
    marks: number;
    selected_choice_id: number | null;
    selected_choice_text: string;
    is_correct: boolean;
    choices: Choice[];
}

interface ReviewData {
    quiz_title: string;
    score: number;
    submitted_at: string;
    answers: Answer[];
}

export default function QuizReviewPage() {
    const { id } = useParams();
    const router = useRouter();
    const { user, loading } = useAuth();
    const [reviewData, setReviewData] = useState<ReviewData | null>(null);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchReview = async () => {
            try {
                const response = await api.get(`/results/quiz/${id}/my-answers/`);
                setReviewData(response.data);
            } catch (error: any) {
                setError(error.response?.data?.error || 'Failed to load answer review');
            } finally {
                setFetchLoading(false);
            }
        };

        if (user) {
            fetchReview();
        }
    }, [user, id]);

    if (loading || fetchLoading) {
        return (
            <DashboardLayout title="Answer Review">
                <div className="flex items-center justify-center py-12">
                    <div className="animate-pulse">Loading answer review...</div>
                </div>
            </DashboardLayout>
        );
    }

    if (error) {
        return (
            <DashboardLayout title="Answer Review">
                <Card className="max-w-2xl mx-auto">
                    <CardContent className="py-12 text-center">
                        <AlertCircle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-2">Cannot Access Review</h2>
                        <p className="text-muted-foreground mb-4">{error}</p>
                        <Button onClick={() => router.push('/past-quizzes')}>
                            Back to Past Quizzes
                        </Button>
                    </CardContent>
                </Card>
            </DashboardLayout>
        );
    }

    if (!reviewData) {
        return null;
    }

    const correctCount = reviewData.answers.filter(a => a.is_correct).length;
    const incorrectCount = reviewData.answers.length - correctCount;

    return (
        <DashboardLayout title="Answer Review">
            <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 px-2 sm:px-4">
                <div className="text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold">{reviewData.quiz_title}</h1>
                    <p className="text-sm sm:text-base text-muted-foreground mt-2">Answer Review</p>
                </div>

                <Card>
                    <CardContent className="py-4 sm:py-6">
                        <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                            <div>
                                <p className="text-2xl sm:text-3xl font-bold text-primary">{reviewData.score}</p>
                                <p className="text-xs sm:text-sm text-muted-foreground">Your Score</p>
                            </div>
                            <div>
                                <p className="text-2xl sm:text-3xl font-bold text-green-600">{correctCount}</p>
                                <p className="text-xs sm:text-sm text-muted-foreground">Correct</p>
                            </div>
                            <div>
                                <p className="text-2xl sm:text-3xl font-bold text-red-600">{incorrectCount}</p>
                                <p className="text-xs sm:text-sm text-muted-foreground">Incorrect</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-3 sm:space-y-4">
                    {reviewData.answers.map((answer, index) => (
                        <Card key={answer.question_id} className={`border-l-4 ${answer.is_correct ? 'border-l-green-500' : 'border-l-red-500'}`}>
                            <CardHeader className="pb-3 sm:pb-4">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1 min-w-0">
                                        <CardTitle className="text-base sm:text-lg">
                                            Question {index + 1} ({answer.marks} {answer.marks === 1 ? 'mark' : 'marks'})
                                        </CardTitle>
                                        <div className="mt-2 text-sm sm:text-base text-gray-700">
                                            <MathRenderer text={answer.question_text} />
                                        </div>
                                        {answer.question_image && (
                                            <img
                                                src={answer.question_image}
                                                alt="Question diagram"
                                                className="mt-3 max-w-full sm:max-w-md rounded border"
                                            />
                                        )}
                                    </div>
                                    {answer.is_correct ? (
                                        <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 flex-shrink-0" />
                                    ) : (
                                        <XCircle className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 flex-shrink-0" />
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {answer.choices.map((choice) => {
                                    const isSelected = choice.id === answer.selected_choice_id;
                                    const isCorrect = choice.is_correct;

                                    let bgColor = 'bg-gray-50';
                                    let borderColor = 'border-gray-200';
                                    let textColor = 'text-gray-700';

                                    if (isCorrect) {
                                        bgColor = 'bg-green-50';
                                        borderColor = 'border-green-500';
                                        textColor = 'text-green-900';
                                    } else if (isSelected && !isCorrect) {
                                        bgColor = 'bg-red-50';
                                        borderColor = 'border-red-500';
                                        textColor = 'text-red-900';
                                    }

                                    return (
                                        <div
                                            key={choice.id}
                                            className={`p-2 sm:p-3 rounded border-2 ${bgColor} ${borderColor} ${textColor}`}
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-sm sm:text-base flex-1">
                                                    <MathRenderer text={choice.text} />
                                                </span>
                                                <div className="flex items-center gap-2 flex-shrink-0">
                                                    {isSelected && !isCorrect && (
                                                        <span className="text-xs font-semibold text-red-600 whitespace-nowrap">Your Answer</span>
                                                    )}
                                                    {isCorrect && (
                                                        <span className="text-xs font-semibold text-green-600 whitespace-nowrap">
                                                            {isSelected ? 'Your Answer ✓' : 'Correct'}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                                {!answer.selected_choice_id && (
                                    <div className="p-2 sm:p-3 rounded border-2 bg-gray-100 border-gray-300 text-gray-600 italic text-sm sm:text-base">
                                        You did not answer this question
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                    <Button onClick={() => router.push(`/quiz/${id}/leaderboard`)} variant="outline" size="sm" className="text-sm sm:text-base">
                        View Leaderboard
                    </Button>
                    <Button onClick={() => router.push('/past-quizzes')} size="sm" className="text-sm sm:text-base">
                        Back to Past Quizzes
                    </Button>
                </div>
            </div>
        </DashboardLayout>
    );
}
