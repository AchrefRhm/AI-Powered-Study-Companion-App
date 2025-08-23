import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import QuizGenerator from './pages/QuizGenerator';
import QuizTaking from './pages/QuizTaking';
import Flashcards from './pages/Flashcards';
import Summarizer from './pages/Summarizer';
import StudyGroups from './pages/StudyGroups';
import Profile from './pages/Profile';
import { StudyProvider } from './context/StudyContext';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('studyCompanionUser');
    if (user) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <StudyProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
          {isAuthenticated && <Navbar />}
          <Routes>
            <Route 
              path="/" 
              element={
                isAuthenticated ? 
                <Dashboard /> : 
                <Landing onAuth={() => setIsAuthenticated(true)} />
              } 
            />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/quiz" element={<QuizGenerator />} />
            <Route path="/quiz/take/:id" element={<QuizTaking />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/summarizer" element={<Summarizer />} />
            <Route path="/groups" element={<StudyGroups />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </Router>
    </StudyProvider>
  );
}

export default App;