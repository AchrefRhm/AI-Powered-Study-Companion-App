import React, { useState, useEffect } from 'react';
import { useStudy } from '../context/StudyContext';
import { Zap, Plus, Eye, Brain, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

const Flashcards = () => {
  const { state, dispatch } = useStudy();
  const [selectedSubject, setSelectedSubject] = useState('');
  const [isStudying, setIsStudying] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [studyCards, setStudyCards] = useState<any[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCard, setNewCard] = useState({ front: '', back: '', subject: '' });

  // Mock flashcards for demonstration
  const mockFlashcards = [
    {
      id: '1',
      front: 'What is photosynthesis?',
      back: 'The process by which plants use sunlight, carbon dioxide, and water to produce glucose and oxygen.',
      subject: 'Biology',
      difficulty: 1,
      lastReviewed: new Date(),
      nextReview: new Date(),
      streak: 0,
    },
    {
      id: '2',
      front: 'What is the derivative of x²?',
      back: '2x',
      subject: 'Mathematics',
      difficulty: 1,
      lastReviewed: new Date(),
      nextReview: new Date(),
      streak: 0,
    },
    {
      id: '3',
      front: 'Who wrote "Romeo and Juliet"?',
      back: 'William Shakespeare',
      subject: 'Literature',
      difficulty: 1,
      lastReviewed: new Date(),
      nextReview: new Date(),
      streak: 0,
    }
  ];

  const allCards = [...state.flashcards, ...mockFlashcards];
  const subjects = [...new Set(allCards.map(card => card.subject))];

  useEffect(() => {
    if (selectedSubject) {
      const filteredCards = allCards.filter(card => card.subject === selectedSubject);
      setStudyCards(filteredCards);
    }
  }, [selectedSubject, state.flashcards]);

  const startStudySession = () => {
    if (studyCards.length === 0) return;
    setIsStudying(true);
    setCurrentCardIndex(0);
    setShowAnswer(false);
  };

  const handleCardResponse = (difficulty: 'easy' | 'medium' | 'hard') => {
    const currentCard = studyCards[currentCardIndex];
    
    // Simulate spaced repetition algorithm
    const updatedCard = {
      ...currentCard,
      lastReviewed: new Date(),
      nextReview: new Date(Date.now() + (difficulty === 'easy' ? 86400000 : difficulty === 'medium' ? 43200000 : 21600000)),
      streak: difficulty === 'easy' ? currentCard.streak + 1 : Math.max(0, currentCard.streak - 1),
      difficulty: difficulty === 'easy' ? Math.max(1, currentCard.difficulty - 0.1) : currentCard.difficulty + 0.1,
    };

    if (currentCard.id.length === 1) {
      // It's a mock card, don't update state
    } else {
      dispatch({ type: 'UPDATE_FLASHCARD', payload: updatedCard });
    }

    // Move to next card
    if (currentCardIndex < studyCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowAnswer(false);
    } else {
      // Session complete
      setIsStudying(false);
      setCurrentCardIndex(0);
      
      // Add study session
      dispatch({
        type: 'ADD_STUDY_SESSION',
        payload: {
          id: Date.now().toString(),
          type: 'flashcards',
          subject: selectedSubject,
          duration: 15, // Mock duration
          date: new Date(),
        },
      });

      // Award XP
      dispatch({ type: 'UPDATE_USER_STATS', payload: { xp: 25 } });
    }
  };

  const createFlashcard = () => {
    if (!newCard.front || !newCard.back || !newCard.subject) return;

    const flashcard = {
      id: Date.now().toString(),
      front: newCard.front,
      back: newCard.back,
      subject: newCard.subject,
      difficulty: 1,
      lastReviewed: new Date(),
      nextReview: new Date(),
      streak: 0,
    };

    dispatch({ type: 'ADD_FLASHCARD', payload: flashcard });
    setNewCard({ front: '', back: '', subject: '' });
    setShowCreateForm(false);
  };

  if (isStudying && studyCards.length > 0) {
    const currentCard = studyCards[currentCardIndex];
    
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              Card {currentCardIndex + 1} of {studyCards.length}
            </span>
            <span className="text-sm text-gray-600">{selectedSubject}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentCardIndex + 1) / studyCards.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Flashcard */}
        <div className="bg-white rounded-xl shadow-lg border p-8 min-h-96 flex flex-col justify-center items-center text-center">
          <div className="w-full">
            <div className="text-lg font-semibold text-gray-900 mb-8">
              {showAnswer ? currentCard.back : currentCard.front}
            </div>
            
            {!showAnswer ? (
              <button
                onClick={() => setShowAnswer(true)}
                className="flex items-center justify-center mx-auto px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <Eye className="mr-2 h-5 w-5" />
                Show Answer
              </button>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-gray-600 mb-6">How well did you know this?</p>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => handleCardResponse('hard')}
                    className="flex flex-col items-center p-4 border-2 border-red-200 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <XCircle className="h-6 w-6 mb-2" />
                    <span className="text-sm font-medium">Hard</span>
                    <span className="text-xs">6 hours</span>
                  </button>
                  <button
                    onClick={() => handleCardResponse('medium')}
                    className="flex flex-col items-center p-4 border-2 border-yellow-200 text-yellow-700 rounded-lg hover:bg-yellow-50 transition-colors"
                  >
                    <Brain className="h-6 w-6 mb-2" />
                    <span className="text-sm font-medium">Medium</span>
                    <span className="text-xs">12 hours</span>
                  </button>
                  <button
                    onClick={() => handleCardResponse('easy')}
                    className="flex flex-col items-center p-4 border-2 border-green-200 text-green-700 rounded-lg hover:bg-green-50 transition-colors"
                  >
                    <CheckCircle className="h-6 w-6 mb-2" />
                    <span className="text-sm font-medium">Easy</span>
                    <span className="text-xs">1 day</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsStudying(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            End Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Zap className="mr-3 h-8 w-8 text-yellow-500" />
          Smart Flashcards
        </h1>
        <p className="text-gray-600 mt-2">
          Study efficiently with spaced repetition. Our algorithm shows you cards when you need to review them most.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Study Section */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Study Session</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Subject
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Choose a subject...</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>

              {selectedSubject && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-medium text-gray-900">
                      {studyCards.length} cards available
                    </span>
                    <span className="text-sm text-gray-500">
                      Spaced repetition enabled
                    </span>
                  </div>
                  
                  <button
                    onClick={startStudySession}
                    disabled={studyCards.length === 0}
                    className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                  >
                    <Brain className="mr-2 h-5 w-5" />
                    Start Study Session
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Study Statistics</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">{allCards.length}</div>
                <div className="text-sm text-gray-600">Total Cards</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {allCards.filter(card => card.streak > 0).length}
                </div>
                <div className="text-sm text-gray-600">Mastered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {subjects.length}
                </div>
                <div className="text-sm text-gray-600">Subjects</div>
              </div>
            </div>
          </div>
        </div>

        {/* Create Card Sidebar */}
        <div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Plus className="mr-2 h-5 w-5" />
              Create Flashcard
            </h3>
            
            {!showCreateForm ? (
              <button
                onClick={() => setShowCreateForm(true)}
                className="w-full bg-indigo-100 text-indigo-700 px-4 py-3 rounded-lg hover:bg-indigo-200 transition-colors"
              >
                Add New Card
              </button>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Front (Question)
                  </label>
                  <textarea
                    value={newCard.front}
                    onChange={(e) => setNewCard({ ...newCard, front: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    rows={3}
                    placeholder="Enter the question or term..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Back (Answer)
                  </label>
                  <textarea
                    value={newCard.back}
                    onChange={(e) => setNewCard({ ...newCard, back: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    rows={3}
                    placeholder="Enter the answer or definition..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={newCard.subject}
                    onChange={(e) => setNewCard({ ...newCard, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="e.g., Mathematics, Biology"
                  />
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={createFlashcard}
                    disabled={!newCard.front || !newCard.back || !newCard.subject}
                    className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => setShowCreateForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Recent Cards */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Cards</h3>
            <div className="space-y-3">
              {allCards.slice(0, 3).map(card => (
                <div key={card.id} className="p-3 border rounded-lg">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {card.front}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{card.subject}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcards;