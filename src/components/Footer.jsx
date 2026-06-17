import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full py-12 px-6 border-t border-border mt-20 relative z-10 bg-background/50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-2xl font-display font-bold tracking-tighter mb-2">
            Arman Dev<span className="text-primary">.</span>
          </span>
          <p className="text-muted-foreground text-sm flex items-center">
            Crafted with <FaHeart className="text-red-500 mx-1" /> by Arman Nagariya
          </p>
        </div>

        <div className="flex items-center space-x-6">
          {[FaGithub, FaLinkedin, FaTwitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform duration-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <div className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Arman Nagariya. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
