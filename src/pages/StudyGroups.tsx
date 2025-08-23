import React, { useState } from 'react';
import { Users, Plus, MessageCircle, Video, Share, Calendar, Clock, Star } from 'lucide-react';

interface StudyGroup {
  id: string;
  name: string;
  subject: string;
  members: number;
  maxMembers: number;
  description: string;
  nextSession: Date;
  isActive: boolean;
  rating: number;
}

const StudyGroups = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'browse' | 'my-groups'>('browse');
  const [newGroup, setNewGroup] = useState({
    name: '',
    subject: '',
    description: '',
    maxMembers: 5,
  });

  const mockGroups: StudyGroup[] = [
    {
      id: '1',
      name: 'Calculus Study Circle',
      subject: 'Mathematics',
      members: 8,
      maxMembers: 10,
      description: 'Weekly calculus problem-solving sessions with step-by-step explanations.',
      nextSession: new Date(Date.now() + 86400000),
      isActive: true,
      rating: 4.8,
    },
    {
      id: '2',
      name: 'Organic Chemistry Masters',
      subject: 'Chemistry',
      members: 6,
      maxMembers: 8,
      description: 'Deep dive into organic chemistry mechanisms and reactions.',
      nextSession: new Date(Date.now() + 2 * 86400000),
      isActive: true,
      rating: 4.9,
    },
    {
      id: '3',
      name: 'Physics Problem Solvers',
      subject: 'Physics',
      members: 12,
      maxMembers: 15,
      description: 'Collaborative physics problem solving for all levels.',
      nextSession: new Date(Date.now() + 3 * 86400000),
      isActive: false,
      rating: 4.7,
    },
    {
      id: '4',
      name: 'History Discussion Forum',
      subject: 'History',
      members: 15,
      maxMembers: 20,
      description: 'Engaging discussions about world history and historical events.',
      nextSession: new Date(Date.now() + 4 * 86400000),
      isActive: true,
      rating: 4.6,
    },
  ];

  const myGroups = mockGroups.slice(0, 2);

  const createGroup = () => {
    if (!newGroup.name || !newGroup.subject || !newGroup.description) return;

    // In a real app, this would send to backend
    console.log('Creating group:', newGroup);
    setShowCreateForm(false);
    setNewGroup({ name: '', subject: '', description: '', maxMembers: 5 });
  };

  const joinGroup = (groupId: string) => {
    console.log('Joining group:', groupId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Users className="mr-3 h-8 w-8 text-purple-500" />
          Study Groups
        </h1>
        <p className="text-gray-600 mt-2">
          Connect with peers, share knowledge, and learn together in collaborative study sessions.
        </p>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
        <div className="flex border rounded-lg p-1 bg-gray-50">
          <button
            onClick={() => setActiveTab('browse')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'browse'
                ? 'bg-white text-purple-700 shadow-sm'
                : 'text-gray-600 hover:text-purple-600'
            }`}
          >
            Browse Groups
          </button>
          <button
            onClick={() => setActiveTab('my-groups')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'my-groups'
                ? 'bg-white text-purple-700 shadow-sm'
                : 'text-gray-600 hover:text-purple-600'
            }`}
          >
            My Groups
          </button>
        </div>

        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center transition-colors"
        >
          <Plus className="mr-2 h-5 w-5" />
          Create Group
        </button>
      </div>

      {/* Create Group Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full mx-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Study Group</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Group Name
                </label>
                <input
                  type="text"
                  value={newGroup.name}
                  onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g., Advanced Calculus Study Group"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={newGroup.subject}
                  onChange={(e) => setNewGroup({ ...newGroup, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g., Mathematics, Physics, Chemistry"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={newGroup.description}
                  onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                  placeholder="Describe what your group will focus on..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Members
                </label>
                <select
                  value={newGroup.maxMembers}
                  onChange={(e) => setNewGroup({ ...newGroup, maxMembers: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value={5}>5 members</option>
                  <option value={10}>10 members</option>
                  <option value={15}>15 members</option>
                  <option value={20}>20 members</option>
                </select>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={createGroup}
                disabled={!newGroup.name || !newGroup.subject || !newGroup.description}
                className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Group
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Groups List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(activeTab === 'browse' ? mockGroups : myGroups).map((group) => (
          <StudyGroupCard
            key={group.id}
            group={group}
            onJoin={joinGroup}
            isMember={activeTab === 'my-groups'}
          />
        ))}
      </div>

      {/* Empty State */}
      {activeTab === 'my-groups' && myGroups.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No study groups yet</h3>
          <p className="text-gray-600 mb-6">Join or create your first study group to start collaborating!</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
          >
            Create Your First Group
          </button>
        </div>
      )}
    </div>
  );
};

interface StudyGroupCardProps {
  group: StudyGroup;
  onJoin: (groupId: string) => void;
  isMember: boolean;
}

const StudyGroupCard = ({ group, onJoin, isMember }: StudyGroupCardProps) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{group.name}</h3>
          <p className="text-sm text-purple-600 font-medium">{group.subject}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          group.isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {group.isActive ? 'Active' : 'Inactive'}
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{group.description}</p>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-gray-600">
            <Users className="h-4 w-4 mr-2" />
            {group.members}/{group.maxMembers} members
          </div>
          <div className="flex items-center text-yellow-600">
            <Star className="h-4 w-4 mr-1 fill-current" />
            {group.rating}
          </div>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2" />
          Next: {formatDate(group.nextSession)}
        </div>
      </div>

      <div className="flex space-x-2">
        {isMember ? (
          <>
            <button className="flex-1 bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-200 flex items-center justify-center">
              <MessageCircle className="h-4 w-4 mr-2" />
              Chat
            </button>
            <button className="flex-1 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-200 flex items-center justify-center">
              <Video className="h-4 w-4 mr-2" />
              Join Call
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onJoin(group.id)}
              disabled={group.members >= group.maxMembers}
              className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {group.members >= group.maxMembers ? 'Full' : 'Join Group'}
            </button>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Share className="h-4 w-4 text-gray-600" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default StudyGroups;