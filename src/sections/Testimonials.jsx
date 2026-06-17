import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'Problem Solver',
        role: 'Analytical Thinking',
        text: 'I enjoy solving complex development challenges and turning ideas into practical, scalable web applications.'
    },
    {
        name: 'Fast Learner',
        role: 'Continuous Growth',
        text: 'Always exploring new technologies, frameworks, and best practices to improve my development skills.'
    },
    {
        name: 'Full Stack Developer',
        role: 'Frontend & Backend',
        text: 'Experienced in building responsive user interfaces, REST APIs, authentication systems, and database-driven applications.'
    },
    {
        name: 'Team Player',
        role: 'Collaboration',
        text: 'Comfortable working in teams, communicating effectively, and contributing to successful project delivery.'
    }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative w-full py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-center">
            Why Work <span className="text-gradient">With Me</span>
        </h2>
      </div>

      <div className="relative w-full flex overflow-hidden group">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="flex whitespace-nowrap gap-6 px-6"
        >
          {/* We duplicate the array to create a seamless infinite loop */}
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={i}
              className="w-[350px] md:w-[450px] inline-flex flex-col glass-card p-8 rounded-3xl border border-border whitespace-normal flex-shrink-0 hover:border-primary/50 transition-colors"
            >
              <Quote className="text-primary/20 w-12 h-12 mb-6" />
              <p className="text-lg text-foreground mb-8 leading-relaxed">
                "{t.text}"
              </p>
              <div className="mt-auto flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
