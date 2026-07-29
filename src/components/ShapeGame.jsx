import React, { useState } from 'react';
import { SHAPES } from '../data/gameData';
import { speakText, playPopSound, playSuccessChime, playTryAgainSound } from '../utils/audio';
import { Volume2, ArrowLeft, Shapes } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ShapeGame({ onBack, onAddStar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [gameMode, setGameMode] = useState('explore');
  const [quizQuestion, setQuizQuestion] = useState(null);

  const currentShape = SHAPES[selectedIdx];

  const handleSelectShape = (idx) => {
    setSelectedIdx(idx);
    playPopSound();
    const s = SHAPES[idx];
    speakText(`${s.name}! ${s.description}`);
  };

  const startQuiz = () => {
    setGameMode('quiz');
    generateQuiz();
  };

  const generateQuiz = () => {
    const targetIdx = Math.floor(Math.random() * SHAPES.length);
    const target = SHAPES[targetIdx];

    const options = [target];
    while (options.length < 4) {
      const rand = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      if (!options.find(o => o.name === rand.name)) {
        options.push(rand);
      }
    }
    options.sort(() => Math.random() - 0.5);

    setQuizQuestion({ target, options });
    speakText(`Which shape is a ${target.name}?`);
  };

  const handleQuizAnswer = (option) => {
    if (option.name === quizQuestion.target.name) {
      playSuccessChime();
      confetti({ particleCount: 50, spread: 60 });
      onAddStar();
      speakText(`Yes! That is a ${option.name}!`);
      setTimeout(generateQuiz, 1500);
    } else {
      playTryAgainSound();
      speakText(`Try again! Find the ${quizQuestion.target.name}`);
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
            style={{ background: gameMode === 'explore' ? '#38bdf8' : 'rgba(255,255,255,0.1)' }}
          >
            🔺 Learn Shapes
          </button>
          <button
            className="back-btn"
            onClick={startQuiz}
            style={{ background: gameMode === 'quiz' ? '#f472b6' : 'rgba(255,255,255,0.1)' }}
          >
            🎯 Shape Quiz
          </button>
        </div>
      </div>

      {gameMode === 'explore' ? (
        <div>
          {/* Shapes Bar */}
          <div className="grid-letters" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))' }}>
            {SHAPES.map((s, idx) => (
              <button
                key={s.name}
                className={`letter-btn ${selectedIdx === idx ? 'active' : ''}`}
                style={{ backgroundColor: s.color }}
                onClick={() => handleSelectShape(idx)}
              >
                {s.emoji}
              </button>
            ))}
          </div>

          <div className="showcase-card" style={{ '--accent-color': currentShape.color }}>
            <div className="showcase-emoji" style={{ fontSize: '7rem' }}>
              {currentShape.emoji}
            </div>

            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              {currentShape.name}
            </h2>

            <p style={{ fontSize: '1.4rem', color: '#cbd5e1', marginBottom: '1.5rem' }}>
              "{currentShape.description}"
            </p>

            <button
              className="speaker-btn"
              onClick={() => {
                playPopSound();
                speakText(`${currentShape.name}. ${currentShape.description}`);
              }}
            >
              <Volume2 size={24} /> Hear Shape Name
            </button>
          </div>
        </div>
      ) : (
        /* Shape Quiz */
        quizQuestion && (
          <div className="quiz-box">
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem' }}>
              Which shape is a <span style={{ color: quizQuestion.target.color }}>{quizQuestion.target.name}</span>?
            </h2>

            <div className="quiz-options">
              {quizQuestion.options.map((opt) => (
                <button
                  key={opt.name}
                  className="quiz-opt-btn"
                  style={{ backgroundColor: opt.color, fontSize: '2.5rem', height: '100px' }}
                  onClick={() => handleQuizAnswer(opt)}
                >
                  {opt.emoji}
                  <div style={{ fontSize: '1rem', marginTop: '0.2rem' }}>{opt.name}</div>
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
