'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Maximize, Minimize, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MathRenderer } from '@/components/ui/MathRenderer';

interface Question {
  id: number;
  text: string;
  marks: number;
  image?: string;
  choices: { id: number; text: string }[];
}

interface QuizData {
  id: number;
  title: string;
  duration_minutes: number;
  questions: Question[];
}

export function QuizInterface({ quizId }: { quizId: string }) {
  const router = useRouter();
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answersRef = useRef<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await api.get(`/quiz/`);
        const foundQuiz = response.data.find((q: any) => q.id === Number(quizId));
        if (foundQuiz) {
          setQuiz(foundQuiz);
          setTimeLeft(foundQuiz.duration_minutes * 60);
        }
      } catch (error) {
        console.error('Failed to load quiz', error);
      }
    };
    fetchQuiz();
  }, [quizId]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        alert("You left the quiz! Submitting now.");
        handleSubmit();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleOptionSelect = (questionId: number, choiceId: number) => {
    setAnswers((prev) => {
      const newAnswers = { ...prev, [questionId]: choiceId };
      answersRef.current = newAnswers;
      return newAnswers;
    });
  };

  const handleSubmit = async () => {
    try {
      const currentAnswers = answersRef.current;
      const response = await api.post(`/results/submit/${quizId}/`, { answers: currentAnswers });
      const { score, max_score, percentage, correct_count, incorrect_count, total_questions } = response.data;

      // Navigate to result page with score data
      router.push(
        `/quiz/${quizId}/result?score=${score}&maxScore=${max_score}&percentage=${percentage}&correct=${correct_count}&incorrect=${incorrect_count}&total=${total_questions}`
      );
    } catch (error) {
      console.error('Submission failed', error);
      alert('Failed to submit quiz. Please try again.');
    }
  };

  if (!quiz) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse text-primary font-medium">Loading quiz...</div>
    </div>
  );

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-white flex flex-col">
      <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white z-10 shadow-sm">
        <h1 className="text-xl font-bold text-primary truncate max-w-[50%]">{quiz.title}</h1>
        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 text-xl font-mono font-bold ${timeLeft < 60 ? 'text-destructive animate-pulse' : 'text-primary'}`}>
            <Clock className="h-5 w-5" />
            {formatTime(timeLeft)}
          </div>
          <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
            {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full p-6 space-y-8 pb-24 overflow-y-auto">
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
          <p className="text-sm text-blue-800">
            Do not switch tabs or exit fullscreen mode. Doing so will automatically submit your quiz.
          </p>
        </div>

        {quiz.questions.map((q, idx) => (
          <Card key={q.id} className="border-0 shadow-sm bg-gray-50/50">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <span className="font-bold text-muted-foreground text-lg">Q{idx + 1}</span>
                <div className="flex-1">
                  <div className="text-lg font-medium text-gray-900 mb-6 leading-relaxed">
                    <MathRenderer text={q.text} />
                  </div>
                  {q.image && (
                    <div className="mb-6">
                      <img
                        src={q.image}
                        alt={`Question ${idx + 1} image`}
                        className="max-w-full h-auto rounded-lg border border-gray-200 shadow-sm"
                      />
                    </div>
                  )}
                  <div className="space-y-3">
                    {q.choices.map((choice) => (
                      <label
                        key={choice.id}
                        className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all ${answers[q.id] === choice.id
                          ? 'bg-primary/10 border-primary ring-1 ring-primary'
                          : 'bg-white hover:bg-gray-50 border-gray-200'
                          }`}
                      >
                        <input
                          type="radio"
                          name={`q-${q.id}`}
                          className="h-4 w-4 text-primary border-gray-300 focus:ring-primary"
                          checked={answers[q.id] === choice.id}
                          onChange={() => handleOptionSelect(q.id, choice.id)}
                        />
                        <span className="ml-3 text-gray-700">
                          <MathRenderer text={choice.text} />
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            {Object.keys(answers).length} of {quiz.questions.length} answered
          </div>
          <Button
            onClick={handleSubmit}
            size="lg"
            className="px-8 font-bold"
          >
            Submit Quiz
          </Button>
        </div>
      </div>
    </div>
  );
}
