import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Calendar, Users, MapPin, Filter, X } from 'lucide-react';

export function Events() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  
  const categories = ['All', 'Technology', 'Business', 'Art & Design', 'Wellness', 'Networking', 'Leadership'];
  
  const events = [
    {
      id: 1,
      title: 'Women in Tech Summit 2025',
      date: 'Dec 15, 2025',
      time: '2:00 PM - 6:00 PM',
      location: 'Virtual',
      attendees: 234,
      category: 'Technology',
      status: 'Featured',
      color: 'from-pink-300/40 to-rose-300/40'
    },
    {
      id: 2,
      title: 'Creative Design Workshop',
      date: 'Dec 18, 2025',
      time: '10:00 AM - 1:00 PM',
      location: 'New York, NY',
      attendees: 156,
      category: 'Art & Design',
      status: 'Popular',
      color: 'from-purple-300/40 to-lavender-300/40'
    },
    {
      id: 3,
      title: 'Leadership Circle Meetup',
      date: 'Dec 22, 2025',
      time: '4:00 PM - 7:00 PM',
      location: 'San Francisco, CA',
      attendees: 89,
      category: 'Leadership',
      status: 'New',
      color: 'from-peach-300/40 to-pink-300/40'
    },
    {
      id: 4,
      title: 'Wellness & Mindfulness Retreat',
      date: 'Jan 5, 2026',
      time: '9:00 AM - 5:00 PM',
      location: 'Los Angeles, CA',
      attendees: 112,
      category: 'Wellness',
      status: 'Featured',
      color: 'from-rose-300/40 to-pink-300/40'
    },
    {
      id: 5,
      title: 'Business Networking Brunch',
      date: 'Jan 8, 2026',
      time: '11:00 AM - 2:00 PM',
      location: 'Chicago, IL',
      attendees: 198,
      category: 'Networking',
      status: 'Popular',
      color: 'from-lavender-300/40 to-purple-300/40'
    },
    {
      id: 6,
      title: 'Entrepreneurship Masterclass',
      date: 'Jan 12, 2026',
      time: '3:00 PM - 6:00 PM',
      location: 'Virtual',
      attendees: 267,
      category: 'Business',
      status: 'Featured',
      color: 'from-pink-300/40 to-peach-300/40'
    }
  ];

  const toggleFilter = (filter: string) => {
    if (filter === 'All') {
      setSelectedFilters([]);
    } else {
      setSelectedFilters(prev =>
        prev.includes(filter)
          ? prev.filter(f => f !== filter)
          : [...prev, filter]
      );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Featured':
        return 'bg-gradient-to-r from-pink-400 to-rose-400';
      case 'Popular':
        return 'bg-gradient-to-r from-purple-400 to-lavender-400';
      case 'New':
        return 'bg-gradient-to-r from-peach-400 to-pink-400';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block glass-card px-4 py-2 rounded-full mb-6">
            <span className="text-pink-500 flex items-center gap-2 text-sm sm:text-base">
              <Calendar className="w-4 h-4" />
              Discover Events
            </span>
          </div>
          
          <h1 className="text-gradient mb-4 text-3xl sm:text-4xl lg:text-5xl">
            Upcoming Events
          </h1>
          
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Join inspiring events designed to empower, educate, and connect
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          {/* Search Bar */}
          <div className="glass-card-strong p-4 sm:p-6 rounded-3xl mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 sm:py-4 bg-white/50 rounded-full border border-pink-200 focus:outline-none focus:border-pink-400 transition-colors text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="glass-card-strong p-4 sm:p-6 rounded-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Filter className="w-5 h-5 text-pink-400" />
              <h3 className="text-gray-800 text-base sm:text-lg">Filter by Category</h3>
            </div>
            
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    if (category === 'All') {
                      setSelectedFilters([]);
                    } else {
                      setSelectedFilters(prev =>
                        prev.includes(category)
                          ? prev.filter(c => c !== category)
                          : [...prev, category]
                      );
                    }
                  }}
                  className={`px-4 sm:px-6 py-2 rounded-full transition-all text-xs sm:text-sm ${
                    (category === 'All' && selectedFilters.length === 0) || selectedFilters.includes(category)
                      ? 'glass-card-strong text-pink-500 glow-pink'
                      : 'glass-card text-gray-600 hover:text-pink-400'
                  }`}
                >
                  {category}
                  {selectedFilters.includes(category) && (
                    <X className="inline-block w-3 h-3 ml-2" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Wavy-Edge Event Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="group"
            >
              <Link to={`/event/${event.id}`}>
                <div className="glass-card-strong rounded-[2.5rem] overflow-hidden hover:floating-shadow transition-all">
                  {/* Wavy Top Edge with Color */}
                  <div className={`h-48 bg-gradient-to-br ${event.color} relative flex items-center justify-center`}>
                    <Calendar className="w-16 h-16 text-white/80" />
                    
                    {/* Wavy Bottom Edge */}
                    <div className="absolute bottom-0 left-0 right-0">
                      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12">
                        <path
                          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                          className="fill-white/90"
                        />
                      </svg>
                    </div>
                    
                    {/* Pastel Glowing Badge */}
                    <div className={`absolute top-4 right-4 ${getStatusColor(event.status)} text-white px-4 py-1 rounded-full text-sm glow-pink`}>
                      {event.status}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="inline-block glass-card px-3 py-1 rounded-full mb-3">
                      <span className="text-pink-500 text-sm">{event.category}</span>
                    </div>
                    
                    <h4 className="mb-4 group-hover:text-pink-500 transition-colors">
                      {event.title}
                    </h4>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-pink-400" />
                        <span className="text-sm">{event.date}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 text-purple-400" />
                        <span className="text-sm">{event.location}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4 text-rose-400" />
                        <span className="text-sm">{event.attendees} attending</span>
                      </div>
                    </div>
                    
                    <button className="w-full glass-card py-3 rounded-full text-pink-500 hover:glow-pink transition-all">
                      View Details
                    </button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Circular Pagination */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            className="glass-card w-12 h-12 rounded-full flex items-center justify-center text-gray-600 hover:text-pink-500 hover:glow-pink transition-all"
          >
            {'<'}
          </button>
          
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentPage === page
                  ? 'glass-card-strong text-pink-500 glow-pink'
                  : 'glass-card text-gray-600 hover:text-pink-500'
              }`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(5, prev + 1))}
            className="glass-card w-12 h-12 rounded-full flex items-center justify-center text-gray-600 hover:text-pink-500 hover:glow-pink transition-all"
          >
            {'>'}
          </button>
        </motion.div>
      </div>
    </div>
  );
}