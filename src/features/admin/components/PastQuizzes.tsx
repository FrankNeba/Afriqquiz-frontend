'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Users, TrendingUp } from 'lucide-react';

interface Quiz {
    id: number;
    title: string;
    subject_name: string;
    date_to_be_taken: string;
    quiz_type: string;
}

export function PastQuizzes() {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPastQuizzes = async () => {
            try {
                const response = await api.get('/quiz/past/');
                setQuizzes(response.data);
            } catch (error) {
                console.error('Failed to fetch past quizzes', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPastQuizzes();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-pulse text-gray-500">Loading past quizzes...</div>
            </div>
        );
    }

    if (quizzes.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500">
                No past quizzes found.
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {quizzes.map((quiz) => (
                <Card key={quiz.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{quiz.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">{quiz.subject_name}</p>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>{quiz.date_to_be_taken}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                            <TrendingUp className="h-4 w-4" />
                            <span>{quiz.quiz_type}</span>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
