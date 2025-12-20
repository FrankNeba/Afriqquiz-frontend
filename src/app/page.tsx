'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import {
  ArrowRight,
  CheckCircle2,
  Trophy,
  Users,
  Zap,
  BookOpen,
  Star,
  GraduationCap,
  Layout,
  Clock,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TopPerformer {
  rank: number;
  student_name: string;
  student_school: string;
  score: number;
}

interface RecentActivity {
  student_name: string;
  quiz_title: string;
  score: number;
  max_score: number;
  submitted_at: string;
}

export default function LandingPage() {
  const [topPerformers, setTopPerformers] = useState<TopPerformer[]>([]);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loadingLeaderboard, setLoadingLeaderboard] = useState(true);
  const [loadingActivity, setLoadingActivity] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await api.get('/results/global-leaderboard/');
        setTopPerformers(response.data);
      } catch (error) {
        console.error('Failed to fetch global leaderboard:', error);
      } finally {
        setLoadingLeaderboard(false);
      }
    };

    const fetchActivity = async () => {
      try {
        const response = await api.get('/results/recent-activity/');
        setRecentActivity(response.data);
      } catch (error) {
        console.error('Failed to fetch recent activity:', error);
      } finally {
        setLoadingActivity(false);
      }
    };

    fetchLeaderboard();
    fetchActivity();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-primary/10">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                Afriqquiz
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Features</Link>
              <Link href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">How it Works</Link>
              <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Login</Link>
              <Link href="/signup">
                <Button size="sm" className="rounded-full px-6">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Star className="h-4 w-4 fill-primary" />
              Unlock Your Future with Afriq
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-8">
              The Ultimate GCE And Concours<br />
              <span className="text-primary">Prep Platform</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
              Join thousands of students mastering the GCE and preparing for Cameroon's most prestigious professional schools. Weekly quizzes, real-time competition, and a proven path to academic excellence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg gap-2 shadow-lg shadow-primary/20">
                  Start Your Journey <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg">
                  Student Login
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-20 relative max-w-6xl mx-auto px-4"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-white/20 bg-white/40 backdrop-blur-xl p-4 lg:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left: Performance & Stats */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-white shadow-sm hover:shadow-md transition-all group">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-50 rounded-lg group-hover:scale-110 transition-transform">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <span className="text-sm font-bold text-gray-500 uppercase tracking-wider font-heading">Active Now</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-gray-900 font-heading">1,284</span>
                        <span className="text-xs font-bold text-green-600 flex items-center">+12%</span>
                      </div>
                    </div>
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-white shadow-sm hover:shadow-md transition-all group">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-50 rounded-lg group-hover:scale-110 transition-transform">
                          <BookOpen className="h-5 w-5 text-purple-600" />
                        </div>
                        <span className="text-sm font-bold text-gray-500 uppercase tracking-wider font-heading">Solved</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-gray-900 font-heading">45.2k</span>
                        <span className="text-xs font-bold text-primary flex items-center">Total</span>
                      </div>
                    </div>
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-white shadow-sm hover:shadow-md transition-all group">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-orange-50 rounded-lg group-hover:scale-110 transition-transform">
                          <Trophy className="h-5 w-5 text-orange-600" />
                        </div>
                        <span className="text-sm font-bold text-gray-500 uppercase tracking-wider font-heading">Success Rate</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-gray-900 font-heading">94.8%</span>
                        <span className="text-xs font-bold text-orange-600 flex items-center">Avg</span>
                      </div>
                    </div>
                  </div>

                  {/* Subject Mastery Chart */}
                  <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-white shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold font-heading">Subject Mastery</h3>
                      <div className="flex gap-2">
                        <div className="flex items-center gap-1.5">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span className="text-xs font-medium text-gray-500">Target</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="h-2 w-2 rounded-full bg-gray-200" />
                          <span className="text-xs font-medium text-gray-500">Current</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      {[
                        { name: 'Biology', score: 85, color: 'bg-green-500' },
                        { name: 'Chemistry', score: 72, color: 'bg-blue-500' },
                        { name: 'Physics', score: 64, color: 'bg-purple-500' },
                        { name: 'Maths', score: 91, color: 'bg-orange-500' },
                      ].map((subject) => (
                        <div key={subject.name} className="space-y-2">
                          <div className="flex justify-between text-sm font-bold">
                            <span className="text-gray-700">{subject.name}</span>
                            <span className="text-gray-900">{subject.score}%</span>
                          </div>
                          <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${subject.score}%` }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className={`h-full ${subject.color} rounded-full shadow-lg shadow-current/20`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Leaderboard & Activity */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Mini Leaderboard */}
                  <div className="bg-primary/5 backdrop-blur-md p-6 rounded-2xl border border-primary/10 h-full">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Trophy className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold font-heading">Top Performers</h3>
                    </div>
                    <div className="space-y-4">
                      {loadingLeaderboard ? (
                        [1, 2, 3].map((i) => (
                          <div key={i} className="h-14 w-full bg-white/40 animate-pulse rounded-xl border border-white/20" />
                        ))
                      ) : topPerformers.length > 0 ? (
                        topPerformers.map((student) => (
                          <div key={student.student_name} className="flex items-center justify-between p-3 bg-white/60 rounded-xl border border-white/40 shadow-sm hover:scale-[1.02] transition-transform">
                            <div className="flex items-center gap-3">
                              <div className={`h-8 w-8 rounded-full ${student.rank === 1 ? 'bg-yellow-400' :
                                student.rank === 2 ? 'bg-gray-300' :
                                  student.rank === 3 ? 'bg-orange-400' : 'bg-primary/20'
                                } flex items-center justify-center text-white font-bold text-xs`}>
                                {student.rank}
                              </div>
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-gray-900">{student.student_name}</span>
                                <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{student.student_school}</span>
                              </div>
                            </div>
                            <span className="text-xs font-black text-gray-900">{student.score.toLocaleString()} pts</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-center text-muted-foreground py-4">No data available yet</p>
                      )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-primary/10">
                      <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Live Activity</h4>
                      <div className="space-y-4">
                        {loadingActivity ? (
                          [1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-3 items-start animate-pulse">
                              <div className="h-2 w-2 rounded-full bg-gray-200 mt-1" />
                              <div className="flex flex-col gap-1">
                                <div className="h-3 w-32 bg-gray-100 rounded" />
                                <div className="h-2 w-12 bg-gray-50 rounded" />
                              </div>
                            </div>
                          ))
                        ) : recentActivity.length > 0 ? (
                          recentActivity.map((act, i) => (
                            <div key={i} className="flex gap-3 items-start">
                              <div className="h-2 w-2 rounded-full bg-green-500 mt-1 animate-pulse" />
                              <div className="flex flex-col">
                                <span className="text-xs font-medium text-gray-700">
                                  <span className="font-bold text-gray-900">{act.student_name}</span> scored {act.score}/{act.max_score} in {act.quiz_title}
                                </span>
                                <span className="text-[10px] text-gray-400">
                                  {formatDistanceToNow(new Date(act.submitted_at), { addSuffix: true })}
                                </span>
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className="text-xs text-center text-muted-foreground py-4">No recent activity</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Everything You Need to Excel</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform is built with one goal: helping you achieve the best possible results in your GCE exams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-6 w-6 text-primary" />,
                title: "Real-time Quizzes",
                description: "Experience the thrill of live competition with timed quizzes that simulate real exam conditions."
              },
              {
                icon: <Trophy className="h-6 w-6 text-primary" />,
                title: "Live Leaderboard",
                description: "See where you stand among thousands of students across the country in real-time."
              },
              {
                icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
                title: "Instant Feedback",
                description: "Get detailed explanations for every question immediately after completing a quiz."
              },
              {
                icon: <BookOpen className="h-6 w-6 text-primary" />,
                title: "Subject-wise Focus",
                description: "Practice by specific subjects and topics to strengthen your weak areas."
              },
              {
                icon: <Users className="h-6 w-6 text-primary" />,
                title: "Community Driven",
                description: "Join a community of ambitious students all striving for academic excellence."
              },
              {
                icon: <Layout className="h-6 w-6 text-primary" />,
                title: "Study Resources",
                description: "Access curated study materials, past papers, and expert tips for GCE preparation."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">10k+</div>
              <div className="text-primary-foreground/80 font-medium">Active Students</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80 font-medium">Quizzes Available</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">95%</div>
              <div className="text-primary-foreground/80 font-medium">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">24/7</div>
              <div className="text-primary-foreground/80 font-medium">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-[2rem] p-8 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">Ready to Ace Your Exams?</h2>
              <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                Join thousands of students who are already using Afriqquiz to transform their GCE preparation.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-white text-gray-900 hover:bg-gray-100">
                    Create Free Account
                  </Button>
                </Link>
                <p className="text-sm text-gray-500">No credit card required. Start for free.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1 rounded-lg">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">Afriqquiz</span>
            </div>
            <div className="flex gap-8 text-sm text-gray-500">
              <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-primary transition-colors">Contact Us</Link>
            </div>
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Afriqquiz. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
