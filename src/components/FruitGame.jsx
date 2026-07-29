import React, { useState } from 'react';
import { FRUITS_VEGGIES } from '../data/gameData';
import { speakText, playPopSound, playSuccessChime, playTryAgainSound } from '../utils/audio';
import { Volume2, ArrowLeft, Apple } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FruitGame({ onBack, onAddStar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [gameMode, setGameMode] = useState('explore');
  const [quizQuestion, setQuizQuestion] = useState(null);

  const currentItem = FRUITS_VEGGIES[selectedIdx];

  const handleSelectFruit = (idx) => {
    setSelectedIdx(idx);
    playPopSound();
    const item = FRUITS_VEGGIES[idx];
    speakText(`${item.name}! A healthy ${item.type}. ${item.fact}`);
  };

  const startQuiz = () => {
    setGameMode('quiz');
    generateQuiz();
  };

  const generateQuiz = () => {
    const targetIdx = Math.floor(Math.random() * FRUITS_VEGGIES.length);
    const target = FRUITS_VEGGIES[targetIdx];

    const options = [target];
    while (options.length < 4) {
      const rand = FRUITS_VEGGIES[Math.floor(Math.random() * FRUITS_VEGGIES.length)];
      if (!options.find(o => o.name === rand.name)) {
        options.push(rand);
      }
    }
    options.sort(() => Math.random() - 0.5);

    setQuizQuestion({ target, options });
    speakText(`Which one is a ${target.name}?`);
  };

  const handleQuizAnswer = (option) => {
    if (option.name === quizQuestion.target.name) {
      playSuccessChime();
      confetti({ particleCount: 50, spread: 60 });
      onAddStar();
      speakText(`Yummy! That is a delicious ${option.name}!`);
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
            style={{ background: gameMode === 'explore' ? '#ef4444' : 'rgba(255,255,255,0.1)' }}
          >
            🍎 Yummy Foods
          </button>
          <button
            className="back-btn"
            onClick={startQuiz}
            style={{ background: gameMode === 'quiz' ? '#4ade80' : 'rgba(255,255,255,0.1)' }}
          >
            🎯 Food Quiz
          </button>
        </div>
      </div>

      {gameMode === 'explore' ? (
        <div>
          {/* Fruits & Veggies Selector */}
          <div className="grid-letters" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))' }}>
            {FRUITS_VEGGIES.map((f, idx) => (
              <button
                key={f.name}
                className={`letter-btn ${selectedIdx === idx ? 'active' : ''}`}
                style={{ backgroundColor: f.color }}
                onClick={() => handleSelectFruit(idx)}
              >
                {f.emoji}
              </button>
            ))}
          </div>

          <div className="showcase-card" style={{ '--accent-color': currentItem.color }}>
            <div className="showcase-emoji" style={{ fontSize: '7rem' }}>
              {currentItem.emoji}
            </div>

            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.3rem' }}>
              {currentItem.name}
            </h2>

            <span
              style={{
                background: 'rgba(255,255,255,0.15)',
                padding: '0.3rem 1rem',
                borderRadius: '9999px',
                fontSize: '1rem',
                color: currentItem.color,
                fontWeight: 700,
                marginBottom: '1rem'
              }}
            >
              Healthy {currentItem.type}
            </span>

            <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '1.5rem' }}>
              "{currentItem.fact}"
            </p>

            <button
              className="speaker-btn"
              onClick={() => {
                playPopSound();
                speakText(`${currentItem.name}. ${currentItem.fact}`);
              }}
            >
              <Volume2 size={24} /> Hear Food Name
            </button>
          </div>
        </div>
      ) : (
        /* Quiz */
        quizQuestion && (
          <div className="quiz-box">
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem' }}>
              Which one is a <span style={{ color: quizQuestion.target.color }}>{quizQuestion.target.name}</span>?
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
