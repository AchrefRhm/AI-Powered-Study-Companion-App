import React, { useState } from 'react';
import { Brain, BookOpen, Zap, Users, Trophy, ArrowRight, Star, CheckCircle } from 'lucide-react';

interface LandingProps {
  onAuth: () => void;
}

const Landing = ({ onAuth }: LandingProps) => {
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = () => {
    // Simulate authentication
    localStorage.setItem('studyCompanionUser', JSON.stringify({
      name: 'Study Champion',
      email: 'user@example.com'
    }));
    onAuth();
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Master any subject with</span>{' '}
                  <span className="block text-indigo-600 xl:inline">AI-powered learning</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Transform your study experience with intelligent quizzes, smart flashcards, 
                  automatic summarization, and collaborative learning tools.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <button
                      onClick={handleAuth}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10 transition-all duration-200 transform hover:scale-105"
                    >
                      Start Learning
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        
        {/* Hero Image/Illustration */}
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="h-56 w-full sm:h-72 md:h-96 lg:w-full lg:h-full bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center">
            <Brain className="h-32 w-32 text-white opacity-50" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to excel
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Our AI-powered platform adapts to your learning style and helps you achieve your academic goals.
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
              <FeatureCard
                icon={<BookOpen className="h-8 w-8 text-indigo-600" />}
                title="Smart Quiz Generator"
                description="AI creates personalized quizzes based on your study topics and difficulty preferences."
              />
              <FeatureCard
                icon={<Zap className="h-8 w-8 text-indigo-600" />}
                title="Intelligent Flashcards"
                description="Spaced repetition algorithm optimizes your memory retention and learning efficiency."
              />
              <FeatureCard
                icon={<Brain className="h-8 w-8 text-indigo-600" />}
                title="Text Summarization"
                description="Instantly convert lengthy textbooks and documents into concise, digestible summaries."
              />
              <FeatureCard
                icon={<Users className="h-8 w-8 text-indigo-600" />}
                title="Study Groups"
                description="Collaborate with classmates, share resources, and learn together in virtual study rooms."
              />
              <FeatureCard
                icon={<Trophy className="h-8 w-8 text-indigo-600" />}
                title="Progress Tracking"
                description="Monitor your learning journey with detailed analytics and achievement tracking."
              />
              <FeatureCard
                icon={<CheckCircle className="h-8 w-8 text-indigo-600" />}
                title="Homework Assistant"
                description="Get step-by-step explanations and hints for challenging homework problems."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">
            Loved by students worldwide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              quote="StudyAI helped me improve my grades by 40%. The adaptive quizzes are incredible!"
              author="Sarah Chen"
              role="Computer Science Student"
            />
            <TestimonialCard
              quote="The flashcard system with spaced repetition is a game-changer for memorizing complex terms."
              author="Marcus Johnson"
              role="Medical Student"
            />
            <TestimonialCard
              quote="I love how it summarizes my textbooks. Saves me hours of reading time."
              author="Emma Rodriguez"
              role="Psychology Major"
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-indigo-700">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Ready to revolutionize</span>
            <span className="block">your learning experience?</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-indigo-200">
            Join thousands of students who are already studying smarter, not harder.
          </p>
          <button
            onClick={handleAuth}
            className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 sm:w-auto transition-all duration-200 transform hover:scale-105"
          >
            Get started for free
          </button>
        </div>
      </div>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
  <div className="relative">
    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-100">
      {icon}
    </div>
    <div className="ml-16">
      <h3 className="text-lg leading-6 font-medium text-gray-900">{title}</h3>
      <p className="mt-2 text-base text-gray-500">{description}</p>
    </div>
  </div>
);

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
}

const TestimonialCard = ({ quote, author, role }: TestimonialCardProps) => (
  <div className="bg-white p-6 rounded-lg shadow-sm">
    <div className="flex items-center mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
      ))}
    </div>
    <p className="text-gray-600 mb-4">"{quote}"</p>
    <div>
      <p className="font-semibold text-gray-900">{author}</p>
      <p className="text-sm text-gray-500">{role}</p>
    </div>
  </div>
);

export default Landing;