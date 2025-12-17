import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Heart, Users, Calendar, Star, Sparkles, Award, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Landing() {
  const events = [
    {
      id: 1,
      title: 'Women in Tech Summit',
      date: 'Dec 15, 2025',
      time: '2:00 PM',
      attendees: 234,
      category: 'Technology',
      color: 'from-pink-300/40 to-rose-300/40'
    },
    {
      id: 2,
      title: 'Creative Workshop',
      date: 'Dec 18, 2025',
      time: '10:00 AM',
      attendees: 156,
      category: 'Art & Design',
      color: 'from-purple-300/40 to-lavender-300/40'
    },
    {
      id: 3,
      title: 'Leadership Circle',
      date: 'Dec 22, 2025',
      time: '4:00 PM',
      attendees: 89,
      category: 'Business',
      color: 'from-peach-300/40 to-pink-300/40'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Entrepreneur',
      text: 'This community has transformed my career. The connections and support are invaluable.',
      image: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ5MDUyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Creative Director',
      text: 'A beautiful space where women uplift each other. Truly empowering!',
      image: 'https://images.unsplash.com/photo-1764173039197-efc6c758b2c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHNwZWFrZXJ8ZW58MXx8fHwxNzY0ODcyODMxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Lisa Chen',
      role: 'Tech Founder',
      text: 'The programs and events are thoughtfully curated. I love being part of this!',
      image: 'https://images.unsplash.com/photo-1764885449332-7eb941d53b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b21hbiUyMGNvbW11bml0eXxlbnwxfHx8fDE3NjQ5OTA1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 sm:pb-20">
        <div className="absolute inset-0 gradient-mesh opacity-60" />
        
        <div className="absolute inset-0 grain" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-block glass-card px-4 py-2 rounded-full mb-4 sm:mb-6">
              <span className="text-pink-500 flex items-center gap-2 text-sm sm:text-base">
                <Sparkles className="w-4 h-4" />
                Welcome to Blossom
              </span>
            </div>
            
            <h1 className="text-gradient mb-4 sm:mb-6 text-4xl sm:text-5xl lg:text-6xl">
              Where Women Bloom Together
            </h1>
            
            <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
              Join a vibrant community of inspiring women. Connect, learn, and grow through curated events, mentorship programs, and meaningful conversations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/register" className="w-full sm:w-auto">
                <motion.button
                  className="w-full sm:w-auto glass-card-strong px-6 sm:px-8 py-3 sm:py-4 rounded-full text-pink-500 flex items-center justify-center gap-2 floating-shadow hover:glow-pink transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join Our Community
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              
              <Link to="/events" className="w-full sm:w-auto">
                <motion.button
                  className="w-full sm:w-auto glass-card px-6 sm:px-8 py-3 sm:py-4 rounded-full text-gray-600 hover:text-pink-500 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Events
                </motion.button>
              </Link>
            </div>
            
            <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-8 sm:mt-12">
              <div className="glass-card p-3 sm:p-4 rounded-2xl sm:rounded-3xl text-center">
                <div className="text-pink-500 mb-1 sm:mb-2 text-lg sm:text-2xl font-semibold">5,000+</div>
                <p className="text-gray-600 text-xs sm:text-sm">Members</p>
              </div>
              <div className="glass-card p-3 sm:p-4 rounded-2xl sm:rounded-3xl text-center">
                <div className="text-purple-500 mb-1 sm:mb-2 text-lg sm:text-2xl font-semibold">200+</div>
                <p className="text-gray-600 text-xs sm:text-sm">Events</p>
              </div>
              <div className="glass-card p-3 sm:p-4 rounded-2xl sm:rounded-3xl text-center">
                <div className="text-rose-500 mb-1 sm:mb-2 text-lg sm:text-2xl font-semibold">50+</div>
                <p className="text-gray-600 text-xs sm:text-sm">Programs</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative petal-shape overflow-hidden floating-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1751574979098-9e676675b0b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1pbmluZSUyMGRyZWFteSUyMGlsbHVzdHJhdGlvbnxlbnwxfHx8fDE3NjQ5OTA1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Community"
                className="w-full h-[500px] xl:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent" />
            </div>
            
            <motion.div
              className="absolute -top-6 -right-6 glass-card p-4 sm:p-6 rounded-2xl sm:rounded-3xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-pink-400" fill="currentColor" />
            </motion.div>
            
            <motion.div
              className="absolute -bottom-6 -left-6 glass-card p-4 sm:p-6 rounded-2xl sm:rounded-3xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Star className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" fill="currentColor" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission Panels */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gradient mb-4">Our Mission</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Empowering women through connection, education, and collaboration
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'Connect',
                description: 'Build meaningful relationships with like-minded women from diverse backgrounds',
                color: 'pink'
              },
              {
                icon: Award,
                title: 'Learn',
                description: 'Access exclusive workshops, mentorship programs, and educational resources',
                color: 'purple'
              },
              {
                icon: TrendingUp,
                title: 'Grow',
                description: 'Advance your career and personal development with our supportive community',
                color: 'rose'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="glass-card-strong p-8 rounded-[3rem] organic-shape-1 hover:floating-shadow transition-all group"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-${item.color}-200 to-${item.color}-300 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-8 h-8 text-${item.color}-600`} />
                </div>
                <h3 className="mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Petal-Shaped Events Cards */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gradient mb-4">Upcoming Events</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover inspiring events designed to connect and empower
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group"
              >
                <Link to={`/event/${event.id}`}>
                  <div className="petal-shape glass-card-strong p-8 hover:floating-shadow transition-all">
                    <div className={`w-full h-48 rounded-3xl bg-gradient-to-br ${event.color} mb-6 flex items-center justify-center`}>
                      <Calendar className="w-16 h-16 text-white/80" />
                    </div>
                    
                    <div className="inline-block glass-card px-3 py-1 rounded-full mb-4">
                      <span className="text-pink-500 text-sm">{event.category}</span>
                    </div>
                    
                    <h4 className="mb-3 group-hover:text-pink-500 transition-colors">{event.title}</h4>
                    
                    <div className="flex items-center gap-4 text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">{event.attendees}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-pink-500">
                      <span className="text-sm">Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/events">
              <motion.button
                className="glass-card-strong px-8 py-4 rounded-full text-pink-500 hover:glow-pink transition-all"
                whileHover={{ scale: 1.05 }}
              >
                View All Events
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Cloud-like Testimonials */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gradient mb-4">What Our Members Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stories of growth, connection, and transformation
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="glass-card-strong p-8 rounded-[3rem] organic-shape-2 hover:floating-shadow transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h5 className="text-gray-800">{testimonial.name}</h5>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
                
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-current" style={{ color: 'var(--color-gold)' }} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curved Pastel Footer */}
      <footer className="relative mt-20">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent to-pink-100/50" style={{ borderRadius: '50% 50% 0 0 / 100% 100% 0 0' }} />
        
        <div className="bg-gradient-to-br from-pink-100/50 via-purple-100/50 to-rose-100/50 pt-32 pb-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-6 h-6 text-pink-400" />
                  <span className="text-gradient">Blossom</span>
                </div>
                <p className="text-gray-600">
                  Empowering women to bloom together through connection and community.
                </p>
              </div>
              
              <div>
                <h6 className="mb-4 text-gray-800">Community</h6>
                <div className="space-y-2">
                  <Link to="/events" className="block text-gray-600 hover:text-pink-500 transition-colors">Events</Link>
                  <Link to="/programs" className="block text-gray-600 hover:text-pink-500 transition-colors">Programs</Link>
                  <Link to="/forum" className="block text-gray-600 hover:text-pink-500 transition-colors">Forum</Link>
                </div>
              </div>
              
              <div>
                <h6 className="mb-4 text-gray-800">About</h6>
                <div className="space-y-2">
                  <Link to="/about" className="block text-gray-600 hover:text-pink-500 transition-colors">Our Story</Link>
                  <Link to="/about" className="block text-gray-600 hover:text-pink-500 transition-colors">Team</Link>
                  <Link to="/about" className="block text-gray-600 hover:text-pink-500 transition-colors">Mission</Link>
                </div>
              </div>
              
              <div>
                <h6 className="mb-4 text-gray-800">Connect</h6>
                <div className="space-y-2">
                  <a href="#" className="block text-gray-600 hover:text-pink-500 transition-colors">Instagram</a>
                  <a href="#" className="block text-gray-600 hover:text-pink-500 transition-colors">Twitter</a>
                  <a href="#" className="block text-gray-600 hover:text-pink-500 transition-colors">LinkedIn</a>
                </div>
              </div>
            </div>
            
            <div className="border-t border-pink-200 pt-8 text-center text-gray-600">
              <p>&copy; 2025 Blossom Community. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}