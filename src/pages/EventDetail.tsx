import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, MapPin, Users, Clock, Heart, Share2, Sparkles, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function EventDetail() {
  const { id } = useParams();

  const speakers = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Keynote Speaker',
      image: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ5MDUyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Tech entrepreneur and advocate for women in STEM'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Panel Moderator',
      image: 'https://images.unsplash.com/photo-1764173039197-efc6c758b2c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHNwZWFrZXJ8ZW58MXx8fHwxNzY0ODcyODMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Award-winning designer and creative director'
    },
    {
      name: 'Lisa Chen',
      role: 'Workshop Leader',
      image: 'https://images.unsplash.com/photo-1764885449332-7eb941d53b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b21hbiUyMGNvbW11bml0eXxlbnwxfHx8fDE3NjQ5OTA1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Community builder and innovation strategist'
    }
  ];

  const agenda = [
    { time: '2:00 PM', title: 'Registration & Welcome', description: 'Check-in and networking' },
    { time: '2:30 PM', title: 'Opening Keynote', description: 'The Future of Women in Tech - Dr. Sarah Mitchell' },
    { time: '3:30 PM', title: 'Panel Discussion', description: 'Breaking Barriers: Stories from the Field' },
    { time: '4:30 PM', title: 'Networking Break', description: 'Connect with fellow attendees' },
    { time: '5:00 PM', title: 'Interactive Workshop', description: 'Building Your Personal Brand' },
    { time: '6:00 PM', title: 'Closing Remarks', description: 'Wrap-up and next steps' }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Immersive Curved Header */}
      <section className="relative h-[500px] overflow-hidden mb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-300/40 via-purple-300/40 to-rose-300/40" />
        <div className="absolute inset-0 gradient-mesh opacity-60" />
        
        {/* Curved Bottom Edge */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-24">
            <path
              d="M0,0 C300,120 900,120 1200,0 L1200,120 L0,120 Z"
              className="fill-rose-50"
            />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-block glass-card px-4 py-2 rounded-full mb-6">
              <span className="text-pink-500 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Featured Event
              </span>
            </div>
            
            <h1 className="text-white mb-6 drop-shadow-lg">
              Women in Tech Summit 2025
            </h1>
            
            <div className="flex flex-wrap gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>December 15, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>2:00 PM - 6:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>Virtual Event</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>234 attending</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card-strong p-8 rounded-[2rem]"
            >
              <h3 className="mb-6">About This Event</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Join us for an inspiring day celebrating women in technology. This summit brings together 
                industry leaders, innovators, and changemakers to share insights, experiences, and strategies 
                for success in the tech industry.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Whether you're just starting your tech career or you're a seasoned professional, this event 
                offers valuable networking opportunities, practical workshops, and inspiring conversations 
                that will help you advance your career and connect with a supportive community.
              </p>
              <p className="text-gray-600 leading-relaxed">
                You'll leave with actionable insights, new connections, and renewed motivation to pursue 
                your goals in technology.
              </p>
            </motion.div>

            {/* Speaker Circles */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="mb-8">Featured Speakers</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {speakers.map((speaker, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card-strong p-6 rounded-[2rem] text-center hover:floating-shadow transition-all"
                  >
                    <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-4 border-white/50">
                      <ImageWithFallback
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h5 className="mb-2">{speaker.name}</h5>
                    <p className="text-pink-500 text-sm mb-3">{speaker.role}</p>
                    <p className="text-gray-600 text-sm">{speaker.bio}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Agenda */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card-strong p-8 rounded-[2rem]"
            >
              <h3 className="mb-8">Event Agenda</h3>
              <div className="space-y-6">
                {agenda.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="glass-card px-4 py-2 rounded-full h-fit">
                      <span className="text-pink-500">{item.time}</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="mb-2">{item.title}</h5>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Glossy Pastel CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card-strong p-8 rounded-[2rem] floating-shadow sticky top-24"
            >
              <div className="mb-6">
                <div className="text-gray-600 mb-2">Price</div>
                <div className="text-gradient text-3xl">Free</div>
              </div>

              <Link to="/payment-detail">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full glass-card-strong py-4 rounded-full text-pink-500 hover:glow-pink transition-all flex items-center justify-center gap-2 mb-4"
                >
                  Register Now
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>

              <div className="flex gap-3 mb-6">
                <button className="flex-1 glass-card py-3 rounded-full text-gray-600 hover:text-pink-500 transition-all flex items-center justify-center gap-2">
                  <Heart className="w-4 h-4" />
                  Save
                </button>
                <button className="flex-1 glass-card py-3 rounded-full text-gray-600 hover:text-purple-500 transition-all flex items-center justify-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>

              <div className="space-y-4 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Capacity</span>
                  <span className="text-gray-700">500 spots</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Registered</span>
                  <span className="text-pink-500">234 people</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-pink-400 to-purple-400 h-2 rounded-full" style={{ width: '47%' }} />
                </div>
                <p className="text-gray-500 text-sm text-center">47% filled</p>
              </div>
            </motion.div>

            {/* Event Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card-strong p-6 rounded-[2rem]"
            >
              <h5 className="mb-4">Event Details</h5>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-700">December 15, 2025</p>
                    <p className="text-gray-500">2:00 PM - 6:00 PM PST</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-700">Virtual Event</p>
                    <p className="text-gray-500">Link sent upon registration</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-700">Open to all</p>
                    <p className="text-gray-500">Women in tech and allies</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
