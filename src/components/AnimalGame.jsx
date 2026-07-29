import React, { useState } from 'react';
import { ANIMALS } from '../data/gameData';
import { speakText, playPopSound, playSuccessChime, playTryAgainSound } from '../utils/audio';
import { Volume2, ArrowLeft, HeartHandshake } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AnimalGame({ onBack, onAddStar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [gameMode, setGameMode] = useState('explore');
  const [quizQuestion, setQuizQuestion] = useState(null);

  const currentAnimal = ANIMALS[selectedIdx];

  const handleSelectAnimal = (idx) => {
    setSelectedIdx(idx);
    playPopSound();
    const a = ANIMALS[idx];
    speakText(`${a.name}! ${a.soundText}. ${a.fact}`);
  };

  const startQuiz = () => {
    setGameMode('quiz');
    generateQuiz();
  };

  const generateQuiz = () => {
    const targetIdx = Math.floor(Math.random() * ANIMALS.length);
    const target = ANIMALS[targetIdx];

    const options = [target];
    while (options.length < 4) {
      const rand = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
      if (!options.find(o => o.name === rand.name)) {
        options.push(rand);
      }
    }
    options.sort(() => Math.random() - 0.5);

    setQuizQuestion({ target, options });
    speakText(`Which animal says ${target.soundText}?`);
  };

  const handleQuizAnswer = (option) => {
    if (option.name === quizQuestion.target.name) {
      playSuccessChime();
      confetti({ particleCount: 50, spread: 60 });
      onAddStar();
      speakText(`Yay! The ${option.name} says ${option.soundText}!`);
      setTimeout(generateQuiz, 1500);
    } else {
      playTryAgainSound();
      speakText(`Try again! Which animal says ${quizQuestion.target.soundText}?`);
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
            style={{ background: gameMode === 'explore' ? '#fb923c' : 'rgba(255,255,255,0.1)' }}
          >
            🐾 Animal Safari
          </button>
          <button
            className="back-btn"
            onClick={startQuiz}
            style={{ background: gameMode === 'quiz' ? '#4ade80' : 'rgba(255,255,255,0.1)', color: gameMode === 'quiz' ? '#0f172a' : '#fff' }}
          >
            🎯 Sound Quiz
          </button>
        </div>
      </div>

      {gameMode === 'explore' ? (
        <div>
          {/* Animals Bar */}
          <div className="grid-letters" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))' }}>
            {ANIMALS.map((a, idx) => (
              <button
                key={a.name}
                className={`letter-btn ${selectedIdx === idx ? 'active' : ''}`}
                style={{ backgroundColor: a.color }}
                onClick={() => handleSelectAnimal(idx)}
              >
                {a.emoji}
              </button>
            ))}
          </div>

          <div className="showcase-card" style={{ '--accent-color': currentAnimal.color }}>
            <div className="showcase-emoji" style={{ fontSize: '7rem' }}>
              {currentAnimal.emoji}
            </div>

            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              {currentAnimal.name}
            </h2>

            <div style={{ fontSize: '1.8rem', color: '#facc15', fontWeight: 700, margin: '0.5rem 0' }}>
              "{currentAnimal.soundText}"
            </div>

            <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '1.5rem' }}>
              {currentAnimal.fact}
            </p>

            <button
              className="speaker-btn"
              onClick={() => {
                playPopSound();
                speakText(`${currentAnimal.name} says ${currentAnimal.soundText}!`);
              }}
            >
              <Volume2 size={24} /> Hear Animal Sound
            </button>
          </div>
        </div>
      ) : (
        /* Animal Quiz */
        quizQuestion && (
          <div className="quiz-box">
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>
              Which animal says <span style={{ color: '#facc15' }}>"{quizQuestion.target.soundText}"</span>?
            </h2>

            <button
              className="speaker-btn"
              style={{ marginBottom: '1.5rem', padding: '0.5rem 1.2rem', fontSize: '1rem' }}
              onClick={() => speakText(`Which animal says ${quizQuestion.target.soundText}?`)}
            >
              <Volume2 size={20} /> Listen Sound
            </button>

            <div className="quiz-options">
              {quizQuestion.options.map((opt) => (
                <button
                  key={opt.name}
                  className="quiz-opt-btn"
                  style={{ backgroundColor: opt.color, fontSize: '2.2rem', height: '100px' }}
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
