import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Palette, Zap, Trophy } from 'lucide-react';

const stats = [
  { label: 'Years Experience', value: 1.6, suffix: '+' },
  { label: 'Projects Completed', value: 20, suffix: '+' },
  { label: 'Technologies Used', value: 12, suffix: '+' },
  { label: 'Code Commits', value: 500, suffix: '+' },
];

const features = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'Building maintainable, scalable, and efficient web applications using modern development practices.',
  },
  {
    icon: Palette,
    title: 'Modern UI',
    desc: 'Creating responsive and user-friendly interfaces with attention to detail and user experience.',
  },
  {
    icon: Zap,
    title: 'Performance',
    desc: 'Developing fast, optimized, and accessible applications for the best user experience.',
  },
  {
    icon: Trophy,
    title: 'Continuous Learning',
    desc: 'Passionate about exploring new technologies and continuously improving development skills.',
  },
];


const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-display font-bold text-foreground">
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          {/* A simple counter animation could be done with framer-motion useSpring, but for simplicity we show the value directly with a fade or build a tiny counter hook */}
          {value}{suffix}
        </motion.span>
      ) : '0' + suffix}
    </span>
  );
};

const About = () => {
  return (
    <section id="about" className="relative w-full py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Story */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Engineering <span className="text-gradient">Emotions</span>
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed"> <p> I am a passionate Full Stack Developer focused on creating modern, scalable, and user-friendly web applications. My journey began with a curiosity for web technologies and a desire to transform ideas into functional digital experiences. </p>
              <p> Over the past 1.5+ years, including professional training and hands-on development experience, I have worked with React, Laravel, PHP, JavaScript, MySQL, and modern frontend technologies to build practical and impactful solutions. </p>
              <p> I believe great software is built through clean code, thoughtful design, continuous learning, and a strong focus on solving real-world problems. Every project is an opportunity to improve, innovate, and create value. </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col space-y-2"
              >
                <Counter value={stat.value} suffix={stat.suffix} />
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl border border-border hover:border-primary/50 transition-colors group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
