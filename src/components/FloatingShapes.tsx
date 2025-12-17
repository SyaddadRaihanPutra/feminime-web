import { motion } from 'motion/react';

export function FloatingShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        className="absolute w-96 h-96 bg-gradient-to-br from-pink-200/30 to-rose-200/30 petal-shape blur-3xl"
        style={{ top: '10%', left: '5%' }}
        animate={{
          y: [0, 30, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute w-80 h-80 bg-gradient-to-br from-lavender-200/30 to-purple-200/30 organic-shape-1 blur-3xl"
        style={{ top: '60%', right: '10%' }}
        animate={{
          y: [0, -40, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute w-72 h-72 bg-gradient-to-br from-peach-200/30 to-pink-200/30 organic-shape-2 blur-3xl"
        style={{ bottom: '10%', left: '15%' }}
        animate={{
          y: [0, 25, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute w-64 h-64 bg-gradient-to-br from-rose-200/30 to-pink-300/30 petal-shape blur-3xl"
        style={{ top: '40%', right: '30%' }}
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}
