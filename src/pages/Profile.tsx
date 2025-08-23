import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { 
  User, 
  Trophy, 
  Target, 
  Calendar, 
  Award,
  BookOpen,
  Zap,
  FileText,
  Users,
  Settings,
  Edit3,
  Camera
} from 'lucide-react';

const Profile = () => {
  const { state } = useStudy();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: state.user.name,
    email: state.user.email,
    bio: 'Passionate learner focused on science and mathematics.',
    location: 'Student at University',
    studyGoal: 'Master calculus and physics concepts',
  });

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would update the backend
  };

  const achievements = [
    { id: 1, title: 'Quiz Master', description: 'Scored 90%+ on 5 quizzes', icon: Trophy, earned: true },
    { id: 2, title: 'Study Streak', description: '7 days in a row', icon: Target, earned: true },
    { id: 3, title: 'Flashcard Expert', description: 'Reviewed 100 flashcards', icon: Zap, earned: true },
    { id: 4, title: 'Team Player', description: 'Joined 3 study groups', icon: Users, earned: false },
    { id: 5, title: 'Summary Pro', description: 'Created 20 summaries', icon: FileText, earned: false },
    { id: 6, title: 'Knowledge Seeker', description: 'Reached level 10', icon: Award, earned: false },
  ];

  const activityData = [
    { subject: 'Mathematics', sessions: 15, hours: 25, avgScore: 88 },
    { subject: 'Physics', sessions: 12, hours: 20, avgScore: 85 },
    { subject: 'Chemistry', sessions: 8, hours: 15, avgScore: 92 },
    { subject: 'Biology', sessions: 6, hours: 12, avgScore: 79 },
  ];

  const recentActivity = [
    { type: 'quiz', subject: 'Mathematics', action: 'Completed Calculus Quiz', score: 94, time: '2 hours ago' },
    { type: 'flashcards', subject: 'Physics', action: 'Reviewed Quantum Mechanics', time: '5 hours ago' },
    { type: 'summary', subject: 'Chemistry', action: 'Summarized Organic Reactions', time: '1 day ago' },
    { type: 'group', subject: 'Biology', action: 'Joined Cell Biology Group', time: '2 days ago' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
                  {state.user.name.charAt(0)}
                </div>
                <button className="absolute bottom-2 right-0 bg-white p-2 rounded-full shadow-md border hover:bg-gray-50">
                  <Camera className="h-4 w-4 text-gray-600" />
                </button>
              </div>
              
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full text-center text-xl font-bold bg-gray-50 border rounded-lg px-3 py-2"
                  />
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full text-center text-gray-600 bg-gray-50 border rounded-lg px-3 py-2"
                  />
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    className="w-full text-center text-gray-600 bg-gray-50 border rounded-lg px-3 py-2"
                    rows={2}
                  />
                </div>
              ) : (
                <div>
                  <h1 className="text-xl font-bold text-gray-900">{profileData.name}</h1>
                  <p className="text-gray-600">{profileData.email}</p>
                  <p className="text-gray-600 text-sm mt-2">{profileData.bio}</p>
                </div>
              )}
              
              <div className="flex justify-center mt-4">
                {isEditing ? (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm flex items-center"
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t">
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">{state.user.level}</div>
                <div className="text-sm text-gray-600">Level</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{state.user.xp}</div>
                <div className="text-sm text-gray-600">XP</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{state.user.streak}</div>
                <div className="text-sm text-gray-600">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{achievements.filter(a => a.earned).length}</div>
                <div className="text-sm text-gray-600">Achievements</div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="mr-2 h-5 w-5 text-yellow-500" />
              Achievements
            </h3>
            <div className="space-y-3">
              {achievements.map((achievement) => {
                const IconComponent = achievement.icon;
                return (
                  <div
                    key={achievement.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg ${
                      achievement.earned ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
                    }`}
                  >
                    <IconComponent
                      className={`h-8 w-8 ${
                        achievement.earned ? 'text-yellow-500' : 'text-gray-400'
                      }`}
                    />
                    <div className="flex-1">
                      <h4 className={`font-medium ${
                        achievement.earned ? 'text-yellow-900' : 'text-gray-600'
                      }`}>
                        {achievement.title}
                      </h4>
                      <p className={`text-sm ${
                        achievement.earned ? 'text-yellow-700' : 'text-gray-500'
                      }`}>
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Study Analytics */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Study Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Subject Performance</h3>
                <div className="space-y-3">
                  {activityData.map((subject) => (
                    <div key={subject.subject} className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-gray-900">{subject.subject}</div>
                        <div className="text-sm text-gray-600">{subject.sessions} sessions • {subject.hours}h</div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        subject.avgScore >= 90 ? 'bg-green-100 text-green-800' :
                        subject.avgScore >= 80 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {subject.avgScore}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Weekly Progress</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Study Goal Progress</span>
                      <span>75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Quiz Accuracy</span>
                      <span>88%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Study Consistency</span>
                      <span>92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const getIcon = (type: string) => {
                  switch (type) {
                    case 'quiz': return <BookOpen className="h-5 w-5 text-blue-500" />;
                    case 'flashcards': return <Zap className="h-5 w-5 text-yellow-500" />;
                    case 'summary': return <FileText className="h-5 w-5 text-green-500" />;
                    case 'group': return <Users className="h-5 w-5 text-purple-500" />;
                    default: return <Calendar className="h-5 w-5 text-gray-500" />;
                  }
                };

                return (
                  <div key={index} className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50">
                    <div className="flex-shrink-0">
                      {getIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.subject}</p>
                    </div>
                    <div className="text-right">
                      {activity.score && (
                        <p className="text-sm font-medium text-green-600">{activity.score}%</p>
                      )}
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Settings className="mr-2 h-5 w-5" />
              Settings & Preferences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Study Preferences</h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-indigo-600" defaultChecked />
                    <span className="ml-2 text-sm text-gray-700">Email notifications for quiz reminders</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-indigo-600" defaultChecked />
                    <span className="ml-2 text-sm text-gray-700">Daily study streak reminders</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-indigo-600" />
                    <span className="ml-2 text-sm text-gray-700">Group study invitations</span>
                  </label>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Privacy</h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-indigo-600" defaultChecked />
                    <span className="ml-2 text-sm text-gray-700">Show my study progress to friends</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-indigo-600" />
                    <span className="ml-2 text-sm text-gray-700">Allow others to find me by email</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-indigo-600" defaultChecked />
                    <span className="ml-2 text-sm text-gray-700">Anonymous analytics</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;