import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { useSoundEffect } from '../hooks/useSoundEffect';

const certs = [
    {
        title: 'Full Stack Development',
        issuer: 'React • Laravel • MySQL',
        date: '2025'
    },
    {
        title: 'Modern Web Development',
        issuer: 'JavaScript • REST APIs',
        date: '2024'
    },
    {
        title: 'Developer Tools & Workflow',
        issuer: 'Git • GitHub • Postman',
        date: '2024'
    },
];

const Certifications = () => {
  const { playHover } = useSoundEffect();

  return (
    <section id="certifications" className="relative w-full py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Technical  <span className="text-gradient">Growth</span>
          </h2>
          <p className="text-muted-foreground"> Constantly improving my skills through hands-on projects and modern technologies.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certs.map((cert, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            onMouseEnter={playHover}
            className="group glass-card p-6 rounded-3xl border border-border flex flex-col justify-between h-48 hover:-translate-y-2 transition-transform cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <Award size={24} />
              </div>
              <ExternalLink size={20} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{cert.title}</h3>
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>{cert.issuer}</span>
                <span>{cert.date}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
