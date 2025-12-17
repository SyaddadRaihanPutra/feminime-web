import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Heart, Reply, TrendingUp, Sparkles, Users, Pin } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Forum() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Career', 'Wellness', 'Business', 'Tech', 'Creative', 'Life'];

  const threads = [
    {
      id: 1,
      title: 'How do you balance work and personal life?',
      author: 'Sarah M.',
      avatar: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ5MDUyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Life',
      replies: 24,
      likes: 56,
      time: '2h ago',
      isPinned: true,
      excerpt: 'I\'ve been struggling to find the right balance between my career goals and spending time with family...'
    },
    {
      id: 2,
      title: 'Starting a tech company - advice needed!',
      author: 'Emma R.',
      avatar: 'https://images.unsplash.com/photo-1764173039197-efc6c758b2c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHNwZWFrZXJ8ZW58MXx8fHwxNzY0ODcyODMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Business',
      replies: 18,
      likes: 42,
      time: '4h ago',
      isPinned: false,
      excerpt: 'I\'m in the early stages of launching my tech startup. Would love to hear from other founders...'
    },
    {
      id: 3,
      title: 'Best wellness practices for busy professionals',
      author: 'Lisa C.',
      avatar: 'https://images.unsplash.com/photo-1764885449332-7eb941d53b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b21hbiUyMGNvbW11bml0eXxlbnwxfHx8fDE3NjQ5OTA1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Wellness',
      replies: 31,
      likes: 78,
      time: '1d ago',
      isPinned: false,
      excerpt: 'Sharing my morning routine that has completely transformed how I show up each day...'
    },
    {
      id: 4,
      title: 'Transitioning careers at 35 - your experiences?',
      author: 'Maya P.',
      avatar: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ5MDUyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Career',
      replies: 15,
      likes: 34,
      time: '1d ago',
      isPinned: false,
      excerpt: 'After 10 years in finance, I\'m making a pivot to UX design. Anyone else made a big change?'
    },
    {
      id: 5,
      title: 'Creative side hustles that worked for you',
      author: 'Sophia K.',
      avatar: 'https://images.unsplash.com/photo-1764173039197-efc6c758b2c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHNwZWFrZXJ8ZW58MXx8fHwxNzY0ODcyODMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Creative',
      replies: 22,
      likes: 51,
      time: '2d ago',
      isPinned: false,
      excerpt: 'I started selling my art online and it\'s been amazing! Here\'s what I learned...'
    }
  ];

  const popularTopics = [
    { name: 'Career Growth', count: 156, color: 'pink' },
    { name: 'Entrepreneurship', count: 134, color: 'purple' },
    { name: 'Work-Life Balance', count: 98, color: 'rose' },
    { name: 'Mental Health', count: 87, color: 'lavender' }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-gradient mb-4">Community Forum</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Share experiences, ask questions, and connect with our vibrant community
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Category Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full transition-all ${
                    selectedCategory === category
                      ? 'glass-card-strong text-pink-500 glow-pink'
                      : 'glass-card text-gray-600 hover:text-pink-500'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>

            {/* New Thread Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full glass-card-strong p-6 rounded-3xl mb-8 text-left hover:glow-pink transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-pink-500" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 group-hover:text-pink-500 transition-colors">
                    Start a new discussion...
                  </p>
                </div>
                <div className="glass-card px-6 py-2 rounded-full text-pink-500">
                  Create Post
                </div>
              </div>
            </motion.button>

            {/* Bubble-Style Thread Cards */}
            <div className="space-y-6">
              {threads.map((thread, index) => (
                <motion.div
                  key={thread.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="glass-card-strong rounded-[2rem] p-8 hover:floating-shadow transition-all group"
                >
                  {thread.isPinned && (
                    <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-4">
                      <Pin className="w-4 h-4 text-pink-500" />
                      <span className="text-pink-500 text-sm">Pinned</span>
                    </div>
                  )}
                  
                  <div className="flex items-start gap-4 mb-4">
                    <ImageWithFallback
                      src={thread.avatar}
                      alt={thread.author}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h5 className="group-hover:text-pink-500 transition-colors">
                          {thread.title}
                        </h5>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-gray-600 text-sm">{thread.author}</span>
                        <div className="glass-card px-3 py-1 rounded-full">
                          <span className="text-pink-500 text-xs">{thread.category}</span>
                        </div>
                        <span className="text-gray-400 text-sm">{thread.time}</span>
                      </div>
                      
                      <p className="text-gray-600 mb-4">
                        {thread.excerpt}
                      </p>
                      
                      <div className="flex items-center gap-6">
                        <button className="flex items-center gap-2 text-gray-600 hover:text-pink-500 transition-colors">
                          <Reply className="w-4 h-4" />
                          <span className="text-sm">{thread.replies} replies</span>
                        </button>
                        
                        <button className="flex items-center gap-2 text-gray-600 hover:text-pink-500 transition-colors">
                          <Heart className="w-4 h-4" />
                          <span className="text-sm">{thread.likes} likes</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Pastel Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card-strong p-8 rounded-[2rem] organic-shape-1"
            >
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-pink-400" />
                <h5>Trending Topics</h5>
              </div>
              
              <div className="space-y-4">
                {popularTopics.map((topic, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="w-full glass-card p-4 rounded-2xl text-left hover:glow-pink transition-all group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-700 group-hover:text-pink-500 transition-colors">
                        {topic.name}
                      </span>
                      <MessageCircle className={`w-4 h-4 text-${topic.color}-400`} />
                    </div>
                    <p className="text-gray-500 text-sm">{topic.count} discussions</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Community Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="glass-card-strong p-8 rounded-[2rem]"
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-6 h-6 text-purple-400" />
                <h5>Community</h5>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Active Members</span>
                  <span className="text-pink-500">2,345</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Threads</span>
                  <span className="text-purple-500">4,567</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Online Now</span>
                  <span className="text-rose-500">234</span>
                </div>
              </div>
            </motion.div>

            {/* Community Guidelines */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="glass-card-strong p-8 rounded-[2rem] organic-shape-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-pink-400" />
                <h5>Guidelines</h5>
              </div>
              
              <ul className="space-y-3 text-gray-600 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">•</span>
                  <span>Be kind and respectful</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  <span>Share knowledge generously</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-400">•</span>
                  <span>Support fellow members</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400">•</span>
                  <span>Keep discussions constructive</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
