'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';

interface Choice {
    id: number;
    text: string;
    is_correct: boolean;
}

interface Question {
    id: number;
    text: string;
    image: string;
    marks: number;
    choices: Choice[];
}

interface QuizQuestionsData {
    quiz_title: string;
    questions: Question[];
}

export function QuizQuestionsView({ quizId }: { quizId: number }) {
    const [data, setData] = useState<QuizQuestionsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const response = await api.get(`/results/quiz/${quizId}/questions-admin/`);
                setData(response.data);
            } catch (err) {
                console.error('Failed to fetch questions', err);
                setError('Failed to load questions. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, [quizId]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Loading questions...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12 text-destructive">
                {error}
            </div>
        );
    }

    if (!data || data.questions.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                No questions found for this quiz.
            </div>
        );
    }

    return (
        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
            <div className="sticky top-0 bg-white z-10 pb-4 border-b">
                <h3 className="text-xl font-bold">{data.quiz_title}</h3>
                <p className="text-sm text-muted-foreground">{data.questions.length} Questions</p>
            </div>

            {data.questions.map((q, idx) => (
                <Card key={q.id} className="border shadow-sm">
                    <CardContent className="p-6">
                        <div className="flex gap-4">
                            <span className="font-bold text-muted-foreground">Q{idx + 1}</span>
                            <div className="flex-1 space-y-4">
                                <div className="flex justify-between items-start gap-4">
                                    <p className="text-lg font-medium leading-relaxed">{q.text}</p>
                                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded">
                                        {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                                    </span>
                                </div>

                                {q.image && (
                                    <div className="rounded-lg border overflow-hidden bg-gray-50 max-w-md">
                                        <img
                                            src={q.image}
                                            alt={`Question ${idx + 1}`}
                                            className="w-full h-auto"
                                        />
                                    </div>
                                )}

                                <div className="grid gap-2">
                                    {q.choices.map((choice) => (
                                        <div
                                            key={choice.id}
                                            className={`flex items-center justify-between p-3 rounded-lg border ${choice.is_correct
                                                    ? 'bg-green-50 border-green-200 text-green-900'
                                                    : 'bg-white border-gray-100'
                                                }`}
                                        >
                                            <span className="text-sm">{choice.text}</span>
                                            {choice.is_correct && (
                                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
