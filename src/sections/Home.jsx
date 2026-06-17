import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useSoundEffect } from '../hooks/useSoundEffect';
import { useStore } from '../store';

const Home = () => {
  const { playHover, playClick, playSuccess } = useSoundEffect();
  const unlockAchievement = useStore((state) => state.unlockAchievement);

  const titles = [
    "Full Stack Developer",
    "React Developer",
    "Laravel Developer",
    "Software Engineer"
  ];

  const handleResumeDownload = () => {
    playClick();
    playSuccess();
    unlockAchievement("Curious Recruiter");
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center pt-20 px-6 max-w-7xl mx-auto">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="flex flex-col items-start space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Available for new opportunities</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight tracking-tighter"
            >
              Turning ideas <br/>
              <span className="text-gradient">into reality.</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-lg h-8 overflow-hidden relative"
            >
              <motion.div
                animate={{ y: [0, -32, -64, -96, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="flex flex-col"
              >
                {titles.map((title, i) => (
                  <span key={i} className="h-8 leading-8 font-medium">{title}</span>
                ))}
                <span className="h-8 leading-8 font-medium">{titles[0]}</span>
              </motion.div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            I build modern, scalable web applications that combine clean design, powerful functionality, and exceptional user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <a
              href="#projects"
              onMouseEnter={playHover}
              onClick={playClick}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-medium  bg-foreground text-background rounded-full overflow-hidden transition-transform hover:scale-105 hover:text-white active:scale-95 magnetic"
            >
              <span className="relative z-10 flex items-center">
                View Work <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-primary translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              onMouseEnter={playHover}
              onClick={handleResumeDownload}
              className="group inline-flex items-center justify-center px-8 py-4 font-medium rounded-full glass-card hover:bg-card/80 transition-transform hover:scale-105 active:scale-95 magnetic"
            >
              <Download className="mr-2 w-4 h-4" /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center space-x-6 pt-8"
          >
            {[
              { icon: FaGithub, href: 'https://github.com/ArmanNagariya-Developer'},
              { icon: FaLinkedin, href: 'https://in.linkedin.com/in/arman-nagariya-378639253' },
              { icon: FaTwitter, href: '#' }
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                onMouseEnter={playHover}
                className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
                target={'_blank'}
              >
                <social.icon size={24} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Content - Abstract Visuals */}
        <div className="relative h-full min-h-[500px] hidden lg:block perspective-1000">
          <motion.div
            animate={{ 
              rotateY: [0, 10, -10, 0],
              rotateX: [0, -10, 10, 0],
              y: [-10, 10, -10]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full flex items-center justify-center transform-style-3d"
          >
            {/* Main Glass Card */}
            <div className="relative w-80 h-[26rem] glass-card rounded-3xl border border-white/20 p-6 flex flex-col justify-end transform translate-z-10 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 backdrop-blur-md bg-background/30 p-4 rounded-2xl border border-white/10">
                <div className="h-2 w-12 bg-primary rounded-full mb-3" />
                <div className="h-4 w-3/4 bg-foreground/20 rounded mb-2" />
                <div className="h-4 w-1/2 bg-foreground/20 rounded" />
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-20, 20, -20], rotate: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-10 top-20 w-32 h-32 glass-card rounded-2xl backdrop-blur-xl border border-white/20 flex items-center justify-center text-4xl transform translate-z-20"
            >
              🚀
            </motion.div>

            <motion.div
              animate={{ y: [20, -20, 20], rotate: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-10 bottom-20 w-40 h-24 glass-card rounded-2xl backdrop-blur-xl border border-white/20 p-4 flex flex-col justify-center transform translate-z-30"
            >
              <span className="text-2xl font-bold text-foreground">15+</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Projects Completed</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
