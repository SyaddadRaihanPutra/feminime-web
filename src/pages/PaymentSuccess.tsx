import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, Calendar, Download, Share2, ArrowRight, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PaymentSuccess() {
  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
      <div className="max-w-5xl w-full mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card-strong p-12 rounded-[3rem] text-center floating-shadow">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-16 h-16 text-pink-500" />
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-gradient mb-4"
              >
                Registration Confirmed!
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-gray-600 mb-8"
              >
                You're all set for the Women in Tech Summit. We've sent a confirmation email with all the details.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="glass-card p-6 rounded-2xl mb-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-300/40 to-rose-300/40 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-8 h-8 text-white/80" />
                  </div>
                  <div className="text-left flex-1">
                    <h5 className="mb-2">Women in Tech Summit</h5>
                    <p className="text-gray-600 text-sm mb-1">December 15, 2025</p>
                    <p className="text-gray-600 text-sm">2:00 PM - 6:00 PM PST</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="space-y-4"
              >
                <div className="flex gap-4">
                  <button className="flex-1 glass-card py-3 rounded-full text-gray-600 hover:text-pink-500 transition-all flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Download Ticket
                  </button>
                  <button className="flex-1 glass-card py-3 rounded-full text-gray-600 hover:text-purple-500 transition-all flex items-center justify-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share Event
                  </button>
                </div>

                <Link to="/events">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full glass-card-strong py-4 rounded-full text-pink-500 hover:glow-pink transition-all flex items-center justify-center gap-2"
                  >
                    Explore More Events
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Iridescent Success Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative"
          >
            <div className="absolute inset-0 gradient-mesh opacity-60 rounded-[3rem] blur-2xl" />
            
            <div className="relative organic-shape-1 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1643537243683-a61ba2e77cf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZWxlYnJhdGlvbiUyMHN1Y2Nlc3MlMjBjb25mZXR0aXxlbnwxfHx8fDE3NjQ5MjQ0MDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Success"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/30 to-transparent" />
            </div>

            {/* Floating Success Elements */}
            <motion.div
              className="absolute top-8 right-8 glass-card p-6 rounded-3xl"
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Sparkles className="w-8 h-8 text-pink-400" />
            </motion.div>

            <motion.div
              className="absolute bottom-12 left-8 glass-card p-6 rounded-3xl"
              animate={{ 
                y: [0, 15, 0],
                rotate: [0, -5, 0]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <CheckCircle className="w-8 h-8 text-purple-400" />
            </motion.div>
          </motion.div>
        </div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12"
        >
          <div className="glass-card-strong p-8 rounded-[2.5rem]">
            <h3 className="mb-6 text-center">What Happens Next?</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 flex items-center justify-center mx-auto mb-4">
                  <span className="text-pink-500">1</span>
                </div>
                <h5 className="mb-2 text-sm">Check Your Email</h5>
                <p className="text-gray-600 text-sm">
                  You'll receive a confirmation email with event details and access link
                </p>
              </div>

              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-200 to-lavender-200 flex items-center justify-center mx-auto mb-4">
                  <span className="text-purple-500">2</span>
                </div>
                <h5 className="mb-2 text-sm">Add to Calendar</h5>
                <p className="text-gray-600 text-sm">
                  Save the date and set a reminder so you don't miss out
                </p>
              </div>

              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-200 to-pink-200 flex items-center justify-center mx-auto mb-4">
                  <span className="text-rose-500">3</span>
                </div>
                <h5 className="mb-2 text-sm">Join the Event</h5>
                <p className="text-gray-600 text-sm">
                  Use the link in your email to join the event on the day
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
