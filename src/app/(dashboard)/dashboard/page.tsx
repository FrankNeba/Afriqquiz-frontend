'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QuizList } from '@/features/quiz/components/QuizList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';

interface Stats {
  total_quizzes: number;
  average_score: number;
  rank: number;
}

interface RecentResult {
  id: number;
  quiz_title: string;
  score: number;
  submitted_at: string;
}

import { Trophy, Target, TrendingUp, Zap, ArrowRight, Sparkles, Clock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ total_quizzes: 0, average_score: 0, rank: 0 });
  const [recentResults, setRecentResults] = useState<RecentResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const resultsResponse = await api.get('/results/my-submissions/');
        const results = resultsResponse.data;
        setRecentResults(results.slice(0, 5));

        if (results.length > 0) {
          const totalScore = results.reduce((sum: number, r: any) => sum + r.score, 0);
          setStats({
            total_quizzes: results.length,
            average_score: Math.round(totalScore / results.length),
            rank: 0,
          });
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout title="Dashboard">
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-4">
            <div className="h-10 w-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-gray-500 font-medium">Loading your progress...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Welcome back!">
      <div className="max-w-7xl mx-auto space-y-10 pb-12">
        {/* Hero Welcome Section */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gray-900 p-8 lg:p-12 text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-primary-foreground text-sm font-semibold mb-6"
              >
                <Sparkles className="h-4 w-4 text-yellow-400" />
                Ready for today's challenge?
              </motion.div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Master Your GCE <br />
                <span className="text-primary">One Quiz at a Time</span>
              </h1>
              <p className="text-gray-400 text-lg mb-8 max-w-md">
                Keep up the great work! You've completed {stats.total_quizzes} quizzes so far. Let's aim for a new high score today.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-2xl px-8 h-14 text-lg gap-2 shadow-lg shadow-primary/20">
                  Take Daily Challenge <Zap className="h-5 w-5 fill-current" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Total Quizzes', value: stats.total_quizzes, icon: <Target className="h-6 w-6" />, color: 'bg-blue-500/10 text-blue-400' },
                { label: 'Avg Score', value: stats.average_score, icon: <TrendingUp className="h-6 w-6" />, color: 'bg-emerald-500/10 text-emerald-400' },
                { label: 'Global Rank', value: stats.rank || '-', icon: <Trophy className="h-6 w-6" />, color: 'bg-amber-500/10 text-amber-400' },
                { label: 'Day Streak', value: '5', icon: <Zap className="h-6 w-6" />, color: 'bg-purple-500/10 text-purple-400' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-3xl"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content: Quiz List */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Available Quizzes</h2>
              <Button variant="ghost" className="text-primary font-bold gap-2 hover:bg-primary/5">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <QuizList />
          </div>

          {/* Sidebar: Recent Activity & Leaderboard Preview */}
          <div className="space-y-10">
            {/* Recent Results */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
              <div className="space-y-4">
                {recentResults.length > 0 ? (
                  recentResults.map((result, i) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden group">
                        <div className="h-1 bg-primary/10 group-hover:bg-primary transition-colors" />
                        <CardContent className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
                              <Calendar className="h-5 w-5 text-gray-400" />
                            </div>
                            <div>
                              <p className="font-bold text-gray-800 line-clamp-1">{result.quiz_title}</p>
                              <p className="text-xs text-gray-500 font-medium">
                                {new Date(result.submitted_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-black text-primary">{result.score}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Points</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                    <p className="text-sm text-gray-500">No recent activity yet.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Tips Card */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-primary to-blue-600 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <CardContent className="p-8 relative z-10">
                <Sparkles className="h-8 w-8 text-yellow-300 mb-4" />
                <h3 className="text-xl font-bold mb-2">Pro Tip!</h3>
                <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
                  Students who practice at least 3 quizzes a week are 40% more likely to score an 'A' in their GCE exams.
                </p>
                <Button variant="secondary" className="w-full rounded-xl font-bold">
                  Read More Tips
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
