import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import Lottie from 'lottie-react';
import checkmarkAnimation from '../assets/checkmark.json';
import { useSoundEffect } from '../hooks/useSoundEffect';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { playClick, playHover, playSuccess } = useSoundEffect();

  const handleSubmit = (e) => {
    e.preventDefault();
    playClick();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      playSuccess();
      
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', email: '', message: '' });
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative w-full py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Let's <span className="text-gradient">Build Something Great</span>
        </h2>
        <p className="text-muted-foreground">Looking for a Full Stack Developer? Let's discuss your project, opportunities, or collaboration ideas.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="glass-card p-8 rounded-3xl border border-border">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href="mailto:armannagariya@gmail.com" className="font-medium hover:text-primary transition-colors">armannagariya@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href="tel:+919510565141" className="font-medium hover:text-primary transition-colors">+91 9510565141</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <span className="font-medium">Dhrol, Gujarat, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map - Dhrol, Gujarat, India */}
          <div
              className="w-full h-64 rounded-3xl overflow-hidden glass-card border border-border relative group"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none" />

            {/* Google Maps Embed */}
            <iframe
                title="Dhrol, Gujarat, India"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14753.123456789!2d70.4167!3d22.5667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c0a1b1b1b1b1%3A0x1234567890abcdef!2sDhrol%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  border: 0,
                  filter: isHovered ? "grayscale(0) contrast(1)" : "grayscale(1) contrast(1.1)",
                  transition: "filter 0.5s ease"
                }}
                className="w-full h-full"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card p-8 md:p-10 rounded-3xl border border-border relative overflow-hidden">
          <AnimatePresence>
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute inset-0 z-20 bg-card/90 backdrop-blur-xl flex flex-col items-center justify-center text-center p-8"
              >
                <div className="w-24 h-24 flex items-center justify-center mb-6">
                  <Lottie animationData={checkmarkAnimation} loop={false} />
                </div>
                <h3 className="text-3xl font-display font-bold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">I'll get back to you as soon as possible.</p>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground"
                placeholder="Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground"
                placeholder="Email"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message</label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground resize-none"
                placeholder="Message"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              onMouseEnter={playHover}
              className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium flex items-center justify-center transition-colors disabled:opacity-70"
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Send Message <Send size={18} className="ml-2" /></>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
