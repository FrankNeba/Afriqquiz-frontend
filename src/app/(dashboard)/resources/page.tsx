'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    BookOpen,
    FileText,
    Video,
    Lightbulb,
    Download,
    ExternalLink,
    GraduationCap,
    Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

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

                {/* Featured Resource */}
                <Card className="mb-12 border-0 shadow-xl bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <CardContent className="p-8 lg:p-12 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <span className="px-3 py-1 rounded-full bg-primary text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                                    Featured Guide
                                </span>
                                <h2 className="text-3xl font-bold mb-4">The Ultimate GCE Success Roadmap 2024</h2>
                                <p className="text-gray-300 mb-8 text-lg">
                                    A comprehensive step-by-step guide on how to structure your revision, manage exam stress, and achieve 'A' grades in all your subjects.
                                </p>
                                <Button size="lg" className="rounded-xl px-8 h-14 text-lg gap-2">
                                    <Download className="h-5 w-5" />
                                    Download Free Guide
                                </Button>
                            </div>
                            <div className="hidden lg:flex justify-center">
                                <div className="w-64 h-80 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center p-8">
                                    <BookOpen className="h-32 w-32 text-white/50" />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Resource Categories */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {resources.map((section, idx) => (
                        <div key={idx} className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 rounded-lg bg-white shadow-sm border border-gray-100">
                                    {section.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{section.category}</h3>
                            </div>

                            <div className="space-y-4">
                                {section.items.map((item, itemIdx) => (
                                    <motion.div
                                        key={itemIdx}
                                        whileHover={{ x: 5 }}
                                        className="group cursor-pointer"
                                    >
                                        <Card className="border-0 shadow-sm hover:shadow-md transition-all bg-white">
                                            <CardContent className="p-4">
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-2 py-0.5 rounded">
                                                        {item.type}
                                                    </span>
                                                    <ExternalLink className="h-4 w-4 text-gray-300 group-hover:text-primary transition-colors" />
                                                </div>
                                                <h4 className="font-semibold text-gray-800 mb-1 group-hover:text-primary transition-colors">
                                                    {item.title}
                                                </h4>
                                                <p className="text-xs text-gray-500">
                                                    {item.duration || item.size}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>

                            <Button variant="ghost" className="w-full text-primary hover:text-primary hover:bg-primary/5 rounded-xl">
                                View All {section.category}
                            </Button>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-20 p-8 rounded-3xl bg-primary/5 border border-primary/10 text-center">
                    <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Need Personalized Help?</h3>
                    <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                        Join our premium mentorship program and get direct access to top-performing GCE alumni and subject experts.
                    </p>
                    <Button variant="outline" className="rounded-xl px-8 border-primary text-primary hover:bg-primary hover:text-white">
                        Learn More About Mentorship
                    </Button>
                </div>
            </div>
        </DashboardLayout>
    );
}
