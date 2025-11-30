import { useState } from 'react';
import { Clock, Users, BarChart3, Shield, Zap, ArrowRight, Menu, X } from 'lucide-react';
import AuthModal from './AuthModal';

export default function Homepage() {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleOpenAuth = (mode) => {
    setAuthMode(mode);
    setShowAuth(true);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-40 backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  AttendanceHub
                </h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => handleOpenAuth('login')}
                className="px-6 py-2 rounded-lg font-semibold backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300"
              >
                Sign In
              </button>
              <button
                onClick={() => handleOpenAuth('signup')}
                className="px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
              >
                Get Started
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button
                onClick={() => handleOpenAuth('login')}
                className="w-full px-4 py-2 rounded-lg font-semibold backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300"
              >
                Sign In
              </button>
              <button
                onClick={() => handleOpenAuth('signup')}
                className="w-full px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg transition-all duration-300"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-8">
          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            Smart Attendance
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent block">
              Management System
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Streamline employee attendance tracking with real-time insights, comprehensive analytics, and powerful reporting tools designed for modern teams.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button
              onClick={() => handleOpenAuth('signup')}
              className="group px-8 py-4 rounded-lg font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleOpenAuth('login')}
              className="px-8 py-4 rounded-lg font-semibold backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h3>
          <p className="text-gray-400 text-lg">Everything you need to manage attendance efficiently</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Clock,
              title: 'Real-Time Check-In',
              description: 'One-click check-in and check-out with automatic status detection',
            },
            {
              icon: Users,
              title: 'Team Management',
              description: 'View and manage attendance across your entire team in real-time',
            },
            {
              icon: BarChart3,
              title: 'Advanced Analytics',
              description: 'Comprehensive reports and insights about attendance patterns',
            },
            {
              icon: Shield,
              title: 'Secure & Private',
              description: 'Enterprise-grade security with role-based access control',
            },
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Instant updates and responsive interface for seamless experience',
            },
            {
              icon: ArrowRight,
              title: 'Easy Export',
              description: 'Download reports in multiple formats for analysis and sharing',
            },
          ].map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 hover:border-white/40 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="backdrop-blur-md bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 border border-white/20 rounded-3xl p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Streamline Attendance?</h3>
          <p className="text-gray-300 text-lg mb-8">
            Join hundreds of teams already using AttendanceHub to manage their workforce
          </p>
          <button
            onClick={() => handleOpenAuth('signup')}
            className="px-8 py-4 rounded-lg font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            Get Started Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 backdrop-blur-md bg-white/5 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold">AttendanceHub</span>
            </div>
            <p className="text-gray-400 text-center md:text-right">
              © 2025 AttendanceHub. Built with precision for modern teams.
            </p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuth && (
        <AuthModal
          isOpen={showAuth}
          onClose={() => setShowAuth(false)}
          initialMode={authMode}
        />
      )}
    </div>
  );
}
