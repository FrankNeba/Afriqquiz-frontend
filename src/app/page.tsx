'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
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
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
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
              The #1 Platform for GCE Success
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-8">
              Master Your GCE Exams <br />
              <span className="text-primary">With Confidence</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Afriqquiz provides real-time competitive quizzes, instant feedback, and comprehensive resources tailored specifically for Cameroon GCE students.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg gap-2 shadow-lg shadow-primary/20">
                  Start Practicing Now <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg">
                  Student Login
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Image/Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-20 relative max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white p-2">
              <div className="bg-gray-50 rounded-xl p-4 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="h-48 rounded-xl bg-white shadow-sm border border-gray-100 p-6">
                      <div className="flex justify-between items-center mb-6">
                        <div className="h-4 w-32 bg-gray-100 rounded" />
                        <div className="h-8 w-24 bg-primary/10 rounded-full" />
                      </div>
                      <div className="space-y-3">
                        <div className="h-4 w-full bg-gray-50 rounded" />
                        <div className="h-4 w-5/6 bg-gray-50 rounded" />
                        <div className="h-4 w-4/6 bg-gray-50 rounded" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-32 rounded-xl bg-white shadow-sm border border-gray-100" />
                      <div className="h-32 rounded-xl bg-white shadow-sm border border-gray-100" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="h-full rounded-xl bg-primary/5 border border-primary/10 p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <Trophy className="h-6 w-6 text-primary" />
                        <div className="h-4 w-24 bg-primary/20 rounded" />
                      </div>
                      <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="h-8 w-8 rounded-full bg-white" />
                              <div className="h-3 w-16 bg-gray-200 rounded" />
                            </div>
                            <div className="h-3 w-8 bg-primary/20 rounded" />
                          </div>
                        ))}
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
