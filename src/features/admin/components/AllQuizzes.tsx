'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Users, TrendingUp, Eye, Clock, X, ListTodo, Search, Filter, LayoutGrid, List as ListIcon, ChevronRight } from 'lucide-react';
import { QuizQuestionsView } from './QuizQuestionsView';

interface Quiz {
    id: number;
    title: string;
    description: string;
    subject_name: string;
    date_to_be_taken: string;
    quiz_type: string;
    duration_minutes: number;
}

export function AllQuizzes() {
    const router = useRouter();
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedQuizId, setSelectedQuizId] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchAllQuizzes = async () => {
            try {
                const response = await api.get('/quiz/');
                const pastResponse = await api.get('/quiz/past/');
                const allQuizzes = [...response.data, ...pastResponse.data];
                const uniqueQuizzes = Array.from(
                    new Map(allQuizzes.map(q => [q.id, q])).values()
                ).sort((a, b) => new Date(b.date_to_be_taken).getTime() - new Date(a.date_to_be_taken).getTime());

                setQuizzes(uniqueQuizzes);
            } catch (error) {
                console.error('Failed to fetch quizzes', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllQuizzes();
    }, []);

    const handleViewQuiz = (quizId: number) => {
        router.push(`/quiz/${quizId}/leaderboard`);
    };

    const getQuizStatus = (dateStr: string) => {
        const quizDate = new Date(dateStr);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        quizDate.setHours(0, 0, 0, 0);

        if (quizDate < today) return { label: 'Past', color: 'bg-gray-100 text-gray-800' };
        if (quizDate.getTime() === today.getTime()) return { label: 'Today', color: 'bg-green-100 text-green-800' };
        return { label: 'Upcoming', color: 'bg-blue-100 text-blue-800' };
    };

    const filteredQuizzes = quizzes.filter(quiz =>
        quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        quiz.subject_name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const groupedQuizzes = filteredQuizzes.reduce((acc, quiz) => {
        const subject = quiz.subject_name;
        if (!acc[subject]) acc[subject] = [];
        acc[subject].push(quiz);
        return acc;
    }, {} as Record<string, Quiz[]>);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-10 w-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <p className="text-gray-500 font-medium">Loading quizzes...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Search Bar */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search quizzes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm shadow-sm"
                />
            </div>

            {Object.entries(groupedQuizzes).length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                    <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <LayoutGrid className="h-8 w-8 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">No quizzes found</h3>
                    <p className="text-gray-500">Try adjusting your search or upload a new quiz.</p>
                </div>
            ) : (
                Object.entries(groupedQuizzes).map(([subject, subjectQuizzes]) => (
                    <div key={subject} className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-1 bg-primary rounded-full" />
                            <h3 className="text-xl font-bold text-gray-900">{subject}</h3>
                            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                {subjectQuizzes.length}
                            </span>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {subjectQuizzes.map((quiz) => {
                                const status = getQuizStatus(quiz.date_to_be_taken);

                                return (
                                    <Card key={quiz.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden flex flex-col">
                                        <div className="h-1.5 bg-primary/10 group-hover:bg-primary transition-colors" />
                                        <CardHeader className="pb-3">
                                            <div className="flex items-start justify-between gap-2 mb-2">
                                                <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full ${status.color}`}>
                                                    {status.label}
                                                </span>
                                            </div>
                                            <CardTitle className="text-lg font-bold text-gray-800 group-hover:text-primary transition-colors line-clamp-2">
                                                {quiz.title}
                                            </CardTitle>
                                            {quiz.description && (
                                                <p className="text-xs text-gray-500 mt-2 line-clamp-2">{quiz.description}</p>
                                            )}
                                        </CardHeader>
                                        <CardContent className="space-y-4 flex-1 flex flex-col pt-0">
                                            <div className="grid grid-cols-2 gap-3 text-xs font-medium text-gray-600">
                                                <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50">
                                                    <Calendar className="h-3.5 w-3.5 text-primary" />
                                                    <span>{quiz.date_to_be_taken}</span>
                                                </div>
                                                <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50">
                                                    <Clock className="h-3.5 w-3.5 text-primary" />
                                                    <span>{quiz.duration_minutes}m</span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2 mt-auto pt-2">
                                                <Button
                                                    onClick={() => handleViewQuiz(quiz.id)}
                                                    variant="outline"
                                                    size="sm"
                                                    className="rounded-xl gap-2 h-9 text-xs font-bold border-gray-200 hover:border-primary hover:text-primary transition-colors"
                                                >
                                                    <Eye className="h-3.5 w-3.5" />
                                                    Results
                                                </Button>
                                                <Button
                                                    onClick={() => setSelectedQuizId(quiz.id)}
                                                    variant="default"
                                                    size="sm"
                                                    className="rounded-xl gap-2 h-9 text-xs font-bold shadow-lg shadow-primary/10"
                                                >
                                                    <ListTodo className="h-3.5 w-3.5" />
                                                    Questions
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                ))
            )}

            {/* Questions Modal */}
            {selectedQuizId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between p-5 border-b bg-gray-50/50">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Quiz Content</h2>
                                <p className="text-xs text-gray-500">Review questions and answers</p>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setSelectedQuizId(null)}
                                className="rounded-full hover:bg-gray-200 transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </Button>
                        </div>
                        <div className="p-0 overflow-hidden flex-1">
                            <QuizQuestionsView quizId={selectedQuizId} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
