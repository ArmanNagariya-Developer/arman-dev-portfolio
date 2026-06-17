import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const setHasLoaded = useStore((state) => state.setHasLoaded);

  useEffect(() => {
    const duration = 3000; // 2.5 seconds loading
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(currentProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setHasLoaded(true);
        }, 800); // Wait for exit animation to almost finish before removing
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [setHasLoaded]);

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: '-100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white"
      >
        <div className="relative flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-8"
          >
            Arman Dev<span className="text-primary">.</span>
          </motion.div>
          
          <div className="w-64 md:w-96 h-[2px] bg-white/20 rounded-full overflow-hidden mb-4">
            <motion.div
              className="h-full bg-white"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear', duration: 0.1 }}
            />
          </div>

          <div className="flex w-64 md:w-96 justify-between text-sm md:text-base font-mono text-white/50">
            <span>Loading Experience</span>
            <span>{Math.floor(progress)}%</span>
          </div>
        </div>

        {/* Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-20"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 10,
              }}
              animate={{
                y: -10,
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: Math.random() * 2 + 1,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Loader;
