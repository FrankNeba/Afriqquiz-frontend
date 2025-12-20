'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    Video,
    Clock,
    Sparkles,
    Lightbulb,
    GraduationCap,
    FileText
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ResourcesPage() {
    const resources = [
        {
            category: "Study Tips",
            icon: <Lightbulb className="h-6 w-6 text-amber-500" />,
            items: [
                { title: "Effective Time Management for GCE", type: "Article", duration: "5 min read" },
                { title: "How to Answer Multiple Choice Questions", type: "Guide", duration: "10 min read" },
                { title: "Memory Techniques for Science Subjects", type: "Article", duration: "7 min read" }
            ]
        },
        {
            category: "Past Papers",
            icon: <FileText className="h-6 w-6 text-blue-500" />,
            items: [
                { title: "GCE Ordinary Level 2023 - All Subjects", type: "PDF", size: "12 MB" },
                { title: "GCE Advanced Level 2023 - Science", type: "PDF", size: "15 MB" },
                { title: "GCE Advanced Level 2023 - Arts", type: "PDF", size: "14 MB" }
            ]
        },
        {
            category: "Video Tutorials",
            icon: <Video className="h-6 w-6 text-red-500" />,
            items: [
                { title: "Mastering Organic Chemistry", type: "Video", duration: "45 min" },
                { title: "Advanced Mathematics: Calculus", type: "Video", duration: "60 min" },
                { title: "Economics: Macro & Micro Principles", type: "Video", duration: "50 min" }
            ]
        }
    ];

    return (
        <DashboardLayout title="Study Resources">
            <div className="max-w-6xl mx-auto py-8 px-4">
                {/* Header Section */}
                <div className="mb-12 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4"
                    >
                        <Sparkles className="h-4 w-4" />
                        Boost Your Preparation
                    </motion.div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">GCE Excellence Hub</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Access curated study materials, expert guides, and past papers to help you prepare effectively for your GCE exams.
                    </p>
                </div>

                {/* Coming Soon Section */}
                <div className="mt-12 text-center py-20 bg-white rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                    <div className="relative z-10">
                        <div className="bg-primary/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8">
                            <Clock className="h-10 w-10 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Resources Coming Soon</h2>
                        <p className="text-lg text-gray-600 max-w-xl mx-auto mb-10">
                            We're curating the highest quality study materials, past papers, and expert guides to help you dominate your GCE exams. Stay tuned!
                        </p>
                        <div className="flex justify-center gap-4">
                            <div className="px-6 py-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <FileText className="h-5 w-5 text-blue-500" />
                                <span className="font-medium text-gray-700">Past Papers</span>
                            </div>
                            <div className="px-6 py-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <Video className="h-5 w-5 text-red-500" />
                                <span className="font-medium text-gray-700">Video Lessons</span>
                            </div>
                            <div className="px-6 py-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                                <Lightbulb className="h-5 w-5 text-amber-500" />
                                <span className="font-medium text-gray-700">Study Tips</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-20 p-8 rounded-3xl bg-primary/5 border border-primary/10 text-center">
                    <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Want to be notified?</h3>
                    <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                        We'll announce the launch of our resource hub on our social channels and via email to all registered students.
                    </p>
                    <Link href="/">
                        <Button variant="outline" className="rounded-xl px-8 border-primary text-primary hover:bg-primary hover:text-white">
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </div>
        </DashboardLayout>
    );
}
