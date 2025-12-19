'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Medal, Award, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

interface LeaderboardEntry {
    student__username: string;
    student__school: string;
    total_score: number;
    quizzes_taken: number;
}

export function LiveLeaderboard() {
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [lastUpdate, setLastUpdate] = useState(new Date());

    const fetchLeaderboard = async () => {
        try {
            const response = await api.get('/results/leaderboard/');
            setLeaderboard(response.data);
            setLastUpdate(new Date());
        } catch (error) {
            console.error('Failed to fetch leaderboard', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaderboard();

        // Auto-refresh every 10 seconds
        const interval = setInterval(fetchLeaderboard, 10000);

        return () => clearInterval(interval);
    }, []);

    const getRankIcon = (index: number) => {
        switch (index) {
            case 0:
                return <Trophy className="h-6 w-6 text-yellow-500" />;
            case 1:
                return <Medal className="h-6 w-6 text-gray-400" />;
            case 2:
                return <Award className="h-6 w-6 text-amber-600" />;
            default:
                return <span className="text-lg font-bold text-gray-500">#{index + 1}</span>;
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-pulse text-gray-500">Loading leaderboard...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Trophy className="h-6 w-6 text-yellow-500" />
                        Today's Top Performers
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                        Real-time rankings based on today's quiz submissions
                    </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/5 rounded-full border border-primary/10">
                    <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
                    <p className="text-xs font-bold text-primary uppercase tracking-wider">
                        Live Updates: {lastUpdate.toLocaleTimeString()}
                    </p>
                </div>
            </div>

            {leaderboard.length === 0 ? (
                <Card className="border-0 shadow-sm bg-gray-50/50">
                    <CardContent className="py-20 text-center">
                        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <Award className="h-8 w-8 text-gray-300" />
                        </div>
                        <h4 className="text-lg font-bold text-gray-900 mb-1">No submissions yet</h4>
                        <p className="text-gray-500">Be the first to take a quiz and top the leaderboard!</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4">
                    {leaderboard.map((entry, index) => (
                        <motion.div
                            key={entry.student__username}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card
                                className={`group transition-all duration-300 border-0 shadow-md hover:shadow-xl overflow-hidden ${index === 0 ? 'bg-gradient-to-r from-yellow-50 to-white border-l-4 border-yellow-400' :
                                    index === 1 ? 'bg-gradient-to-r from-gray-50 to-white border-l-4 border-gray-300' :
                                        index === 2 ? 'bg-gradient-to-r from-amber-50 to-white border-l-4 border-amber-600' :
                                            'bg-white border-l-4 border-transparent'
                                    }`}
                            >
                                <CardContent className="flex items-center justify-between p-5">
                                    <div className="flex items-center gap-5">
                                        <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                                            {getRankIcon(index)}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="font-bold text-gray-900 text-lg">{entry.student__username}</p>
                                                {index < 3 && (
                                                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${index === 0 ? 'bg-yellow-100 text-yellow-700' :
                                                        index === 1 ? 'bg-gray-100 text-gray-700' :
                                                            'bg-amber-100 text-amber-700'
                                                        }`}>
                                                        {index === 0 ? 'Champion' : index === 1 ? 'Runner Up' : 'Elite'}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-3 mt-1">
                                                <p className="text-sm font-medium text-primary flex items-center gap-1">
                                                    <GraduationCap className="h-3.5 w-3.5" />
                                                    {entry.student__school || 'Independent Student'}
                                                </p>
                                                <span className="h-1 w-1 bg-gray-300 rounded-full" />
                                                <p className="text-xs text-gray-500 font-medium">
                                                    {entry.quizzes_taken} quiz{entry.quizzes_taken !== 1 ? 'zes' : ''}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex flex-col items-end">
                                            <p className={`text-3xl font-black ${index === 0 ? 'text-yellow-600' :
                                                index === 1 ? 'text-gray-500' :
                                                    index === 2 ? 'text-amber-700' :
                                                        'text-primary'
                                                }`}>
                                                {entry.total_score}
                                            </p>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Points</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
