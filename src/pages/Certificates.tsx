import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Download, Share2, CheckCircle, Calendar, Sparkles, Star, Trophy } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState<number | null>(null);

  const certificates = [
    {
      id: 1,
      title: 'Leadership Development Program',
      organization: 'Blossom Community',
      completedDate: 'November 15, 2024',
      issueDate: 'November 20, 2024',
      certificateNumber: 'BLS-2024-LD-0234',
      status: 'claimed',
      hours: '40 hours',
      instructor: 'Dr. Sarah Mitchell',
      color: 'from-pink-300/40 to-rose-300/40',
      achievements: ['Completed all modules', 'Final project submitted', 'Peer mentoring completed']
    },
    {
      id: 2,
      title: 'Women in Tech Summit 2024',
      organization: 'Blossom Community',
      completedDate: 'October 22, 2024',
      issueDate: 'October 25, 2024',
      certificateNumber: 'BLS-2024-WIT-1156',
      status: 'claimed',
      hours: '6 hours',
      instructor: 'Multiple Speakers',
      color: 'from-purple-300/40 to-lavender-300/40',
      achievements: ['Full attendance', 'Workshop participation', 'Networking engagement']
    },
    {
      id: 3,
      title: 'Creative Expression Workshop',
      organization: 'Blossom Community',
      completedDate: 'December 1, 2024',
      issueDate: 'December 5, 2024',
      certificateNumber: 'BLS-2024-CE-0891',
      status: 'available',
      hours: '20 hours',
      instructor: 'Emma Rodriguez',
      color: 'from-peach-300/40 to-pink-300/40',
      achievements: ['Portfolio created', 'Final showcase', 'Peer feedback given']
    },
    {
      id: 4,
      title: 'Entrepreneurship Bootcamp',
      organization: 'Blossom Community',
      completedDate: 'September 30, 2024',
      issueDate: 'October 5, 2024',
      certificateNumber: 'BLS-2024-EB-0445',
      status: 'claimed',
      hours: '32 hours',
      instructor: 'Lisa Chen',
      color: 'from-rose-300/40 to-pink-300/40',
      achievements: ['Business plan completed', 'Pitch presentation', 'Market research submitted']
    }
  ];

  const handleDownload = (cert: typeof certificates[0]) => {
    console.log('Downloading certificate:', cert.certificateNumber);
    // Download logic here
  };

  const handleClaim = (cert: typeof certificates[0]) => {
    console.log('Claiming certificate:', cert.certificateNumber);
    // Claim logic here
  };

  const handleShare = (cert: typeof certificates[0]) => {
    console.log('Sharing certificate:', cert.certificateNumber);
    // Share logic here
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
              <Award className="w-4 h-4" />
              Your Achievements
            </span>
          </div>
          
          <h1 className="text-gradient mb-4 text-3xl sm:text-4xl lg:text-5xl">
            E-Certificates
          </h1>
          
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            View, download, and share your certificates from completed programs and events
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12"
        >
          {[
            { label: 'Total Certificates', value: '4', icon: Award, color: 'pink' },
            { label: 'This Year', value: '4', icon: Trophy, color: 'purple' },
            { label: 'Learning Hours', value: '98', icon: Calendar, color: 'rose' },
            { label: 'Achievements', value: '12', icon: Star, color: 'lavender' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="glass-card-strong p-4 sm:p-6 rounded-2xl sm:rounded-[1.5rem] hover:floating-shadow transition-all text-center"
            >
              <stat.icon className={`w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3 text-${stat.color}-400`} />
              <div className="text-gradient text-xl sm:text-2xl mb-1">{stat.value}</div>
              <p className="text-gray-600 text-xs sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="group"
            >
              <div className="glass-card-strong rounded-[2rem] overflow-hidden hover:floating-shadow transition-all">
                {/* Certificate Preview */}
                <div 
                  className={`relative h-64 bg-gradient-to-br ${cert.color} p-8 cursor-pointer`}
                  onClick={() => setSelectedCertificate(cert.id)}
                >
                  {/* Decorative Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-32 h-32 petal-shape bg-white" />
                    <div className="absolute bottom-0 right-0 w-40 h-40 organic-shape-1 bg-white" />
                  </div>
                  
                  <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center mb-4">
                      <Award className="w-8 h-8 text-pink-500" />
                    </div>
                    
                    <h4 className="text-white mb-2 drop-shadow-lg">
                      Certificate of Completion
                    </h4>
                    
                    <p className="text-white/90 text-sm mb-4">
                      {cert.title}
                    </p>
                    
                    <div className="glass-card px-4 py-2 rounded-full">
                      <span className="text-white text-sm">{cert.hours}</span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  {cert.status === 'claimed' ? (
                    <div className="absolute top-4 right-4 glass-card px-4 py-2 rounded-full flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-green-600 text-sm">Claimed</span>
                    </div>
                  ) : (
                    <div className="absolute top-4 right-4 glass-card px-4 py-2 rounded-full">
                      <span className="text-pink-500 text-sm">Available</span>
                    </div>
                  )}
                </div>

                {/* Certificate Details */}
                <div className="p-6">
                  <div className="mb-4">
                    <h5 className="mb-2">{cert.title}</h5>
                    <p className="text-gray-600 text-sm">{cert.organization}</p>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Completed</span>
                      <span className="text-gray-700">{cert.completedDate}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Issued</span>
                      <span className="text-gray-700">{cert.issueDate}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Certificate No.</span>
                      <span className="text-gray-700">{cert.certificateNumber}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Instructor</span>
                      <span className="text-gray-700">{cert.instructor}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    {cert.status === 'available' ? (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleClaim(cert)}
                        className="flex-1 glass-card-strong py-3 rounded-full text-pink-500 hover:glow-pink transition-all flex items-center justify-center gap-2"
                      >
                        <Award className="w-4 h-4" />
                        Claim Certificate
                      </motion.button>
                    ) : (
                      <>
                        <button
                          onClick={() => handleDownload(cert)}
                          className="flex-1 glass-card py-3 rounded-full text-gray-600 hover:text-pink-500 transition-all flex items-center justify-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                        <button
                          onClick={() => handleShare(cert)}
                          className="flex-1 glass-card py-3 rounded-full text-gray-600 hover:text-purple-500 transition-all flex items-center justify-center gap-2"
                        >
                          <Share2 className="w-4 h-4" />
                          Share
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Selected Certificate Modal */}
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full glass-card-strong rounded-[3rem] p-12 relative"
            >
              {(() => {
                const cert = certificates.find(c => c.id === selectedCertificate)!;
                return (
                  <>
                    {/* Decorative Border */}
                    <div className="absolute inset-0 rounded-[3rem] border-4 border-double" style={{
                      borderImage: 'linear-gradient(135deg, #FFD6E8, #E5D4FF, #FFE4D6) 1'
                    }} />
                    
                    {/* Corner Ornaments */}
                    <div className="absolute top-8 left-8 w-16 h-16 petal-shape bg-gradient-to-br from-pink-200 to-rose-200 opacity-50" />
                    <div className="absolute top-8 right-8 w-16 h-16 organic-shape-1 bg-gradient-to-br from-purple-200 to-lavender-200 opacity-50" />
                    <div className="absolute bottom-8 left-8 w-16 h-16 organic-shape-2 bg-gradient-to-br from-peach-200 to-pink-200 opacity-50" />
                    <div className="absolute bottom-8 right-8 w-16 h-16 petal-shape bg-gradient-to-br from-rose-200 to-pink-200 opacity-50" />
                    
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="text-center mb-8">
                        <Sparkles className="w-12 h-12 mx-auto mb-4 text-pink-400" />
                        <h2 className="text-gradient mb-2">Certificate of Completion</h2>
                        <p className="text-gray-600">This certifies that</p>
                      </div>

                      {/* Recipient */}
                      <div className="text-center mb-8">
                        <div className="inline-block mb-4">
                          <div className="w-24 h-24 rounded-full mx-auto mb-3 overflow-hidden border-4 border-pink-200">
                            <ImageWithFallback
                              src="https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ5MDUyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                              alt="Recipient"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                        <h3 className="text-gradient mb-2">Sarah Mitchell</h3>
                        <p className="text-gray-600">has successfully completed</p>
                      </div>

                      {/* Program Details */}
                      <div className="glass-card p-8 rounded-[2rem] mb-8 text-center">
                        <h3 className="mb-4">{cert.title}</h3>
                        <p className="text-gray-600 mb-6">
                          A comprehensive program consisting of {cert.hours} of learning, practical exercises, and assessment.
                        </p>
                        
                        {/* Achievements */}
                        <div className="flex flex-wrap gap-3 justify-center mb-6">
                          {cert.achievements.map((achievement, idx) => (
                            <div key={idx} className="glass-card px-4 py-2 rounded-full">
                              <span className="text-pink-500 text-sm flex items-center gap-2">
                                <CheckCircle className="w-4 h-4" />
                                {achievement}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                          <div>
                            <p className="text-gray-500 text-sm mb-1">Completed Date</p>
                            <p className="text-gray-700">{cert.completedDate}</p>
                          </div>
                          <div>
                            <p className="text-gray-500 text-sm mb-1">Certificate Number</p>
                            <p className="text-gray-700">{cert.certificateNumber}</p>
                          </div>
                        </div>
                      </div>

                      {/* Signatures */}
                      <div className="grid grid-cols-2 gap-8 mb-8">
                        <div className="text-center">
                          <div className="h-16 flex items-end justify-center mb-2">
                            <div className="text-gradient text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                              Sarah Mitchell
                            </div>
                          </div>
                          <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent mb-2" />
                          <p className="text-gray-600 text-sm">Program Director</p>
                          <p className="text-gray-500 text-xs">Blossom Community</p>
                        </div>
                        
                        <div className="text-center">
                          <div className="h-16 flex items-end justify-center mb-2">
                            <div className="text-gradient text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                              {cert.instructor}
                            </div>
                          </div>
                          <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent mb-2" />
                          <p className="text-gray-600 text-sm">Lead Instructor</p>
                          <p className="text-gray-500 text-xs">{cert.issueDate}</p>
                        </div>
                      </div>

                      {/* Verification Badge */}
                      <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700 text-sm">Verified & Authenticated</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-4">
                        <button
                          onClick={() => setSelectedCertificate(null)}
                          className="flex-1 glass-card py-3 rounded-full text-gray-600 hover:text-pink-500 transition-all"
                        >
                          Close
                        </button>
                        <button
                          onClick={() => handleDownload(cert)}
                          className="flex-1 glass-card-strong py-3 rounded-full text-pink-500 hover:glow-pink transition-all flex items-center justify-center gap-2"
                        >
                          <Download className="w-5 h-5" />
                          Download PDF
                        </button>
                        <button
                          onClick={() => handleShare(cert)}
                          className="flex-1 glass-card py-3 rounded-full text-gray-600 hover:text-purple-500 transition-all flex items-center justify-center gap-2"
                        >
                          <Share2 className="w-5 h-5" />
                          Share
                        </button>
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}

        {/* How to Use Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card-strong p-12 rounded-[3rem] text-center"
        >
          <Sparkles className="w-12 h-12 mx-auto mb-6 text-pink-400" />
          <h3 className="mb-6">How to Use Your Certificates</h3>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-pink-500" />
              </div>
              <h5 className="mb-3">Download</h5>
              <p className="text-gray-600 text-sm">
                Download high-resolution PDF versions for your records or printing
              </p>
            </div>
            
            <div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-200 to-lavender-200 flex items-center justify-center mx-auto mb-4">
                <Share2 className="w-8 h-8 text-purple-500" />
              </div>
              <h5 className="mb-3">Share</h5>
              <p className="text-gray-600 text-sm">
                Share on LinkedIn, social media, or with potential employers
              </p>
            </div>
            
            <div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-200 to-pink-200 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-rose-500" />
              </div>
              <h5 className="mb-3">Verify</h5>
              <p className="text-gray-600 text-sm">
                Each certificate includes a unique number for verification
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}