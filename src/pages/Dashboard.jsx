import { motion } from 'framer-motion';
import { useUser } from '../store/UserContext';
import { Trophy, Star, Book, Zap, Target } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { userState } = useUser();
  const { xp, level, completedStories } = userState;

  const xpForNextLevel = level * 500;
  const currentLevelXp = xp % 500;
  const progressPercent = (currentLevelXp / 500) * 100;

  const badges = [
    { id: 1, name: "Beginner Explorer", icon: <Compass size={32} />, earned: level >= 1 },
    { id: 2, name: "Story Adventurer", icon: <Book size={32} />, earned: completedStories >= 1 },
    { id: 3, name: "Knowledge Seeker", icon: <Target size={32} />, earned: level >= 2 },
    { id: 4, name: "Concept Master", icon: <Zap size={32} />, earned: level >= 4 },
    { id: 5, name: "Learning Champion", icon: <Trophy size={32} />, earned: level >= 5 },
  ];

  return (
    <div className="dashboard-page">
      <motion.div 
        className="dashboard-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="dashboard-header glass-panel">
          <div className="user-avatar">
            <span className="avatar-icon">🧑‍🚀</span>
          </div>
          <div className="user-info">
            <h2>Space Explorer</h2>
            <p className="user-title text-gradient">Level {level} Scholar</p>
          </div>
          <div className="xp-badge">
            <Star className="text-gold" size={24} />
            <span className="xp-amount">{xp} XP</span>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card glass-panel">
            <h3>Completed Stories</h3>
            <div className="stat-value">{completedStories}</div>
          </div>
          <div className="stat-card glass-panel level-card">
            <h3>Level Progress</h3>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <p className="progress-text">{currentLevelXp} / 500 to Level {level + 1}</p>
          </div>
          <div className="stat-card glass-panel">
            <h3>Learning Streak</h3>
            <div className="stat-value">1 <span style={{fontSize:'1rem'}}>Day</span></div>
          </div>
        </div>

        <div className="badges-section glass-panel">
          <h3>Achievements Vault</h3>
          <div className="badges-grid">
            {badges.map(b => (
              <div key={b.id} className={`badge-card ${b.earned ? 'earned' : 'locked'}`}>
                <div className="badge-icon">{b.icon}</div>
                <p className="badge-name">{b.name}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Temporary import fix for missing Compass in this file
import { Compass } from 'lucide-react';
