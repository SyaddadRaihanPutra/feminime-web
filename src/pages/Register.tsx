import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, User, Sparkles, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Register attempt:', formData);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
      <div className="max-w-6xl w-full mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Registration Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card-strong p-12 rounded-[3rem] floating-shadow">
              <div className="mb-8">
                <h2 className="text-gradient mb-3">Join Blossom</h2>
                <p className="text-gray-600">
                  Create your account and start blooming with our community
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Full Name</label>
                  <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                    <User className="w-5 h-5 text-pink-400" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Email Address</label>
                  <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                    <Mail className="w-5 h-5 text-pink-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Password</label>
                  <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                    <Lock className="w-5 h-5 text-pink-400" />
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="••••••••"
                      className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Confirm Password</label>
                  <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                    <Lock className="w-5 h-5 text-pink-400" />
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      placeholder="••••••••"
                      className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                      required
                    />
                  </div>
                </div>

                <label className="flex items-start gap-3 text-gray-600 cursor-pointer">
                  <input type="checkbox" className="mt-1 rounded accent-pink-500" required />
                  <span className="text-sm">
                    I agree to the{' '}
                    <a href="#" className="text-pink-500 hover:underline">Terms of Service</a>
                    {' '}and{' '}
                    <a href="#" className="text-pink-500 hover:underline">Privacy Policy</a>
                  </span>
                </label>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full glass-card-strong py-4 rounded-full text-pink-500 hover:glow-pink transition-all flex items-center justify-center gap-2"
                >
                  Create Account
                  <ArrowRight className="w-5 h-5" />
                </motion.button>

                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white/80 text-gray-500">Or sign up with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    className="glass-card py-3 rounded-full text-gray-600 hover:text-pink-500 transition-all"
                  >
                    Google
                  </button>
                  <button
                    type="button"
                    className="glass-card py-3 rounded-full text-gray-600 hover:text-pink-500 transition-all"
                  >
                    LinkedIn
                  </button>
                </div>

                <p className="text-center text-gray-600 mt-8">
                  Already have an account?{' '}
                  <Link to="/login" className="text-pink-500 hover:underline">
                    Sign In
                  </Link>
                </p>
              </form>
            </div>
          </motion.div>

          {/* Right Side - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden md:block"
          >
            <div className="relative">
              <div className="absolute inset-0 gradient-mesh opacity-60 rounded-[3rem]" />
              <div className="relative organic-shape-2 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1764885449332-7eb941d53b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b21hbiUyMGNvbW11bml0eXxlbnwxfHx8fDE3NjQ5OTA1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Join Community"
                  className="w-full h-[700px] object-cover"
                />
              </div>
              
              <motion.div
                className="absolute bottom-8 left-8 glass-card p-6 rounded-3xl max-w-xs"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Sparkles className="w-8 h-8 text-pink-400 mb-3" />
                <p className="text-gray-700">
                  Join 5,000+ women who are growing together
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
