import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import './LandingPage.css';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <motion.div 
        className="hero-section"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Learn Anything Through <span className="text-gradient">Stories</span>
          </motion.h1>
          <p className="hero-subtitle">
            Transform complex topics into unforgettable adventures.
          </p>
          <div className="hero-actions">
            <button className="glass-button primary hero-btn" onClick={() => navigate('/generate')}>
              <Sparkles size={20} /> Start Learning
            </button>
            <button className="glass-button hero-btn" onClick={() => navigate('/dashboard')}>
              Explore Worlds <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
