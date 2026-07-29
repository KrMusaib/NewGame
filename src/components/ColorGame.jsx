import React, { useState } from 'react';
import { COLORS } from '../data/gameData';
import { speakText, playPopSound, playSuccessChime, playTryAgainSound } from '../utils/audio';
import { Volume2, ArrowLeft, Palette } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ColorGame({ onBack, onAddStar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [gameMode, setGameMode] = useState('explore');
  const [quizQuestion, setQuizQuestion] = useState(null);

  const currentColor = COLORS[selectedIdx];

  const handleSelectColor = (idx) => {
    setSelectedIdx(idx);
    playPopSound();
    const c = COLORS[idx];
    speakText(`This is the color ${c.name}! Like a ${c.sample}`);
  };

  const startQuiz = () => {
    setGameMode('quiz');
    generateQuiz();
  };

  const generateQuiz = () => {
    const targetIdx = Math.floor(Math.random() * COLORS.length);
    const target = COLORS[targetIdx];

    const options = [target];
    while (options.length < 4) {
      const rand = COLORS[Math.floor(Math.random() * COLORS.length)];
      if (!options.find(o => o.name === rand.name)) {
        options.push(rand);
      }
    }
    options.sort(() => Math.random() - 0.5);

    setQuizQuestion({ target, options });
    speakText(`Find the color ${target.name}!`);
  };

  const handleQuizAnswer = (option) => {
    if (option.name === quizQuestion.target.name) {
      playSuccessChime();
      confetti({ particleCount: 50, spread: 60 });
      onAddStar();
      speakText(`Hooray! That is ${option.name}!`);
      setTimeout(generateQuiz, 1500);
    } else {
      playTryAgainSound();
      speakText(`Try again! Tap on ${quizQuestion.target.name}`);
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
            className="back-btn"
            onClick={() => setGameMode('explore')}
            style={{ background: gameMode === 'explore' ? '#c084fc' : 'rgba(255,255,255,0.1)' }}
          >
            🎨 Learn Colors
          </button>
          <button
            className="back-btn"
            onClick={startQuiz}
            style={{ background: gameMode === 'quiz' ? '#fb923c' : 'rgba(255,255,255,0.1)' }}
          >
            🎯 Color Quiz
          </button>
        </div>
      </div>

      {gameMode === 'explore' ? (
        <div>
          {/* Colors Bar */}
          <div className="grid-letters" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))' }}>
            {COLORS.map((c, idx) => (
              <button
                key={c.name}
                className={`letter-btn ${selectedIdx === idx ? 'active' : ''}`}
                style={{ backgroundColor: c.hex }}
                onClick={() => handleSelectColor(idx)}
              >
                {c.emoji}
              </button>
            ))}
          </div>

          <div className="showcase-card" style={{ '--accent-color': currentColor.hex }}>
            <div
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                backgroundColor: currentColor.hex,
                boxShadow: '0 0 30px ' + currentColor.hex,
                margin: '1rem 0'
              }}
            ></div>

            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              {currentColor.name}
            </h2>

            <div style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>
              {currentColor.sample}
            </div>

            <button
              className="speaker-btn"
              onClick={() => {
                playPopSound();
                speakText(`Color ${currentColor.name}`);
              }}
            >
              <Volume2 size={24} /> Hear Color Name
            </button>
          </div>
        </div>
      ) : (
        /* Color Quiz */
        quizQuestion && (
          <div className="quiz-box">
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem' }}>
              Which balloon is <span style={{ color: quizQuestion.target.hex }}>{quizQuestion.target.name}</span>?
            </h2>

            <button
              className="speaker-btn"
              style={{ marginBottom: '1.5rem', padding: '0.5rem 1.2rem', fontSize: '1rem' }}
              onClick={() => speakText(`Find the color ${quizQuestion.target.name}`)}
            >
              <Volume2 size={20} /> Listen
            </button>

            <div className="quiz-options">
              {quizQuestion.options.map((opt) => (
                <button
                  key={opt.name}
                  className="quiz-opt-btn"
                  style={{ backgroundColor: opt.hex, height: '90px', fontSize: '1.4rem' }}
                  onClick={() => handleQuizAnswer(opt)}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
