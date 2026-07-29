import React, { useState } from 'react';
import { NUMBERS } from '../data/gameData';
import { speakText, playPopSound, playSuccessChime, playTryAgainSound } from '../utils/audio';
import { Volume2, ArrowLeft, Hash } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function NumberGame({ onBack, onAddStar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [poppedCount, setPoppedCount] = useState(0);
  const [gameMode, setGameMode] = useState('explore'); // 'explore' | 'quiz'
  const [quizQuestion, setQuizQuestion] = useState(null);

  const numObj = NUMBERS[selectedIdx];

  const handleSelectNumber = (index) => {
    setSelectedIdx(index);
    setPoppedCount(0);
    playPopSound();
    const sel = NUMBERS[index];
    speakText(`Number ${sel.number}! Let's count ${sel.word} ${sel.itemName}!`);
  };

  const handlePopItem = (itemIndex) => {
    playPopSound();
    const nextCount = poppedCount + 1;
    setPoppedCount(nextCount);
    speakText(`${nextCount}`);

    if (nextCount === numObj.number) {
      playSuccessChime();
      confetti({ particleCount: 40, spread: 50 });
      onAddStar();
      speakText(`Great job! You counted ${numObj.word} ${numObj.itemName}!`);
    }
  };

  const startQuiz = () => {
    setGameMode('quiz');
    generateQuiz();
  };

  const generateQuiz = () => {
    const targetIdx = Math.floor(Math.random() * NUMBERS.length);
    const target = NUMBERS[targetIdx];

    const options = [target];
    while (options.length < 4) {
      const rand = NUMBERS[Math.floor(Math.random() * NUMBERS.length)];
      if (!options.find(o => o.number === rand.number)) {
        options.push(rand);
      }
    }
    options.sort(() => Math.random() - 0.5);

    setQuizQuestion({ target, options });
    speakText(`How many ${target.itemName} do you see? Count them!`);
  };

  const handleQuizAnswer = (option) => {
    if (option.number === quizQuestion.target.number) {
      playSuccessChime();
      confetti({ particleCount: 50, spread: 60 });
      onAddStar();
      speakText(`Correct! There are ${option.word} ${quizQuestion.target.itemName}!`);
      setTimeout(generateQuiz, 1500);
    } else {
      playTryAgainSound();
      speakText(`Try again! Count carefully!`);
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
            style={{ background: gameMode === 'explore' ? '#facc15' : 'rgba(255,255,255,0.1)', color: gameMode === 'explore' ? '#0f172a' : '#fff' }}
          >
            🔢 Count 1 to 10
          </button>
          <button
            className="back-btn"
            onClick={startQuiz}
            style={{ background: gameMode === 'quiz' ? '#4ade80' : 'rgba(255,255,255,0.1)', color: gameMode === 'quiz' ? '#0f172a' : '#fff' }}
          >
            🎯 Counting Quiz
          </button>
        </div>
      </div>

      {gameMode === 'explore' ? (
        <div>
          {/* Number selector bar */}
          <div className="grid-letters" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))' }}>
            {NUMBERS.map((n, idx) => (
              <button
                key={n.number}
                className={`letter-btn ${selectedIdx === idx ? 'active' : ''}`}
                style={{ backgroundColor: n.color }}
                onClick={() => handleSelectNumber(idx)}
              >
                {n.number}
              </button>
            ))}
          </div>

          <div className="showcase-card" style={{ '--accent-color': numObj.color }}>
            <div style={{ fontSize: '5rem', fontWeight: 800, color: numObj.color }}>
              {numObj.number}
            </div>
            
            <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: '0.5rem 0' }}>
              {numObj.word} ({numObj.itemName})
            </h2>

            <p style={{ color: '#cbd5e1', fontSize: '1.2rem', marginBottom: '1rem' }}>
              Tap each {numObj.emoji} to count aloud!
            </p>

            {/* Interactive Items to Tap & Count */}
            <div className="balloon-grid">
              {Array.from({ length: numObj.number }).map((_, i) => (
                <div
                  key={i}
                  className="balloon-item"
                  style={{
                    backgroundColor: i < poppedCount ? 'rgba(255,255,255,0.2)' : numObj.color,
                    opacity: i < poppedCount ? 0.4 : 1,
                    transform: i < poppedCount ? 'scale(0.8)' : 'scale(1)'
                  }}
                  onClick={() => handlePopItem(i)}
                >
                  {numObj.emoji}
                </div>
              ))}
            </div>

            <button
              className="speaker-btn"
              onClick={() => {
                playPopSound();
                speakText(`Number ${numObj.number}. ${numObj.word} ${numObj.itemName}!`);
              }}
            >
              <Volume2 size={24} /> Hear Number
            </button>
          </div>
        </div>
      ) : (
        /* Counting Quiz */
        quizQuestion && (
          <div className="quiz-box">
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
              How many <span style={{ color: '#facc15' }}>{quizQuestion.target.itemName}</span> do you see?
            </h2>

            <div className="balloon-grid" style={{ justifyContent: 'center', margin: '1.5rem 0' }}>
              {Array.from({ length: quizQuestion.target.number }).map((_, i) => (
                <div key={i} style={{ fontSize: '3.5rem', animation: 'bounce 2s infinite' }}>
                  {quizQuestion.target.emoji}
                </div>
              ))}
            </div>

            <div className="quiz-options">
              {quizQuestion.options.map((opt) => (
                <button
                  key={opt.number}
                  className="quiz-opt-btn"
                  style={{ backgroundColor: opt.color }}
                  onClick={() => handleQuizAnswer(opt)}
                >
                  {opt.number}
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
