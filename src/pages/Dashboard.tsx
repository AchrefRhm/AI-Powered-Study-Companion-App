import React from 'react';
import { Link } from 'react-router-dom';
import { useStudy } from '../context/StudyContext';
import { 
  BookOpen, 
  Zap, 
  FileText, 
  Users, 
  Trophy, 
  Calendar, 
  TrendingUp,
  Target,
  Clock,
  Award
} from 'lucide-react';

const Dashboard = () => {
  const { state } = useStudy();

  const todaysSessions = state.studySessions.filter(
    session => new Date(session.date).toDateString() === new Date().toDateString()
  );

  const weeklyXP = Math.min(state.user.xp % 100, 85); // Mock weekly progress

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {state.user.name}! 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Ready to continue your learning journey? You're doing great!
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Level"
          value={state.user.level.toString()}
          icon={<Trophy className="h-6 w-6 text-yellow-500" />}
          color="bg-yellow-50"
        />
        <StatsCard
          title="XP Points"
          value={state.user.xp.toString()}
          icon={<Award className="h-6 w-6 text-purple-500" />}
          color="bg-purple-50"
        />
        <StatsCard
          title="Study Streak"
          value={`${state.user.streak} days`}
          icon={<Target className="h-6 w-6 text-green-500" />}
          color="bg-green-50"
        />
        <StatsCard
          title="Today's Sessions"
          value={todaysSessions.length.toString()}
          icon={<Clock className="h-6 w-6 text-blue-500" />}
          color="bg-blue-50"
        />
      </div>

      {/* Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>XP Progress to Next Level</span>
                <span>{weeklyXP}/100 XP</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${weeklyXP}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {state.studySessions.slice(0, 3).map(session => (
              <div key={session.id} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  {session.type === 'quiz' && <BookOpen className="h-5 w-5 text-blue-500" />}
                  {session.type === 'flashcards' && <Zap className="h-5 w-5 text-yellow-500" />}
                  {session.type === 'summary' && <FileText className="h-5 w-5 text-green-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 capitalize">
                    {session.type} - {session.subject}
                  </p>
                  <p className="text-xs text-gray-500">
                    {session.duration} minutes ago
                  </p>
                </div>
                {session.score && (
                  <div className="text-sm font-medium text-green-600">
                    {session.score}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickActionCard
            title="Generate Quiz"
            description="Create AI-powered quizzes"
            icon={<BookOpen className="h-8 w-8 text-blue-500" />}
            link="/quiz"
            color="bg-blue-50 hover:bg-blue-100"
          />
          <QuickActionCard
            title="Study Flashcards"
            description="Review with spaced repetition"
            icon={<Zap className="h-8 w-8 text-yellow-500" />}
            link="/flashcards"
            color="bg-yellow-50 hover:bg-yellow-100"
          />
          <QuickActionCard
            title="Summarize Text"
            description="Get key points instantly"
            icon={<FileText className="h-8 w-8 text-green-500" />}
            link="/summarizer"
            color="bg-green-50 hover:bg-green-100"
          />
          <QuickActionCard
            title="Join Study Group"
            description="Collaborate with peers"
            icon={<Users className="h-8 w-8 text-purple-500" />}
            link="/groups"
            color="bg-purple-50 hover:bg-purple-100"
          />
        </div>
      </div>

      {/* Study Schedule */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Study Schedule</h3>
        <div className="space-y-3">
          <ScheduleItem time="9:00 AM" subject="Mathematics" type="Quiz Review" />
          <ScheduleItem time="11:00 AM" subject="Physics" type="Flashcard Session" />
          <ScheduleItem time="2:00 PM" subject="Chemistry" type="Chapter Summary" />
          <ScheduleItem time="4:00 PM" subject="Biology" type="Group Study" />
        </div>
      </div>
    </div>
  );
};

interface StatsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const StatsCard = ({ title, value, icon, color }: StatsCardProps) => (
  <div className={`${color} p-6 rounded-xl border transition-transform hover:scale-105`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
      {icon}
    </div>
  </div>
);

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  color: string;
}

const QuickActionCard = ({ title, description, icon, link, color }: QuickActionCardProps) => (
  <Link 
    to={link} 
    className={`${color} p-6 rounded-xl border transition-all duration-200 transform hover:scale-105 hover:shadow-md`}
  >
    <div className="flex flex-col items-center text-center">
      <div className="mb-4">{icon}</div>
      <h4 className="text-sm font-semibold text-gray-900 mb-2">{title}</h4>
      <p className="text-xs text-gray-600">{description}</p>
    </div>
  </Link>
);

interface ScheduleItemProps {
  time: string;
  subject: string;
  type: string;
}

const ScheduleItem = ({ time, subject, type }: ScheduleItemProps) => (
  <div className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
    <div className="text-sm font-medium text-gray-900 w-20">{time}</div>
    <div className="flex-1">
      <p className="text-sm font-medium text-gray-900">{subject}</p>
      <p className="text-xs text-gray-500">{type}</p>
    </div>
    <Calendar className="h-4 w-4 text-gray-400" />
  </div>
);

export default Dashboard;