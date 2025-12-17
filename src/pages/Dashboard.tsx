import { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Calendar, Users, Award, TrendingUp, Heart, MessageCircle, BookOpen, Settings, Bell, LogOut } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const activityData = [
    { month: 'Jul', events: 4, connections: 12 },
    { month: 'Aug', events: 6, connections: 18 },
    { month: 'Sep', events: 8, connections: 24 },
    { month: 'Oct', events: 5, connections: 15 },
    { month: 'Nov', events: 10, connections: 30 },
    { month: 'Dec', events: 12, connections: 35 }
  ];

  const upcomingEvents = [
    { title: 'Women in Tech Summit', date: 'Dec 15, 2025', status: 'Registered' },
    { title: 'Creative Workshop', date: 'Dec 18, 2025', status: 'Registered' },
    { title: 'Leadership Circle', date: 'Dec 22, 2025', status: 'Waitlist' }
  ];

  const recentActivity = [
    { action: 'Registered for Women in Tech Summit', time: '2 hours ago', icon: Calendar },
    { action: 'Connected with Sarah Mitchell', time: '1 day ago', icon: Users },
    { action: 'Completed Leadership Program', time: '3 days ago', icon: Award },
    { action: 'Posted in Career Forum', time: '5 days ago', icon: MessageCircle }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-8">
          {/* Curved Pastel Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-64 flex-shrink-0"
          >
            <div className="glass-card-strong rounded-[2rem] p-6 sticky top-24">
              {/* Profile Section */}
              <div className="text-center mb-8 pb-6 border-b border-gray-200">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ5MDUyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h5 className="mb-1">Sarah Mitchell</h5>
                <p className="text-gray-500 text-sm">Member since 2024</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2 mb-8">
                {[
                  { id: 'overview', label: 'Overview', icon: TrendingUp },
                  { id: 'events', label: 'My Events', icon: Calendar },
                  { id: 'connections', label: 'Connections', icon: Users },
                  { id: 'programs', label: 'Programs', icon: BookOpen },
                  { id: 'saved', label: 'Saved', icon: Heart }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                      activeTab === item.id
                        ? 'glass-card-strong text-pink-500 glow-pink'
                        : 'text-gray-600 hover:glass-card hover:text-pink-500'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                ))}
                <Link 
                  to="/certificates"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-600 hover:glass-card hover:text-pink-500 transition-all"
                >
                  <Award className="w-5 h-5" />
                  <span className="text-sm">Certificates</span>
                </Link>
              </nav>

              {/* Settings */}
              <div className="space-y-2 pt-6 border-t border-gray-200">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-600 hover:glass-card hover:text-pink-500 transition-all">
                  <Settings className="w-5 h-5" />
                  <span className="text-sm">Settings</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-600 hover:glass-card hover:text-pink-500 transition-all">
                  <Bell className="w-5 h-5" />
                  <span className="text-sm">Notifications</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-600 hover:glass-card hover:text-rose-500 transition-all">
                  <LogOut className="w-5 h-5" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h2 className="text-gradient mb-2">Welcome back, Sarah!</h2>
              <p className="text-gray-600">Here's what's happening in your Blossom journey</p>
            </motion.div>

            {/* Floating Analytics Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-4 gap-6 mb-8"
            >
              {[
                { label: 'Events Attended', value: '24', icon: Calendar, color: 'pink', change: '+12%' },
                { label: 'Connections', value: '156', icon: Users, color: 'purple', change: '+8%' },
                { label: 'Programs', value: '5', icon: Award, color: 'rose', change: '+2' },
                { label: 'Forum Posts', value: '42', icon: MessageCircle, color: 'lavender', change: '+15%' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="glass-card-strong p-6 rounded-[1.5rem] hover:floating-shadow transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                    <span className="text-green-500 text-sm">{stat.change}</span>
                  </div>
                  <div className="text-gradient text-2xl mb-1">{stat.value}</div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Soft Graphs */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card-strong p-8 rounded-[2rem]"
              >
                <h4 className="mb-6">Activity Overview</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'rgba(255, 255, 255, 0.9)', 
                        border: 'none',
                        borderRadius: '1rem',
                        boxShadow: '0 8px 32px rgba(255, 182, 193, 0.2)'
                      }} 
                    />
                    <Bar dataKey="events" fill="url(#colorEvents)" radius={[10, 10, 0, 0]} />
                    <defs>
                      <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF6B9D" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="#C7B8EA" stopOpacity={0.6} />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass-card-strong p-8 rounded-[2rem]"
              >
                <h4 className="mb-6">Connection Growth</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'rgba(255, 255, 255, 0.9)', 
                        border: 'none',
                        borderRadius: '1rem',
                        boxShadow: '0 8px 32px rgba(199, 184, 234, 0.2)'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="connections" 
                      stroke="#C7B8EA" 
                      strokeWidth={3}
                      dot={{ fill: '#C7B8EA', strokeWidth: 2, r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            </div>

            {/* Upcoming Events & Recent Activity */}
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="glass-card-strong p-8 rounded-[2rem]"
              >
                <h4 className="mb-6">Upcoming Events</h4>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="glass-card p-4 rounded-2xl flex items-center justify-between hover:glow-pink transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-pink-500" />
                        </div>
                        <div>
                          <h6 className="text-sm mb-1">{event.title}</h6>
                          <p className="text-gray-500 text-xs">{event.date}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs ${
                        event.status === 'Registered' 
                          ? 'bg-pink-100 text-pink-600' 
                          : 'bg-purple-100 text-purple-600'
                      }`}>
                        {event.status}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="glass-card-strong p-8 rounded-[2rem]"
              >
                <h4 className="mb-6">Recent Activity</h4>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center flex-shrink-0">
                        <activity.icon className="w-5 h-5 text-pink-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 text-sm mb-1">{activity.action}</p>
                        <p className="text-gray-400 text-xs">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}