import { motion } from 'framer-motion';
import { Download, Printer, FileText } from 'lucide-react';
import { useSoundEffect } from '../hooks/useSoundEffect';

const Resume = () => {
  const { playHover, playClick } = useSoundEffect();

  const handlePrint = () => {
    playClick();
    window.print();
  };

  return (
      <section id="resume" className="relative w-full py-32 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Interactive <span className="text-gradient">Resume</span>
          </h2>
          <p className="text-muted-foreground">View online, print, or download for later.</p>
        </div>

        <div className="glass-card rounded-3xl border border-border p-8 md:p-12">

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between mb-12 gap-4 pb-8 border-b border-border">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <FileText size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Arman Nagariya</h3>
                <p className="text-muted-foreground">Full Stack Developer</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                  onClick={handlePrint}
                  onMouseEnter={playHover}
                  className="p-3 rounded-full bg-muted text-foreground hover:bg-muted/80 transition-colors"
                  title="Print"
              >
                <Printer size={20} />
              </button>
              <a
                  href="/resume.pdf"
                  target="_blank"
                  onClick={playClick}
                  onMouseEnter={playHover}
                  className="flex items-center px-6 py-3 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-opacity"
              >
                <Download size={20} className="mr-2" /> Download PDF
              </a>
            </div>
          </div>

          {/* Resume Content */}
          <div className="space-y-12">

            {/* Summary */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-primary">Summary</h4>
              <p className="text-muted-foreground leading-relaxed">
                Passionate Full Stack Developer with experience in React, Laravel, PHP, MySQL,
                and modern web technologies. Skilled in building responsive web applications,
                REST APIs, authentication systems, and database-driven solutions. Focused on
                creating clean, scalable, and user-friendly digital experiences while continuously
                learning and improving.
              </p>
            </div>

            {/* Education & Skills */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

              {/* Education */}
              <div>
                <h4 className="text-xl font-bold mb-6 text-primary">Education</h4>
                <div className="space-y-6">
                  <div>
                    <h5 className="font-bold text-lg">Bachelor of Engineering</h5>
                    <p className="text-muted-foreground">Computer Engineering</p>
                    <p className="text-muted-foreground text-sm">2021 – 2025</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-lg">Higher Secondary Education</h5>
                    <p className="text-muted-foreground">Science</p>
                    <p className="text-muted-foreground text-sm">2019 – 2021</p>
                  </div>
                </div>
              </div>

              {/* Core Skills */}
              <div>
                <h4 className="text-xl font-bold mb-6 text-primary">Core Skills</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>React.js & JavaScript (ES6+)</li>
                  <li>PHP & Laravel</li>
                  <li>Node.js & REST APIs</li>
                  <li>HTML5, CSS3, Tailwind CSS, Bootstrap</li>
                  <li>MySQL & PostgreSQL</li>
                  <li>Authentication & Authorization</li>
                  <li>Git, GitHub & Postman</li>
                  <li>Vite & Responsive Web Design</li>
                </ul>
              </div>
            </div>

            {/* Quick Facts */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-primary">Quick Facts</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                <div className="glass-card rounded-2xl p-4 border border-border text-center">
                  <p className="text-2xl font-bold text-primary">1.5+</p>
                  <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
                </div>

                <div className="glass-card rounded-2xl p-4 border border-border text-center">
                  <p className="text-2xl font-bold text-primary">15+</p>
                  <p className="text-sm text-muted-foreground mt-1">Projects Built</p>
                </div>

                <div className="glass-card rounded-2xl p-4 border border-border text-center">
                  <p className="text-2xl font-bold text-primary">15+</p>
                  <p className="text-sm text-muted-foreground mt-1">Technologies Learned</p>
                </div>

                <div className="glass-card rounded-2xl p-4 border border-border text-center">
                  <p className="text-2xl font-bold text-primary">6</p>
                  <p className="text-sm text-muted-foreground mt-1">Months Training</p>
                </div>

              </div>
            </div>

            {/* Objective */}
            <div className="border-t border-border pt-8">
              <h4 className="text-xl font-bold mb-6 text-primary">Objective</h4>
              <p className="text-muted-foreground leading-relaxed">
                Seeking opportunities as a Full Stack Developer where I can apply my technical skills,
                contribute to impactful projects, and continue growing as a software engineer while
                building modern and scalable web applications.
              </p>
            </div>

          </div>
        </div>
      </section>
  );
};

export default Resume;