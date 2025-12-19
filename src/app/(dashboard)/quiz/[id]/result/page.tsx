'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, CheckCircle, XCircle, Home, BarChart3 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function QuizResultPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { loading } = useAuth();

    const score = searchParams.get('score');
    const maxScore = searchParams.get('maxScore');
    const percentage = searchParams.get('percentage');
    const correct = searchParams.get('correct');
    const incorrect = searchParams.get('incorrect');
    const total = searchParams.get('total');

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse">Loading...</div>
            </div>
        );
    }

    if (!score || !maxScore) {
        router.push('/dashboard');
        return null;
    }

    const percentageNum = parseFloat(percentage || '0');
    const isPassing = percentageNum >= 50;

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-4">
            <Card className="max-w-2xl w-full shadow-2xl">
                <CardHeader className="text-center pb-2">
                    <div className="mx-auto mb-4">
                        {isPassing ? (
                            <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                                <Trophy className="h-12 w-12 text-green-600" />
                            </div>
                        ) : (
                            <div className="h-24 w-24 rounded-full bg-yellow-100 flex items-center justify-center mx-auto">
                                <BarChart3 className="h-12 w-12 text-yellow-600" />
                            </div>
                        )}
                    </div>
                    <CardTitle className="text-3xl font-bold">
                        {isPassing ? 'Congratulations!' : 'Quiz Completed!'}
                    </CardTitle>
                    <p className="text-muted-foreground mt-2">
                        {isPassing
                            ? 'Great job! You passed the quiz.'
                            : 'Keep practicing to improve your score.'}
                    </p>
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* Score Display */}
                    <div className="text-center py-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg">
                        <div className="text-6xl font-bold text-primary mb-2">
                            {score}/{maxScore}
                        </div>
                        <div className="text-2xl font-semibold text-gray-700">
                            {percentage}%
                        </div>
                    </div>

                    {/* Breakdown */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                            <div>
                                <p className="text-sm text-gray-600">Correct</p>
                                <p className="text-2xl font-bold text-green-700">{correct}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                            <XCircle className="h-8 w-8 text-red-600" />
                            <div>
                                <p className="text-sm text-gray-600">Incorrect</p>
                                <p className="text-2xl font-bold text-red-700">{incorrect}</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center text-sm text-muted-foreground">
                        Total Questions: {total}
                    </div>

                    {/* Actions */}
                    <div className="pt-4">
                        <Button
                            onClick={() => router.push('/dashboard')}
                            className="w-full gap-2"
                        >
                            <Home className="h-4 w-4" />
                            Back to Dashboard
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
