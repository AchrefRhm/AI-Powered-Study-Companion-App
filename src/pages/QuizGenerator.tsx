import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '../context/StudyContext';
import { BookOpen, Brain, Settings, Play, Plus, Edit3 } from 'lucide-react';

const QuizGenerator = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useStudy();
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    topic: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    questionCount: 10,
    questionType: 'multiple-choice',
  });

  const handleGenerateQuiz = async () => {
    if (!formData.subject || !formData.topic) return;
    
    setIsGenerating(true);
    
    // Simulate AI quiz generation
    setTimeout(() => {
      const newQuiz = {
        id: Date.now().toString(),
        title: `${formData.subject}: ${formData.topic}`,
        subject: formData.subject,
        difficulty: formData.difficulty,
        createdAt: new Date(),
        questions: generateMockQuestions(formData.questionCount, formData.subject, formData.topic),
      };
      
      dispatch({ type: 'ADD_QUIZ', payload: newQuiz });
      dispatch({ type: 'SET_CURRENT_QUIZ', payload: newQuiz });
      setIsGenerating(false);
      navigate(`/quiz/take/${newQuiz.id}`);
    }, 2000);
  };

  const generateMockQuestions = (count: number, subject: string, topic: string) => {
    const questions = [];
    for (let i = 1; i <= count; i++) {
      questions.push({
        id: `q${i}`,
        question: `What is an important concept related to ${topic} in ${subject}?`,
        options: [
          'Option A: Correct answer based on AI analysis',
          'Option B: Plausible but incorrect',
          'Option C: Common misconception',
          'Option D: Unrelated concept',
        ],
        correctAnswer: 0,
        explanation: `This is the correct answer because it directly relates to the core principles of ${topic} in ${subject}.`,
      });
    }
    return questions;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Brain className="mr-3 h-8 w-8 text-indigo-600" />
          Smart Quiz Generator
        </h1>
        <p className="text-gray-600 mt-2">
          Create personalized quizzes powered by AI. Just specify your topic and let our intelligent system generate questions for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quiz Creation Form */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Settings className="mr-2 h-5 w-5" />
              Quiz Configuration
            </h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g., Mathematics, Physics, History"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Topic
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    placeholder="e.g., Calculus, Quantum Mechanics, World War II"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty Level
                  </label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as 'easy' | 'medium' | 'hard' })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Questions
                  </label>
                  <select
                    value={formData.questionCount}
                    onChange={(e) => setFormData({ ...formData, questionCount: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value={5}>5 Questions</option>
                    <option value={10}>10 Questions</option>
                    <option value={15}>15 Questions</option>
                    <option value={20}>20 Questions</option>
                  </select>
                </div>
              </div>
              
              <button
                onClick={handleGenerateQuiz}
                disabled={isGenerating || !formData.subject || !formData.topic}
                className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-200"
              >
                {isGenerating ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Generating Quiz...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Plus className="mr-2 h-5 w-5" />
                    Generate Quiz with AI
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Recent Quizzes Sidebar */}
        <div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BookOpen className="mr-2 h-5 w-5" />
              Recent Quizzes
            </h3>
            
            {state.quizzes.length === 0 ? (
              <p className="text-gray-500 text-sm">No quizzes created yet.</p>
            ) : (
              <div className="space-y-3">
                {state.quizzes.slice(0, 5).map((quiz) => (
                  <div
                    key={quiz.id}
                    className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/quiz/take/${quiz.id}`)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 mb-1">
                          {quiz.title}
                        </h4>
                        <p className="text-xs text-gray-500 mb-2">
                          {quiz.questions.length} questions • {quiz.difficulty}
                        </p>
                        <div className="flex items-center space-x-2">
                          <button className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center">
                            <Play className="h-3 w-3 mr-1" />
                            Take Quiz
                          </button>
                          <button className="text-xs text-gray-500 hover:text-gray-700 flex items-center">
                            <Edit3 className="h-3 w-3 mr-1" />
                            Edit
                          </button>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        quiz.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                        quiz.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {quiz.difficulty}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizGenerator;