import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, ArrowLeft, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ResetPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reset password for:', email);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
      <div className="max-w-5xl w-full mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card-strong p-12 rounded-[3rem] floating-shadow">
              {!isSubmitted ? (
                <>
                  <div className="mb-8">
                    <h2 className="text-gradient mb-3">Reset Password</h2>
                    <p className="text-gray-600">
                      Enter your email address and we'll send you instructions to reset your password
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-gray-700 mb-2">Email Address</label>
                      <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                        <Mail className="w-5 h-5 text-pink-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                          required
                        />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full glass-card-strong py-4 rounded-full text-pink-500 hover:glow-pink transition-all"
                    >
                      Send Reset Link
                    </motion.button>

                    <Link 
                      to="/login" 
                      className="flex items-center justify-center gap-2 text-gray-600 hover:text-pink-500 transition-colors mt-6"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Sign In
                    </Link>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center mx-auto mb-6">
                    <Mail className="w-10 h-10 text-pink-500" />
                  </div>
                  
                  <h3 className="text-gradient mb-4">Check Your Email</h3>
                  <p className="text-gray-600 mb-8">
                    We've sent password reset instructions to <strong>{email}</strong>
                  </p>
                  
                  <div className="glass-card p-6 rounded-2xl mb-6">
                    <p className="text-gray-600 text-sm">
                      Didn't receive the email? Check your spam folder or{' '}
                      <button 
                        onClick={() => setIsSubmitted(false)}
                        className="text-pink-500 hover:underline"
                      >
                        try again
                      </button>
                    </p>
                  </div>

                  <Link 
                    to="/login" 
                    className="flex items-center justify-center gap-2 text-gray-600 hover:text-pink-500 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Sign In
                  </Link>
                </motion.div>
              )}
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
              <div className="relative organic-shape-1 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1738669469820-259d9c7189bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmxvcmFsJTIwcGFzdGVsfGVufDF8fHx8MTc2NDk5MDU3MHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Reset Password"
                  className="w-full h-[600px] object-cover"
                />
              </div>
              
              <motion.div
                className="absolute top-8 right-8 glass-card p-6 rounded-3xl"
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles className="w-8 h-8 text-pink-400" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
