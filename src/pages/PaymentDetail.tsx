import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CreditCard, Calendar, Lock, ArrowRight, ArrowLeft, User, Mail } from 'lucide-react';

export function PaymentDetail() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    saveCard: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Payment submitted:', formData);
    navigate('/payment-success');
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-gradient mb-4">Complete Your Registration</h1>
          <p className="text-gray-600">
            You're one step away from joining this amazing event
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Payment Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card-strong p-8 rounded-[2.5rem]">
              <h3 className="mb-8">Payment Information</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Full Name</label>
                  <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                    <User className="w-5 h-5 text-pink-400" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Email Address</label>
                  <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                    <Mail className="w-5 h-5 text-pink-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Card Number</label>
                  <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-pink-400" />
                    <input
                      type="text"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      placeholder="1234 5678 9012 3456"
                      className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Expiry Date</label>
                    <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-pink-400" />
                      <input
                        type="text"
                        value={formData.expiry}
                        onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                        placeholder="MM/YY"
                        className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">CVV</label>
                    <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                      <Lock className="w-5 h-5 text-pink-400" />
                      <input
                        type="text"
                        value={formData.cvv}
                        onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                        placeholder="123"
                        className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
                        required
                      />
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-3 text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.saveCard}
                    onChange={(e) => setFormData({ ...formData, saveCard: e.target.checked })}
                    className="rounded accent-pink-500"
                  />
                  <span className="text-sm">Save card for future payments</span>
                </label>

                <div className="glass-card p-4 rounded-2xl flex items-start gap-3">
                  <Lock className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-600 text-sm">
                    Your payment information is secure and encrypted. We never store your full card details.
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <Link to="/event/1" className="flex-1">
                    <button
                      type="button"
                      className="w-full glass-card py-4 rounded-full text-gray-600 hover:text-pink-500 transition-all flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      Back
                    </button>
                  </Link>
                  
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 glass-card-strong py-4 rounded-full text-pink-500 hover:glow-pink transition-all flex items-center justify-center gap-2"
                  >
                    Complete Registration
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="glass-card-strong p-8 rounded-[2.5rem] sticky top-24">
              <h3 className="mb-8">Order Summary</h3>
              
              <div className="glass-card p-6 rounded-2xl mb-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-300/40 to-rose-300/40 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-10 h-10 text-white/80" />
                  </div>
                  <div className="flex-1">
                    <h5 className="mb-2">Women in Tech Summit</h5>
                    <p className="text-gray-600 text-sm">December 15, 2025</p>
                    <p className="text-gray-600 text-sm">2:00 PM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Event Registration</span>
                  <span className="text-gray-700">Free</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Processing Fee</span>
                  <span className="text-gray-700">$0.00</span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-800">Total</span>
                    <span className="text-gradient text-2xl">$0.00</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 rounded-2xl bg-gradient-to-br from-pink-100/50 to-purple-100/50">
                <h5 className="mb-4">What's Included</h5>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-pink-400">✓</span>
                    <span>Full access to all sessions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-pink-400">✓</span>
                    <span>Interactive workshops</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-pink-400">✓</span>
                    <span>Networking opportunities</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-pink-400">✓</span>
                    <span>Event recordings</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-pink-400">✓</span>
                    <span>Digital certificate</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
