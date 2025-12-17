import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Calendar, Users, BookOpen, MessageCircle, User, LayoutDashboard, Award, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;
  
  const navLinks = [
    { path: '/', label: 'Home', icon: Sparkles },
    { path: '/events', label: 'Events', icon: Calendar },
    { path: '/programs', label: 'Programs', icon: BookOpen },
    { path: '/about', label: 'About', icon: Users },
    { path: '/forum', label: 'Forum', icon: MessageCircle },
    { path: '/certificates', label: 'Certificates', icon: Award },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-pink-400" />
            <span className="text-gradient text-lg sm:text-xl">Blossom</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 transition-all text-sm xl:text-base ${
                  isActive(link.path) ? 'text-pink-500' : 'text-gray-600 hover:text-pink-400'
                }`}
              >
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            ))}
            
            <Link 
              to="/login" 
              className="glass-card px-4 xl:px-6 py-2 rounded-full flex items-center gap-2 text-pink-500 hover:glow-pink transition-all text-sm xl:text-base"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden glass-card p-2 rounded-full text-pink-500"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                  isActive(link.path)
                    ? 'glass-card-strong text-pink-500'
                    : 'text-gray-600 hover:glass-card hover:text-pink-400'
                }`}
              >
                <link.icon className="w-5 h-5" />
                <span>{link.label}</span>
              </Link>
            ))}
            
            <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl glass-card-strong text-pink-500 mt-4"
            >
              <User className="w-5 h-5" />
              <span>Sign In</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}