import { motion } from 'motion/react';
import { Heart, Target, Award, Users, Sparkles, Star } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ5MDUyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Passionate about building communities that empower women'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1764173039197-efc6c758b2c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHNwZWFrZXJ8ZW58MXx8fHwxNzY0ODcyODMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Designer and storyteller with a love for beautiful experiences'
    },
    {
      name: 'Lisa Chen',
      role: 'Community Manager',
      image: 'https://images.unsplash.com/photo-1764885449332-7eb941d53b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b21hbiUyMGNvbW11bml0eXxlbnwxfHx8fDE3NjQ5OTA1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Connecting people and creating meaningful relationships'
    },
    {
      name: 'Maya Patel',
      role: 'Head of Programs',
      image: 'https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ5MDUyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Curating transformative learning experiences'
    }
  ];

  const timeline = [
    {
      year: '2020',
      title: 'The Beginning',
      description: 'Blossom was founded with a vision to create a supportive space for women to connect and grow',
      icon: Sparkles
    },
    {
      year: '2021',
      title: 'Growing Strong',
      description: 'Reached 1,000 members and launched our first mentorship program',
      icon: Users
    },
    {
      year: '2022',
      title: 'Expanding Horizons',
      description: 'Hosted 50+ events across the country and went international',
      icon: Award
    },
    {
      year: '2023',
      title: 'Community Impact',
      description: 'Launched scholarship program and partnered with leading organizations',
      icon: Heart
    },
    {
      year: '2024',
      title: 'Innovation & Growth',
      description: 'Introduced digital programs reaching women in 30+ countries',
      icon: Star
    },
    {
      year: '2025',
      title: 'Today & Beyond',
      description: '5,000+ members strong and continuing to bloom together',
      icon: Target
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section with Floral Mesh Background */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-60" />
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1738669469820-259d9c7189bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmxvcmFsJTIwcGFzdGVsfGVufDF8fHx8MTc2NDk5MDU3MHww&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.1
        }} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-block glass-card px-4 py-2 rounded-full mb-6">
              <span className="text-pink-500 flex items-center gap-2">
                <Heart className="w-4 h-4" fill="currentColor" />
                Our Story
              </span>
            </div>
            
            <h1 className="text-gradient mb-6 max-w-4xl mx-auto">
              A Community Where Women Bloom
            </h1>
            
            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Blossom started with a simple belief: when women support each other, incredible things happen. 
              We've grown into a vibrant community of changemakers, creators, and leaders who lift each other up.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Editorial Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '5,000+', label: 'Active Members', icon: Users, color: 'pink' },
              { number: '200+', label: 'Events Hosted', icon: Award, color: 'purple' },
              { number: '50+', label: 'Programs', icon: Target, color: 'rose' },
              { number: '30+', label: 'Countries', icon: Sparkles, color: 'peach' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card-strong p-8 rounded-3xl text-center hover:floating-shadow transition-all"
              >
                <stat.icon className={`w-12 h-12 mx-auto mb-4 text-${stat.color}-400`} />
                <div className="text-gradient mb-2">{stat.number}</div>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gradient mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The passionate women behind Blossom, dedicated to creating meaningful connections
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="glass-card-strong rounded-[2rem] p-6 hover:floating-shadow transition-all">
                  <div className="relative mb-6">
                    <div className="w-full aspect-square rounded-3xl overflow-hidden">
                      <ImageWithFallback
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-card px-4 py-2 rounded-full">
                      <Heart className="w-5 h-5 text-pink-400" fill="currentColor" />
                    </div>
                  </div>
                  
                  <h5 className="text-center mb-2 mt-2">{member.name}</h5>
                  <p className="text-pink-500 text-center text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 text-center text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Elegant Timeline */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-mesh opacity-40" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gradient mb-4">Our Journey</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From a small idea to a thriving global community
            </p>
          </motion.div>
          
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className="flex-1 glass-card-strong p-8 rounded-[2rem] organic-shape-1 hover:floating-shadow transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="glass-card w-12 h-12 rounded-full flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-pink-400" />
                    </div>
                    <div className="text-gradient text-2xl">{item.year}</div>
                  </div>
                  <h4 className="mb-3">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex-shrink-0 glow-pink" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card-strong p-12 rounded-[3rem] text-center hover:floating-shadow transition-all"
          >
            <Target className="w-16 h-16 mx-auto mb-6 text-pink-400" />
            <h2 className="text-gradient mb-6">Our Mission</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              We exist to create a world where every woman has access to the support, resources, 
              and connections she needs to thrive. Through our community, we're building a future 
              where women's voices are heard, their talents are celebrated, and their dreams become reality.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="glass-card px-6 py-3 rounded-full">
                <span className="text-pink-500">Empower</span>
              </div>
              <div className="glass-card px-6 py-3 rounded-full">
                <span className="text-purple-500">Connect</span>
              </div>
              <div className="glass-card px-6 py-3 rounded-full">
                <span className="text-rose-500">Inspire</span>
              </div>
              <div className="glass-card px-6 py-3 rounded-full">
                <span className="text-pink-500">Transform</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
