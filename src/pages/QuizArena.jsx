import { motion } from 'framer-motion';
import { Swords, Clock, Zap } from 'lucide-react';
import './QuizArena.css';

export default function QuizArena() {
  return (
    <div className="quiz-arena-page">
      <motion.div 
        className="arena-container glass-panel"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="arena-header">
          <Swords size={48} className="text-primary" />
          <h2 className="text-gradient">The Quiz Arena</h2>
          <p>Challenge your knowledge in timed missions to earn massive XP!</p>
        </div>
        
        <div className="missions-grid">
          <div className="mission-card glass-panel locked">
            <Clock size={24} className="text-gold" />
            <h3>Speed Run</h3>
            <p>Answer 10 questions in 60 seconds.</p>
            <button className="glass-button" disabled>Unlock at Level 5</button>
          </div>
          
          <div className="mission-card glass-panel locked">
            <Zap size={24} className="text-accent" />
            <h3>Boss Battle</h3>
            <p>A rigorous test of all your mastered topics.</p>
            <button className="glass-button" disabled>Unlock at Level 10</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
