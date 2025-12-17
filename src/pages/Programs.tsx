import { motion } from 'motion/react';
import { Award, Users, BookOpen, Sparkles, Target, TrendingUp, Heart, Star } from 'lucide-react';

export function Programs() {
  const programs = [
    {
      id: 1,
      title: 'Leadership Development',
      description: 'Cultivate your leadership skills through workshops, coaching, and peer mentoring',
      duration: '12 weeks',
      level: 'Intermediate',
      participants: '150+',
      icon: Award,
      color: 'from-pink-300/40 to-rose-300/40'
    },
    {
      id: 2,
      title: 'Entrepreneurship Bootcamp',
      description: 'Launch and scale your business with expert guidance and community support',
      duration: '8 weeks',
      level: 'All Levels',
      participants: '200+',
      icon: TrendingUp,
      color: 'from-purple-300/40 to-lavender-300/40'
    },
    {
      id: 3,
      title: 'Tech Skills Academy',
      description: 'Learn in-demand technical skills from coding to data science',
      duration: '16 weeks',
      level: 'Beginner',
      participants: '180+',
      icon: BookOpen,
      color: 'from-peach-300/40 to-pink-300/40'
    },
    {
      id: 4,
      title: 'Mentorship Circle',
      description: 'Connect with experienced mentors who guide your personal and professional growth',
      duration: '6 months',
      level: 'All Levels',
      participants: '120+',
      icon: Users,
      color: 'from-rose-300/40 to-pink-300/40'
    },
    {
      id: 5,
      title: 'Creative Expression',
      description: 'Explore your creativity through art, writing, and design workshops',
      duration: '10 weeks',
      level: 'All Levels',
      participants: '90+',
      icon: Sparkles,
      color: 'from-lavender-300/40 to-purple-300/40'
    },
    {
      id: 6,
      title: 'Career Advancement',
      description: 'Strategic career planning, resume building, and interview preparation',
      duration: '6 weeks',
      level: 'Intermediate',
      participants: '140+',
      icon: Target,
      color: 'from-pink-300/40 to-peach-300/40'
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Supportive Community',
      description: 'Connect with like-minded women on similar journeys'
    },
    {
      icon: Award,
      title: 'Expert Instructors',
      description: 'Learn from industry leaders and successful entrepreneurs'
    },
    {
      icon: Star,
      title: 'Lifetime Access',
      description: 'Resources and community access beyond program completion'
    },
    {
      icon: Users,
      title: 'Networking',
      description: 'Build valuable connections for your personal and professional life'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-60" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-block glass-card px-4 py-2 rounded-full mb-6">
              <span className="text-pink-500 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Transformative Programs
              </span>
            </div>
            
            <h1 className="text-gradient mb-6">
              Invest in Your Growth
            </h1>
            
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Carefully curated programs designed to help you develop new skills, 
              advance your career, and achieve your goals with the support of a powerful community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Petal-Card Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="petal-shape glass-card-strong p-8 hover:floating-shadow transition-all h-full flex flex-col">
                  {/* Organic Icon Container */}
                  <div className={`w-full h-48 rounded-[2rem] bg-gradient-to-br ${program.color} mb-6 flex items-center justify-center organic-shape-1`}>
                    <program.icon className="w-20 h-20 text-white/80" />
                  </div>
                  
                  <div className="inline-block glass-card px-3 py-1 rounded-full mb-4 self-start">
                    <span className="text-pink-500 text-sm">{program.level}</span>
                  </div>
                  
                  <h4 className="mb-3 group-hover:text-pink-500 transition-colors">
                    {program.title}
                  </h4>
                  
                  <p className="text-gray-600 mb-6 flex-grow">
                    {program.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Duration</span>
                      <span className="text-gray-700">{program.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Participants</span>
                      <span className="text-gray-700">{program.participants}</span>
                    </div>
                  </div>
                  
                  <button className="w-full glass-card py-3 rounded-full text-pink-500 hover:glow-pink transition-all">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gradient mb-4">Program Benefits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              What you'll gain from joining our programs
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card-strong p-8 rounded-[2rem] text-center hover:floating-shadow transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-pink-500" />
                </div>
                <h5 className="mb-3">{benefit.title}</h5>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card-strong p-12 rounded-[3rem] text-center hover:floating-shadow transition-all relative overflow-hidden"
          >
            <div className="absolute inset-0 gradient-mesh opacity-30" />
            
            <div className="relative z-10">
              <Sparkles className="w-16 h-16 mx-auto mb-6 text-pink-400" />
              <h2 className="text-gradient mb-6">Ready to Transform?</h2>
              <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of women who have already started their journey with Blossom. 
                Your transformation begins here.
              </p>
              
              <div className="flex gap-4 justify-center">
                <button className="glass-card-strong px-8 py-4 rounded-full text-pink-500 hover:glow-pink transition-all">
                  Browse All Programs
                </button>
                <button className="glass-card px-8 py-4 rounded-full text-gray-600 hover:text-pink-500 transition-all">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
