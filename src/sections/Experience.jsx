import { motion } from 'framer-motion';

const experiences = [
  {
    year: '2025 - Present',
    role: 'Full Stack Developer',
    company: 'TechXperts',
    description:
        'Developing and maintaining web applications using React, Laravel, PHP, and MySQL, Quickbase.',
  },
  {
    year: '2024 - 2025',
    role: 'Software Developer Trainee',
    company: 'TechXperts (Training Program)',
    description:
        'Completed full stack development training and built real-world projects.',
  },
  {
    year: '2023 - 2024',
    role: 'Personal Projects',
    company: 'Self Learning',
    description:
        'Built portfolio websites, e-commerce platforms, and management systems.',
  }
];

const Experience = () => {
  return (
    <section id="experience" className="relative w-full py-32 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Professional <span className="text-gradient">Journey</span>
        </h2>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-16">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className={`relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-4 border-background bg-primary z-10 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />

              {/* Content */}
              <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                <div className="glass-card p-8 rounded-3xl border border-border hover:border-primary/30 transition-colors">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                    {exp.year}
                  </span>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-muted-foreground mb-4 font-medium">{exp.company}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
