import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface Quiz {
  id: string;
  title: string;
  subject: string;
  questions: Question[];
  createdAt: Date;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface Flashcard {
  id: string;
  front: string;
  back: string;
  subject: string;
  difficulty: number;
  lastReviewed: Date;
  nextReview: Date;
  streak: number;
}

interface StudySession {
  id: string;
  type: 'quiz' | 'flashcards' | 'summary';
  subject: string;
  duration: number;
  score?: number;
  date: Date;
}

interface StudyState {
  quizzes: Quiz[];
  flashcards: Flashcard[];
  studySessions: StudySession[];
  currentQuiz: Quiz | null;
  user: {
    name: string;
    email: string;
    level: number;
    xp: number;
    streak: number;
  };
}

type StudyAction =
  | { type: 'ADD_QUIZ'; payload: Quiz }
  | { type: 'SET_CURRENT_QUIZ'; payload: Quiz }
  | { type: 'ADD_FLASHCARD'; payload: Flashcard }
  | { type: 'UPDATE_FLASHCARD'; payload: Flashcard }
  | { type: 'ADD_STUDY_SESSION'; payload: StudySession }
  | { type: 'UPDATE_USER_STATS'; payload: { xp: number; streak?: number } };

const initialState: StudyState = {
  quizzes: [],
  flashcards: [],
  studySessions: [],
  currentQuiz: null,
  user: {
    name: 'Study Champion',
    email: 'user@example.com',
    level: 1,
    xp: 0,
    streak: 0,
  },
};

function studyReducer(state: StudyState, action: StudyAction): StudyState {
  switch (action.type) {
    case 'ADD_QUIZ':
      return { ...state, quizzes: [...state.quizzes, action.payload] };
    case 'SET_CURRENT_QUIZ':
      return { ...state, currentQuiz: action.payload };
    case 'ADD_FLASHCARD':
      return { ...state, flashcards: [...state.flashcards, action.payload] };
    case 'UPDATE_FLASHCARD':
      return {
        ...state,
        flashcards: state.flashcards.map(card =>
          card.id === action.payload.id ? action.payload : card
        ),
      };
    case 'ADD_STUDY_SESSION':
      return { ...state, studySessions: [...state.studySessions, action.payload] };
    case 'UPDATE_USER_STATS':
      const newXP = state.user.xp + action.payload.xp;
      const newLevel = Math.floor(newXP / 100) + 1;
      return {
        ...state,
        user: {
          ...state.user,
          xp: newXP,
          level: newLevel,
          streak: action.payload.streak ?? state.user.streak,
        },
      };
    default:
      return state;
  }
}

const StudyContext = createContext<{
  state: StudyState;
  dispatch: React.Dispatch<StudyAction>;
} | null>(null);

export const StudyProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(studyReducer, initialState);

  return (
    <StudyContext.Provider value={{ state, dispatch }}>
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useStudy must be used within a StudyProvider');
  }
  return context;
};