import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { useUser } from '../store/UserContext';
import './StoryPlayer.css';

export default function StoryPlayer() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addXP, completeStory } = useUser();
  const storyData = location.state?.storyData;

  const [chapterIndex, setChapterIndex] = useState(0);
  const [mode, setMode] = useState('story'); // story | question | summary
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(null);
  
  const synth = window.speechSynthesis;
  const currentChapter = storyData?.chapters[chapterIndex];

  // Redirect if no story
  useEffect(() => {
    if (!storyData) {
      navigate('/generate');
    }
  }, [storyData, navigate]);

  // Typewriter effect
  useEffect(() => {
    if (mode === 'story' && currentChapter) {
      setDisplayedText('');
      setIsTyping(true);
      let i = 0;
      const text = currentChapter.narratorScript;
      
      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 30); // Typing speed

      return () => clearInterval(interval);
    }
  }, [chapterIndex, mode, currentChapter]);

  // Cleanup speech on unmount or mode change
  useEffect(() => {
    return () => {
      synth.cancel();
    };
  }, []);

  if (!storyData || !currentChapter) return null;

  const handlePlayAudio = () => {
    if (synth.speaking && synth.paused) {
      synth.resume();
      setIsPlayingAudio(true);
    } else if (!synth.speaking) {
      const utterance = new SpeechSynthesisUtterance(currentChapter.narratorScript);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.onend = () => setIsPlayingAudio(false);
      synth.speak(utterance);
      setIsPlayingAudio(true);
    }
  };

  const handlePauseAudio = () => {
    if (synth.speaking) {
      synth.pause();
      setIsPlayingAudio(false);
    }
  };

  const handleStopAudio = () => {
    synth.cancel();
    setIsPlayingAudio(false);
  };

  const skipTyping = () => {
    setDisplayedText(currentChapter.narratorScript);
    setIsTyping(false);
  };

  const proceedToQuestion = () => {
    handleStopAudio();
    setMode('question');
  };

  const handleAnswerSubmit = (index) => {
    setSelectedOption(index);
    const correct = index === currentChapter.interactiveQuestion.correctOptionIndex;
    setIsAnswerCorrect(correct);
    if (correct) {
      addXP(20);
    }
  };

  const proceedToNextChapter = () => {
    setSelectedOption(null);
    setIsAnswerCorrect(null);
    if (chapterIndex < storyData.chapters.length - 1) {
      setChapterIndex(prev => prev + 1);
      setMode('story');
    } else {
      setMode('summary');
      completeStory();
    }
  };

  return (
    <div className="story-player-page">
      <AnimatePresence mode="wait">
        {mode === 'story' && (
          <motion.div 
            key={`story-${chapterIndex}`}
            className="story-container glass-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <div className="story-header">
              <h2>{storyData.title}</h2>
              <span className="chapter-badge">Chapter {chapterIndex + 1} of {storyData.chapters.length}</span>
            </div>
            
            <div className="scene-illustration">
              <div className="polaroid glass-panel">
                <div className="image-placeholder">
                  <span className="image-icon">🖼️</span>
                  <p className="prompt-text">{currentChapter.illustrationPrompt}</p>
                </div>
                <p className="scene-caption">{currentChapter.sceneDescription}</p>
              </div>
            </div>

            <div className="narrator-box glass-panel">
              <div className="audio-controls">
                {!isPlayingAudio ? (
                  <button className="glass-button icon-btn" onClick={handlePlayAudio} title="Play Narration"><Play size={18} /></button>
                ) : (
                  <button className="glass-button icon-btn" onClick={handlePauseAudio} title="Pause Narration"><Pause size={18} /></button>
                )}
                <button className="glass-button icon-btn" onClick={handleStopAudio} title="Stop Narration"><Square size={18} /></button>
              </div>
              <p className="story-text">{displayedText}</p>
              {isTyping && <span className="cursor blink">|</span>}
            </div>

            <div className="story-actions">
              {isTyping ? (
                <button className="glass-button" onClick={skipTyping}>Skip Animation</button>
              ) : (
                <button className="glass-button primary pulse" onClick={proceedToQuestion}>
                  Continue to Challenge <ChevronRight size={18} />
                </button>
              )}
            </div>
          </motion.div>
        )}

        {mode === 'question' && (
          <motion.div 
            key={`question-${chapterIndex}`}
            className="question-container glass-panel"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <h2 className="question-title">Challenge Time</h2>
            <p className="question-text">{currentChapter.interactiveQuestion.question}</p>
            
            <div className="options-grid">
              {currentChapter.interactiveQuestion.options.map((opt, i) => (
                <button 
                  key={i} 
                  className={`glass-button option-btn ${selectedOption === i ? 'selected' : ''} ${selectedOption !== null && i === currentChapter.interactiveQuestion.correctOptionIndex ? 'correct' : ''} ${selectedOption === i && !isAnswerCorrect ? 'wrong' : ''}`}
                  onClick={() => selectedOption === null && handleAnswerSubmit(i)}
                  disabled={selectedOption !== null}
                >
                  {opt}
                  {selectedOption !== null && i === currentChapter.interactiveQuestion.correctOptionIndex && <CheckCircle2 className="result-icon correct" />}
                  {selectedOption === i && !isAnswerCorrect && <XCircle className="result-icon wrong" />}
                </button>
              ))}
            </div>

            {selectedOption !== null && (
              <motion.div 
                className={`feedback-box ${isAnswerCorrect ? 'correct' : 'wrong'}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h4>{isAnswerCorrect ? '+20 XP! Excellent!' : 'Not quite!'}</h4>
                <p>{currentChapter.interactiveQuestion.explanation}</p>
                <button className="glass-button primary mt-4" onClick={proceedToNextChapter}>
                  {chapterIndex < storyData.chapters.length - 1 ? 'Next Chapter' : 'Complete Story'} <ChevronRight size={18} />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {mode === 'summary' && (
          <motion.div 
            key="summary"
            className="summary-container glass-panel"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2><span className="text-gradient">Mastery Achieved!</span></h2>
            <p className="summary-subtitle">You have completed: {storyData.title}</p>
            
            <div className="recap-section glass-panel">
              <h3>Feynman Recap</h3>
              <p>{storyData.feynmanExplanation}</p>
            </div>
            
            <div className="recap-section glass-panel">
              <h3>Real-Life Application</h3>
              <p>{storyData.realLifeApplication}</p>
            </div>

            <button className="glass-button primary mt-6" onClick={() => navigate('/dashboard')}>
              Claim Rewards & View Dashboard <Trophy size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
