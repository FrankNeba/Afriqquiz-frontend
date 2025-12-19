'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { User, Lock, Phone, School, BookOpen, Hash, UserPlus, ArrowRight, GraduationCap } from 'lucide-react';

interface Subject {
  id: number;
  name: string;
  code: string;
  streams: string[];
}

export function SignupForm() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    whatsapp_number: '',
    school: '',
    series: '',
    stream: '',
  });
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedSubjects, setSelectedSubjects] = useState<number[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (formData.stream) {
      fetchSubjects(formData.stream);
    } else {
      setSubjects([]);
      setSelectedSubjects([]);
    }
  }, [formData.stream]);

  const fetchSubjects = async (stream: string) => {
    try {
      const response = await api.get(`/quiz/subjects/?stream=${stream}`);
      setSubjects(response.data);
    } catch (error) {
      console.error('Failed to fetch subjects', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleSubject = (subjectId: number) => {
    setSelectedSubjects(prev =>
      prev.includes(subjectId)
        ? prev.filter(id => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/signup/', {
        ...formData,
        is_student: true,
        subject_ids: selectedSubjects
      });
      router.push('/login');
    } catch (err: any) {
      console.error('Signup error:', err.response?.data);

      // Handle different error formats
      if (err.response?.data) {
        const errorData = err.response.data;

        // If it's a detailed error object
        if (typeof errorData === 'object' && !errorData.detail) {
          const errorMessages = Object.entries(errorData)
            .map(([field, messages]) => {
              const msgArray = Array.isArray(messages) ? messages : [messages];
              return `${field}: ${msgArray.join(', ')}`;
            })
            .join('\n');
          setError(errorMessages || 'Registration failed. Please check your inputs.');
        } else {
          // If it's a simple detail message
          setError(errorData.detail || 'Registration failed. Please try again.');
        }
      } else {
        setError('Registration failed. Please check your connection and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl shadow-2xl border-0 bg-white">
      <CardHeader className="space-y-3 text-center pb-8 pt-10">
        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl flex items-center justify-center mb-2">
          <UserPlus className="h-8 w-8 text-white" />
        </div>
        <CardTitle className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Create Account
        </CardTitle>
        <CardDescription className="text-base text-gray-500">
          Join Afriqquiz and start your learning journey today
        </CardDescription>
      </CardHeader>
      <CardContent className="px-10 pb-10">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6">
            <p className="text-sm font-medium whitespace-pre-line">{error}</p>
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  name="username"
                  placeholder="Choose a username"
                  onChange={handleChange}
                  className="pl-12"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
                <Input
                  name="password"
                  type="password"
                  placeholder="Create a strong password"
                  onChange={handleChange}
                  className="pl-12"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">WhatsApp Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                name="whatsapp_number"
                placeholder="6XX XXX XXX"
                onChange={handleChange}
                className="pl-12"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">School</label>
              <div className="relative">
                <School className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  name="school"
                  placeholder="Your school name"
                  onChange={handleChange}
                  className="pl-12"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">Series</label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  name="series"
                  placeholder="e.g., S1, S2, S3"
                  onChange={handleChange}
                  className="pl-12"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">Academic Stream</label>
            <div className="relative">
              <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
              <select
                name="stream"
                value={formData.stream}
                onChange={handleChange}
                className="flex h-12 w-full rounded-xl bg-gray-50 pl-12 pr-4 py-3 text-base transition-all duration-200 border-2 border-transparent focus:outline-none focus:bg-white focus:border-primary/30 focus:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                required
              >
                <option value="">Select your stream</option>
                <option value="ARTS">Arts</option>
                <option value="SCIENCE">Science</option>
                <option value="COMMERCIAL">Commercial</option>
              </select>
            </div>
          </div>

          {formData.stream && subjects.length > 0 && (
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">
                Select Subjects ({selectedSubjects.length} selected)
              </label>
              <div className="bg-gray-50 rounded-xl p-4 border-2 border-transparent focus-within:border-primary/30 max-h-64 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {subjects.map((subject) => (
                    <label
                      key={subject.id}
                      className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${selectedSubjects.includes(subject.id)
                        ? 'bg-primary/10 border-primary ring-1 ring-primary'
                        : 'bg-white hover:bg-gray-50 border-gray-200'
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedSubjects.includes(subject.id)}
                        onChange={() => toggleSubject(subject.id)}
                        className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                      />
                      <span className="ml-3 text-sm">
                        <span className="font-medium">{subject.name}</span>
                        <span className="text-gray-500 ml-1">({subject.code})</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          <Button type="submit" className="w-full mt-6 group" disabled={loading} size="lg">
            {loading ? (
              <span>Creating Account...</span>
            ) : (
              <>
                <span>Create Account</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center pb-10 pt-0">
        <p className="text-sm text-gray-500">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:text-primary/80 font-semibold hover:underline transition-colors">
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
