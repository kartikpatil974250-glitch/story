import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wand2, Settings } from 'lucide-react';
import { generateStory } from '../services/gemini';
import './StoryGenerator.css';

const GENRES = [
  { id: 'fantasy', name: 'Fantasy Kingdom', icon: '⚔️' },
  { id: 'scifi', name: 'Sci-Fi Universe', icon: '🚀' },
  { id: 'mystery', name: 'Mystery Detective', icon: '🕵️' },
  { id: 'space', name: 'Space Exploration', icon: '🌌' },
  { id: 'medieval', name: 'Medieval Adventure', icon: '🏰' },
  { id: 'timetravel', name: 'Time Travel', icon: '⏳' },
  { id: 'superhero', name: 'Superhero Academy', icon: '🦸' },
  { id: 'underwater', name: 'Underwater Civilization', icon: '🌊' }
];

export default function StoryGenerator() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [genre, setGenre] = useState('Fantasy Kingdom');
  const [level, setLevel] = useState('Beginner');
  const [length, setLength] = useState('Short');
  const [apiKey, setApiKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedKey = localStorage.getItem('storyverse_api_key');
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic) {
      setError('Please enter a topic.');
      return;
    }
    if (!apiKey) {
      setError('Please provide a Gemini API Key.');
      return;
    }

    localStorage.setItem('storyverse_api_key', apiKey);
    setError(null);
    setIsLoading(true);

    try {
      const storyData = await generateStory(topic, genre, level, length, apiKey);
      navigate('/story', { state: { storyData } });
    } catch (err) {
      setError(err.message || 'Failed to generate story.');
      setIsLoading(false);
    }
  };

  return (
    <div className="generator-page">
      <motion.div 
        className="glass-panel generator-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="generator-title">
          <Wand2 className="text-primary" /> Create Your Adventure
        </h2>
        
        <form onSubmit={handleGenerate} className="generator-form">
          <div className="form-group">
            <label>What do you want to learn?</label>
            <input 
              type="text" 
              className="glass-input" 
              placeholder="e.g., Quantum Physics, Photosynthesis, Ancient Rome..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Select a World (Genre)</label>
            <div className="genre-grid">
              {GENRES.map(g => (
                <div 
                  key={g.id}
                  className={`genre-card glass-panel ${genre === g.name ? 'active' : ''}`}
                  onClick={() => setGenre(g.name)}
                >
                  <span className="genre-icon">{g.icon}</span>
                  <span className="genre-name">{g.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label>Learning Level</label>
              <select className="glass-input" value={level} onChange={e => setLevel(e.target.value)}>
                <option value="Beginner">Beginner Explorer</option>
                <option value="Intermediate">Intermediate Scholar</option>
                <option value="Advanced">Advanced Master</option>
              </select>
            </div>
            <div className="form-group flex-1">
              <label>Story Length</label>
              <select className="glass-input" value={length} onChange={e => setLength(e.target.value)}>
                <option value="Short">Short (3 Chapters)</option>
                <option value="Medium">Medium (5 Chapters)</option>
                <option value="Long">Epic (7 Chapters)</option>
              </select>
            </div>
          </div>

          <div className="form-group api-key-group">
            <label><Settings size={14}/> Gemini API Key</label>
            <input 
              type="password" 
              className="glass-input" 
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <small>Your key is saved locally in your browser.</small>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className="glass-button primary generate-btn" 
            disabled={isLoading}
          >
            {isLoading ? 'Crafting Universe...' : 'Generate Story'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
