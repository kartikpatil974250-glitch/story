import { Link } from 'react-router-dom';
import { Home, Compass, BookOpen, Trophy } from 'lucide-react';
import './Navigation.css';

export default function Navigation() {
  return (
    <nav className="main-nav glass-panel">
      <div className="nav-brand">
        <span className="text-gradient">StoryVerse</span>
      </div>
      <div className="nav-links">
        <Link to="/" className="nav-item"><Home size={20} /> Home</Link>
        <Link to="/generate" className="nav-item"><Compass size={20} /> Explore</Link>
        <Link to="/story" className="nav-item"><BookOpen size={20} /> Story</Link>
        <Link to="/dashboard" className="nav-item"><Trophy size={20} /> Dashboard</Link>
      </div>
    </nav>
  );
}
