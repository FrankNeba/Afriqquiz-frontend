'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Upload, FileText, Calendar, Clock, DollarSign, BookOpen, Type, Loader2 } from 'lucide-react';

interface Subject {
  id: number;
  name: string;
  code: string;
}

export function QuizUploadForm() {
  const { user, loading: authLoading } = useAdminAuth();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [dateToBeTaken, setDateToBeTaken] = useState('');
  const [isPaid, setIsPaid] = useState(false);
  const [duration, setDuration] = useState('');
  const [quizType, setQuizType] = useState('GCE');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await api.get('/quiz/subjects/');
      setSubjects(response.data);
    } catch (error) {
      console.error('Failed to fetch subjects:', error);
      setMessage('error:Failed to load subjects. Please refresh the page.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const fileName = selectedFile.name.toLowerCase();
      if (!fileName.endsWith('.docx') && !fileName.endsWith('.pdf')) {
        setMessage('error:Please select a .docx or .pdf file');
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      setMessage('error:Please select a file');
      return;
    }

    if (!subjectId) {
      setMessage('error:Please select a subject');
      return;
    }

    setLoading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('subject_id', subjectId);
    formData.append('date_to_be_taken', dateToBeTaken);
    formData.append('is_paid', String(isPaid));
    formData.append('duration_minutes', duration);
    formData.append('quiz_type', quizType);

    try {
      const response = await api.post('/quiz/upload/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setMessage('success:Quiz uploaded successfully!');

      // Reset form
      setTitle('');
      setSubjectId('');
      setDateToBeTaken('');
      setDuration('');
      setIsPaid(false);
      setFile(null);

      // Reset file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (error: any) {
      console.error('Upload error:', error.response?.data);

      // Handle different error formats
      if (error.response?.data) {
        const errorData = error.response.data;

        if (errorData.error) {
          setMessage(`error:${errorData.error}`);
        } else if (typeof errorData === 'object' && !errorData.detail) {
          const errorMessages = Object.entries(errorData)
            .map(([field, messages]) => {
              const msgArray = Array.isArray(messages) ? messages : [messages];
              return `${field}: ${msgArray.join(', ')}`;
            })
            .join('\n');
          setMessage(`error:${errorMessages}`);
        } else {
          setMessage(`error:${errorData.detail || 'Failed to upload quiz. Please check all fields.'}`);
        }
      } else {
        setMessage('error:Network error. Please check your connection and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <Card className="shadow-2xl border-0 bg-white">
      <CardHeader className="space-y-3 pb-8 pt-10">
        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mb-2">
          <Upload className="h-8 w-8 text-white" />
        </div>
        <CardTitle className="text-4xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Upload New Quiz
        </CardTitle>
        <CardDescription className="text-center text-base">
          Upload a Word document (.docx) or PDF (.pdf) containing quiz questions
        </CardDescription>
      </CardHeader>
      <CardContent className="px-10 pb-10">
        {message && (
          <div className={`p-4 rounded-lg mb-6 border-l-4 ${message.startsWith('success')
            ? 'bg-green-50 border-green-500 text-green-700'
            : 'bg-red-50 border-red-500 text-red-700'
            }`}>
            <p className="text-sm font-medium whitespace-pre-line">
              {message.split(':')[1]}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FileText className="h-4 w-4" /> Quiz Title
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Biology Paper 1 - 2024"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Subject
            </label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="flex h-12 w-full rounded-xl bg-gray-50 px-4 py-3 text-base transition-all duration-200 border-2 border-transparent focus:outline-none focus:bg-white focus:border-primary/30 focus:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
              required
            >
              <option value="">Select a subject</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name} ({subject.code})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Date to be Taken
              </label>
              <Input
                type="date"
                value={dateToBeTaken}
                onChange={(e) => setDateToBeTaken(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Clock className="h-4 w-4" /> Duration (Minutes)
              </label>
              <Input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="60"
                min="1"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Type className="h-4 w-4" /> Quiz Type
            </label>
            <select
              value={quizType}
              onChange={(e) => setQuizType(e.target.value)}
              className="flex h-12 w-full rounded-xl bg-gray-50 px-4 py-3 text-base transition-all duration-200 border-2 border-transparent focus:outline-none focus:bg-white focus:border-primary/30 focus:shadow-md"
            >
              <option value="GCE">GCE A-Level</option>
              <option value="PREPA">Prepa</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Upload className="h-4 w-4" /> Question File (.docx, .pdf)
            </label>
            <Input
              type="file"
              accept=".docx,.pdf"
              onChange={handleFileChange}
              className="cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary/90"
              required
            />
            {file && (
              <p className="text-sm text-gray-600 mt-2">
                Selected: {file.name}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border-2 border-transparent hover:border-primary/20 transition-colors">
            <input
              type="checkbox"
              id="isPaid"
              checked={isPaid}
              onChange={(e) => setIsPaid(e.target.checked)}
              className="h-5 w-5 text-primary border-gray-300 rounded focus:ring-primary cursor-pointer"
            />
            <label htmlFor="isPaid" className="text-sm font-semibold text-gray-700 flex items-center gap-2 cursor-pointer">
              <DollarSign className="h-4 w-4" /> Paid Quiz?
            </label>
          </div>

          <Button
            type="submit"
            className="w-full mt-6"
            size="lg"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Uploading & Parsing...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-5 w-5" />
                Upload Quiz
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
