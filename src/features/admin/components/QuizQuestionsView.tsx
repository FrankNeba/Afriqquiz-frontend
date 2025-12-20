import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, CheckCircle2, XCircle, Edit2, Save, X, Image as ImageIcon, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { MathRenderer } from '@/components/ui/MathRenderer';

interface Choice {
    id: number;
    text: string;
    is_correct: boolean;
}

interface Question {
    id: number;
    text: string;
    image: string;
    marks: number;
    choices: Choice[];
}

interface QuizQuestionsData {
    quiz_title: string;
    questions: Question[];
}

export function QuizQuestionsView({ quizId }: { quizId: number }) {
    const [data, setData] = useState<QuizQuestionsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editForm, setEditForm] = useState<Partial<Question>>({});
    const [saving, setSaving] = useState(false);

    const fetchQuestions = async () => {
        try {
            const response = await api.get(`/results/quiz/${quizId}/questions-admin/`);
            setData(response.data);
        } catch (err) {
            console.error('Failed to fetch questions', err);
            setError('Failed to load questions. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuestions();
    }, [quizId]);

    const handleEdit = (q: Question) => {
        setEditingId(q.id);
        setEditForm({ ...q });
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditForm({});
    };

    const handleSave = async () => {
        if (!editingId) return;
        setSaving(true);
        try {
            // Update question
            await api.patch(`/quiz/questions/${editingId}/`, {
                text: editForm.text,
                marks: editForm.marks,
                image: editForm.image
            });

            // Update choices
            if (editForm.choices) {
                await Promise.all(editForm.choices.map(choice =>
                    api.patch(`/quiz/choices/${choice.id}/`, {
                        text: choice.text,
                        is_correct: choice.is_correct
                    })
                ));
            }

            toast.success('Question updated successfully');
            setEditingId(null);
            fetchQuestions();
        } catch (err) {
            console.error('Failed to update question', err);
            toast.error('Failed to update question');
        } finally {
            setSaving(false);
        }
    };

    const toggleCorrect = (choiceId: number) => {
        if (!editForm.choices) return;
        const newChoices = editForm.choices.map(c => ({
            ...c,
            is_correct: c.id === choiceId
        }));
        setEditForm({ ...editForm, choices: newChoices });
    };

    const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 2 * 1024 * 1024) { // 2MB limit
            toast.error('Image is too large. Please select an image under 2MB.');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setEditForm({ ...editForm, image: reader.result as string });
        };
        reader.readAsDataURL(file);
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Loading questions...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12 text-destructive">
                {error}
            </div>
        );
    }

    if (!data || data.questions.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                No questions found for this quiz.
            </div>
        );
    }

    return (
        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
            <div className="sticky top-0 bg-white z-10 pb-4 border-b flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold">{data.quiz_title}</h3>
                    <p className="text-sm text-muted-foreground">{data.questions.length} Questions</p>
                </div>
            </div>

            {data.questions.map((q, idx) => (
                <Card key={q.id} className={`border shadow-sm transition-all ${editingId === q.id ? 'ring-2 ring-primary border-transparent' : ''}`}>
                    <CardContent className="p-6">
                        <div className="flex gap-4">
                            <span className="font-bold text-muted-foreground">Q{idx + 1}</span>
                            <div className="flex-1 space-y-4">
                                {editingId === q.id ? (
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="flex-1 space-y-2">
                                                <label className="text-xs font-bold uppercase text-muted-foreground">Question Text</label>
                                                <Textarea
                                                    value={editForm.text}
                                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEditForm({ ...editForm, text: e.target.value })}
                                                    className="min-h-[100px]"
                                                />
                                            </div>
                                            <div className="w-24 space-y-2">
                                                <label className="text-xs font-bold uppercase text-muted-foreground">Marks</label>
                                                <Input
                                                    type="number"
                                                    value={editForm.marks}
                                                    onChange={(e) => setEditForm({ ...editForm, marks: parseInt(e.target.value) })}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase text-muted-foreground">Question Image</label>
                                            <div className="flex flex-col gap-4">
                                                {editForm.image && (
                                                    <div className="relative w-full max-w-xs rounded-lg border overflow-hidden bg-gray-50 group">
                                                        <img
                                                            src={editForm.image}
                                                            alt="Preview"
                                                            className="w-full h-auto"
                                                        />
                                                        <Button
                                                            size="icon"
                                                            variant="destructive"
                                                            className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                                                            onClick={() => setEditForm({ ...editForm, image: '' })}
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-2">
                                                    <Input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageFileChange}
                                                        className="hidden"
                                                        id={`image-upload-${q.id}`}
                                                    />
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        onClick={() => document.getElementById(`image-upload-${q.id}`)?.click()}
                                                        className="gap-2"
                                                    >
                                                        <ImageIcon className="h-4 w-4" />
                                                        {editForm.image ? 'Change Image' : 'Upload Image'}
                                                    </Button>
                                                    {editForm.image && (
                                                        <span className="text-xs text-muted-foreground">Image selected</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase text-muted-foreground">Choices (Select the correct one)</label>
                                            <div className="grid gap-2">
                                                {editForm.choices?.map((choice) => (
                                                    <div key={choice.id} className="flex items-center gap-2">
                                                        <Input
                                                            value={choice.text}
                                                            onChange={(e) => {
                                                                const newChoices = editForm.choices?.map(c =>
                                                                    c.id === choice.id ? { ...c, text: e.target.value } : c
                                                                );
                                                                setEditForm({ ...editForm, choices: newChoices });
                                                            }}
                                                            className="flex-1"
                                                        />
                                                        <Button
                                                            size="icon"
                                                            variant={choice.is_correct ? "default" : "outline"}
                                                            onClick={() => toggleCorrect(choice.id)}
                                                            className={choice.is_correct ? "bg-green-600 hover:bg-green-700" : ""}
                                                        >
                                                            <CheckCircle2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex justify-end gap-2 pt-4">
                                            <Button variant="outline" onClick={handleCancel} disabled={saving}>
                                                <X className="h-4 w-4 mr-2" /> Cancel
                                            </Button>
                                            <Button onClick={handleSave} disabled={saving}>
                                                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                                                Save Changes
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="text-lg font-medium leading-relaxed">
                                                <MathRenderer text={q.text} />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded">
                                                    {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                                                </span>
                                                <Button size="icon" variant="ghost" onClick={() => handleEdit(q)} className="h-8 w-8">
                                                    <Edit2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>

                                        {q.image && (
                                            <div className="rounded-lg border overflow-hidden bg-gray-50 max-w-md">
                                                <img
                                                    src={q.image}
                                                    alt={`Question ${idx + 1}`}
                                                    className="w-full h-auto"
                                                />
                                            </div>
                                        )}

                                        <div className="grid gap-2">
                                            {q.choices.map((choice) => (
                                                <div
                                                    key={choice.id}
                                                    className={`flex items-center justify-between p-3 rounded-lg border ${choice.is_correct
                                                        ? 'bg-green-50 border-green-200 text-green-900'
                                                        : 'bg-white border-gray-100'
                                                        }`}
                                                >
                                                    <span className="text-sm">
                                                        <MathRenderer text={choice.text} />
                                                    </span>
                                                    {choice.is_correct && (
                                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
