import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, Home, BookOpen, Zap, Users, User, FileText, Trophy } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-indigo-600" />
              <span className="text-xl font-bold text-gray-900">StudyAI</span>
            </Link>
          </div>

          <div className="flex items-center space-x-1">
            <NavItem 
              to="/dashboard" 
              icon={<Home className="h-5 w-5" />} 
              label="Dashboard" 
              isActive={isActive('/dashboard')} 
            />
            <NavItem 
              to="/quiz" 
              icon={<BookOpen className="h-5 w-5" />} 
              label="Quizzes" 
              isActive={isActive('/quiz')} 
            />
            <NavItem 
              to="/flashcards" 
              icon={<Zap className="h-5 w-5" />} 
              label="Flashcards" 
              isActive={isActive('/flashcards')} 
            />
            <NavItem 
              to="/summarizer" 
              icon={<FileText className="h-5 w-5" />} 
              label="Summarizer" 
              isActive={isActive('/summarizer')} 
            />
            <NavItem 
              to="/groups" 
              icon={<Users className="h-5 w-5" />} 
              label="Groups" 
              isActive={isActive('/groups')} 
            />
            <NavItem 
              to="/profile" 
              icon={<User className="h-5 w-5" />} 
              label="Profile" 
              isActive={isActive('/profile')} 
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

const NavItem = ({ to, icon, label, isActive }: NavItemProps) => (
  <Link
    to={to}
    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-indigo-100 text-indigo-700 shadow-sm'
        : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-100'
    }`}
  >
    {icon}
    <span className="hidden md:block">{label}</span>
  </Link>
);

export default Navbar;