'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Calendar, Clock, GraduationCap, PlayCircle, Search, Filter, LayoutGrid, List as ListIcon } from 'lucide-react';

interface Quiz {
  id: number;
  title: string;
  description: string;
  subject_name: string;
  date_to_be_taken: string;
  duration_minutes: number;
  quiz_type: string;
  is_paid: boolean;
  is_completed: boolean;
}

export function QuizList() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const router = useRouter();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const response = await api.get('/quiz/');
        setQuizzes(response.data);
      } catch (error) {
        console.error('Failed to fetch quizzes', error);
      }
    };
    fetchQuizzes();
  }, []);

  const handleStartQuiz = (quizId: number) => {
    router.push(`/quiz/${quizId}`);
  };

  const filteredQuizzes = quizzes.filter(quiz =>
    quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    quiz.subject_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group quizzes by subject
  const groupedQuizzes = filteredQuizzes.reduce((acc, quiz) => {
    const subject = quiz.subject_name;
    if (!acc[subject]) acc[subject] = [];
    acc[subject].push(quiz);
    return acc;
  }, {} as Record<string, Quiz[]>);

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search quizzes by title or subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode('grid')}
            className={`rounded-lg ${viewMode === 'grid' ? 'bg-primary/10 text-primary' : ''}`}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode('list')}
            className={`rounded-lg ${viewMode === 'list' ? 'bg-primary/10 text-primary' : ''}`}
          >
            <ListIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {Object.entries(groupedQuizzes).map(([subject, subjectQuizzes]) => (
        <div key={subject} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-primary rounded-full" />
            <h3 className="text-xl font-bold text-gray-900">{subject}</h3>
            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
              {subjectQuizzes.length}
            </span>
          </div>

          <div className={viewMode === 'grid' ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "space-y-4"}>
            {subjectQuizzes.map((quiz) => (
              <Card
                key={quiz.id}
                className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden ${quiz.is_completed ? 'opacity-80' : ''
                  } ${viewMode === 'list' ? 'flex flex-row items-center' : ''}`}
              >
                <div className={`${viewMode === 'grid' ? 'h-2 bg-primary/10 group-hover:bg-primary transition-colors' : 'w-2 self-stretch bg-primary/10 group-hover:bg-primary transition-colors'}`} />
                <div className="flex-1">
                  <CardHeader className={viewMode === 'list' ? 'py-3' : 'pb-2'}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-lg font-bold text-gray-800 group-hover:text-primary transition-colors">
                          {quiz.title}
                        </CardTitle>
                        {viewMode === 'grid' && quiz.description && (
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{quiz.description}</p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full ${quiz.is_paid ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                          {quiz.is_paid ? 'Premium' : 'Free'}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className={`${viewMode === 'list' ? 'py-3 flex items-center gap-6' : 'space-y-3 pb-4'} text-sm text-gray-600`}>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-blue-50">
                        <Calendar className="h-3.5 w-3.5 text-blue-600" />
                      </div>
                      <span className="text-xs font-medium">{quiz.date_to_be_taken}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-amber-50">
                        <Clock className="h-3.5 w-3.5 text-amber-600" />
                      </div>
                      <span className="text-xs font-medium">{quiz.duration_minutes} mins</span>
                    </div>
                    {viewMode === 'grid' && (
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-purple-50">
                          <GraduationCap className="h-3.5 w-3.5 text-purple-600" />
                        </div>
                        <span className="text-xs font-medium">{quiz.quiz_type}</span>
                      </div>
                    )}
                  </CardContent>
                </div>
                <CardFooter className={viewMode === 'list' ? 'py-3 pr-6' : 'pt-0 pb-6'}>
                  <Button
                    onClick={() => handleStartQuiz(quiz.id)}
                    className={`w-full gap-2 rounded-xl h-10 font-bold transition-all ${quiz.is_completed
                      ? 'bg-gray-100 text-gray-400 hover:bg-gray-100'
                      : 'bg-primary text-white shadow-lg shadow-primary/20 hover:shadow-primary/30'
                      }`}
                    disabled={quiz.is_completed}
                  >
                    {quiz.is_completed ? (
                      <>Completed ✓</>
                    ) : (
                      <>
                        <PlayCircle className="h-4 w-4" />
                        Start Quiz
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      ))}

      {quizzes.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <LayoutGrid className="h-8 w-8 text-gray-300" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No quizzes found</h3>
          <p className="text-gray-500">Check back later for new GCE practice quizzes.</p>
        </div>
      )}
    </div>
  );
}
