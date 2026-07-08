import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import StoryGenerator from './pages/StoryGenerator';
import StoryPlayer from './pages/StoryPlayer';
import QuizArena from './pages/QuizArena';
import Navigation from './components/Navigation';
import { UserProvider } from './store/UserContext';

function App() {
  return (
    <UserProvider>
      <Router>
      <div className="app-container">
        <Navigation />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/generate" element={<StoryGenerator />} />
          <Route path="/story" element={<StoryPlayer />} />
          <Route path="/quiz" element={<QuizArena />} />
        </Routes>
      </div>
    </Router>
    </UserProvider>
  );
}

export default App;
