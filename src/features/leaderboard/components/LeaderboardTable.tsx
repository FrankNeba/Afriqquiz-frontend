'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Medal, Award } from 'lucide-react';

interface LeaderboardEntry {
  student__username: string;
  student__school: string;
  total_score: number;
  quizzes_taken: number;
}

export function LeaderboardTable() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await api.get('/results/leaderboard/');
        setLeaderboard(response.data);
      } catch (error) {
        console.error('Failed to fetch leaderboard', error);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <Card className="shadow-xl border-0 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-primary text-primary-foreground">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Rank</th>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Student</th>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">School</th>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Total Score</th>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Quizzes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {leaderboard.map((entry, idx) => (
              <tr key={idx} className={`hover:bg-gray-50 transition-colors ${idx < 3 ? 'bg-yellow-50/50' : ''}`}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    {idx === 0 && <Trophy className="h-5 w-5 text-yellow-500" />}
                    {idx === 1 && <Medal className="h-5 w-5 text-gray-400" />}
                    {idx === 2 && <Award className="h-5 w-5 text-amber-700" />}
                    <span className={`font-bold ${idx < 3 ? 'text-lg' : 'text-gray-500'}`}>
                      #{idx + 1}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {entry.student__username}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {entry.student__school || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {entry.total_score} pts
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {entry.quizzes_taken}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {leaderboard.length === 0 && (
        <div className="p-12 text-center text-gray-500 flex flex-col items-center gap-4">
          <Trophy className="h-12 w-12 text-gray-300" />
          <p>No results yet for today. Check back after 6 PM!</p>
        </div>
      )}
    </Card>
  );
}
