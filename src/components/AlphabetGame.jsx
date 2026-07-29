import React, { useState } from 'react';
import { ALPHABETS } from '../data/gameData';
import { speakText, playPopSound, playSuccessChime, playTryAgainSound } from '../utils/audio';
import { Volume2, ArrowLeft, Award, Sparkles, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AlphabetGame({ onBack, onAddStar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [gameMode, setGameMode] = useState('explore'); // 'explore' | 'quiz'
  const [quizQuestion, setQuizQuestion] = useState(null);
  const [quizScore, setQuizScore] = useState(0);

  const item = ALPHABETS[selectedIdx];

  const handleSelectLetter = (index) => {
    setSelectedIdx(index);
    playPopSound();
    const sel = ALPHABETS[index];
    speakText(`${sel.letter}. ${sel.sentence}`);
  };

  const startQuiz = () => {
    setGameMode('quiz');
    generateQuizQuestion();
  };

  const generateQuizQuestion = () => {
    const targetIdx = Math.floor(Math.random() * ALPHABETS.length);
    const target = ALPHABETS[targetIdx];
    
    // Pick 3 random options
    const options = [target];
    while (options.length < 4) {
      const rand = ALPHABETS[Math.floor(Math.random() * ALPHABETS.length)];
      if (!options.find(o => o.letter === rand.letter)) {
        options.push(rand);
      }
    }
    // Shuffle options
    options.sort(() => Math.random() - 0.5);

    setQuizQuestion({ target, options });
    speakText(`Which letter is for ${target.word}?`);
  };

  const handleAnswer = (option) => {
    if (option.letter === quizQuestion.target.letter) {
      playSuccessChime();
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      onAddStar();
      setQuizScore(prev => prev + 1);
      speakText(`Awesome! ${option.letter} is for ${option.word}!`);
      setTimeout(generateQuizQuestion, 1500);
    } else {
      playTryAgainSound();
      speakText(`Try again! Find the letter for ${quizQuestion.target.word}`);
    }
  };

  return (
    <div>
      <div className="activity-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={20} /> Main Menu
        </button>

        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button
            className={`back-btn ${gameMode === 'explore' ? 'active' : ''}`}
            onClick={() => setGameMode('explore')}
            style={{ background: gameMode === 'explore' ? '#38bdf8' : 'rgba(255,255,255,0.1)' }}
          >
            🔤 Learn A-Z
          </button>
          <button
            className={`back-btn ${gameMode === 'quiz' ? 'active' : ''}`}
            onClick={startQuiz}
            style={{ background: gameMode === 'quiz' ? '#f472b6' : 'rgba(255,255,255,0.1)' }}
          >
            🎯 Letter Quiz
          </button>
        </div>
      </div>

      {gameMode === 'explore' ? (
        <div>
          {/* Alphabet Selector Grid */}
          <div className="grid-letters">
            {ALPHABETS.map((alpha, idx) => (
              <button
                key={alpha.letter}
                className={`letter-btn ${selectedIdx === idx ? 'active' : ''}`}
                style={{
                  backgroundColor: alpha.color,
                  borderColor: selectedIdx === idx ? '#fff' : 'rgba(255,255,255,0.3)'
                }}
                onClick={() => handleSelectLetter(idx)}
              >
                {alpha.letter}
              </button>
            ))}
          </div>

          {/* Big Showcase Card */}
          <div className="showcase-card" style={{ '--accent-color': item.color }}>
            <div style={{ fontSize: '4rem', fontWeight: 800, color: item.color }}>
              {item.letter} {item.letter.toLowerCase()}
            </div>
            
            <div className="showcase-emoji">{item.emoji}</div>

            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              {item.word}
            </h2>

            <p style={{ fontSize: '1.4rem', color: '#cbd5e1', marginBottom: '1rem' }}>
              "{item.sentence}"
            </p>

            <button
              className="speaker-btn"
              onClick={() => {
                playPopSound();
                speakText(`${item.letter}. ${item.word}. ${item.sentence}`);
              }}
            >
              <Volume2 size={24} /> Hear Pronunciation
            </button>
          </div>
        </div>
      ) : (
        /* Quiz Mode */
        quizQuestion && (
          <div className="quiz-box">
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#facc15', marginBottom: '0.5rem' }}>
              Score: ⭐ {quizScore}
            </div>

            <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>
              Which letter is for <span style={{ color: '#38bdf8' }}>{quizQuestion.target.word}</span>?
            </h2>

            <div style={{ fontSize: '5rem', margin: '1rem 0' }}>
              {quizQuestion.target.emoji}
            </div>

            <button
              className="speaker-btn"
              style={{ marginBottom: '1.5rem', padding: '0.5rem 1.2rem', fontSize: '1rem' }}
              onClick={() => speakText(`Which letter is for ${quizQuestion.target.word}?`)}
            >
              <Volume2 size={20} /> Repeat Question
            </button>

            <div className="quiz-options">
              {quizQuestion.options.map((opt) => (
                <button
                  key={opt.letter}
                  className="quiz-opt-btn"
                  style={{ backgroundColor: opt.color }}
                  onClick={() => handleAnswer(opt)}
                >
                  {opt.letter}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
