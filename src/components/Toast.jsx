import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { Trophy } from 'lucide-react';

const Toast = () => {
  const { achievements } = useStore();
  const latestAchievement = achievements[achievements.length - 1];

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2">
      <AnimatePresence>
        {latestAchievement && latestAchievement.visible && (
          <motion.div
            key={latestAchievement.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            className="glass-card p-4 rounded-2xl border border-yellow-500/30 flex items-center gap-4 shadow-[0_0_20px_rgba(234,179,8,0.2)]"
          >
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 text-yellow-500 flex items-center justify-center">
              <Trophy size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-foreground">Achievement Unlocked!</h4>
              <p className="text-xs text-muted-foreground">{latestAchievement.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
