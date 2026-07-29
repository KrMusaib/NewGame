import React, { useState } from 'react';
import { VEHICLES } from '../data/gameData';
import { speakText, playPopSound, playSuccessChime, playTryAgainSound } from '../utils/audio';
import { Volume2, ArrowLeft, Rocket } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function VehicleGame({ onBack, onAddStar }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [gameMode, setGameMode] = useState('explore');
  const [quizQuestion, setQuizQuestion] = useState(null);

  const currentVehicle = VEHICLES[selectedIdx];

  const handleSelectVehicle = (idx) => {
    setSelectedIdx(idx);
    playPopSound();
    const v = VEHICLES[idx];
    speakText(`${v.name}! ${v.soundText}. ${v.description}`);
  };

  const startQuiz = () => {
    setGameMode('quiz');
    generateQuiz();
  };

  const generateQuiz = () => {
    const targetIdx = Math.floor(Math.random() * VEHICLES.length);
    const target = VEHICLES[targetIdx];

    const options = [target];
    while (options.length < 4) {
      const rand = VEHICLES[Math.floor(Math.random() * VEHICLES.length)];
      if (!options.find(o => o.name === rand.name)) {
        options.push(rand);
      }
    }
    options.sort(() => Math.random() - 0.5);

    setQuizQuestion({ target, options });
    speakText(`Which vehicle goes ${target.soundText}?`);
  };

  const handleQuizAnswer = (option) => {
    if (option.name === quizQuestion.target.name) {
      playSuccessChime();
      confetti({ particleCount: 50, spread: 60 });
      onAddStar();
      speakText(`Vroom! That is a ${option.name}!`);
      setTimeout(generateQuiz, 1500);
    } else {
      playTryAgainSound();
      speakText(`Try again! Which vehicle goes ${quizQuestion.target.soundText}?`);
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
            🚀 Vehicles Explorer
          </button>
          <button
            className="back-btn"
            onClick={startQuiz}
            style={{ background: gameMode === 'quiz' ? '#facc15' : 'rgba(255,255,255,0.1)' }}
          >
            🎯 Vehicle Quiz
          </button>
        </div>
      </div>

      {gameMode === 'explore' ? (
        <div>
          {/* Vehicles Bar */}
          <div className="grid-letters" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))' }}>
            {VEHICLES.map((v, idx) => (
              <button
                key={v.name}
                className={`letter-btn ${selectedIdx === idx ? 'active' : ''}`}
                style={{ backgroundColor: v.color }}
                onClick={() => handleSelectVehicle(idx)}
              >
                {v.emoji}
              </button>
            ))}
          </div>

          <div className="showcase-card" style={{ '--accent-color': currentVehicle.color }}>
            <div className="showcase-emoji" style={{ fontSize: '7rem' }}>
              {currentVehicle.emoji}
            </div>

            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              {currentVehicle.name}
            </h2>

            <div style={{ fontSize: '1.8rem', color: '#facc15', fontWeight: 700, margin: '0.5rem 0' }}>
              "{currentVehicle.soundText}"
            </div>

            <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '1.5rem' }}>
              {currentVehicle.description}
            </p>

            <button
              className="speaker-btn"
              onClick={() => {
                playPopSound();
                speakText(`${currentVehicle.name} goes ${currentVehicle.soundText}`);
              }}
            >
              <Volume2 size={24} /> Hear Vehicle Sound
            </button>
          </div>
        </div>
      ) : (
        /* Vehicle Quiz */
        quizQuestion && (
          <div className="quiz-box">
            <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>
              Which vehicle goes <span style={{ color: '#facc15' }}>"{quizQuestion.target.soundText}"</span>?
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
