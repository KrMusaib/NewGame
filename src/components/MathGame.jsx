import React, { useState, useEffect } from 'react';
import { speakText, playPopSound, playSuccessChime, playTryAgainSound } from '../utils/audio';
import { ArrowLeft, Calculator, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MathGame({ onBack, onAddStar }) {
  const [problem, setProblem] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    generateProblem();
  }, []);

  const generateProblem = () => {
    const isAddition = Math.random() > 0.3;
    let n1, n2, ans, symbol;

    if (isAddition) {
      n1 = Math.floor(Math.random() * 5) + 1;
      n2 = Math.floor(Math.random() * 5) + 1;
      ans = n1 + n2;
      symbol = '+';
    } else {
      n1 = Math.floor(Math.random() * 5) + 3;
      n2 = Math.floor(Math.random() * (n1 - 1)) + 1;
      ans = n1 - n2;
      symbol = '-';
    }

    const options = [ans];
    while (options.length < 4) {
      const rand = Math.floor(Math.random() * 10) + 1;
      if (!options.includes(rand)) {
        options.push(rand);
      }
    }
    options.sort(() => Math.random() - 0.5);

    setProblem({ n1, n2, ans, symbol, options });
    speakText(`What is ${n1} ${symbol === '+' ? 'plus' : 'minus'} ${n2}?`);
  };

  const handleAnswer = (val) => {
    if (val === problem.ans) {
      playSuccessChime();
      confetti({ particleCount: 50, spread: 60 });
      onAddStar();
      setScore(prev => prev + 1);
      speakText(`Awesome! ${problem.n1} ${problem.symbol === '+' ? 'plus' : 'minus'} ${problem.n2} equals ${val}!`);
      setTimeout(generateProblem, 1500);
    } else {
      playTryAgainSound();
      speakText(`Try again! Count the items carefully!`);
    }
  };

  return (
    <div>
      <div className="activity-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={20} /> Main Menu
        </button>

        <div className="score-badge" style={{ background: '#4ade80', color: '#0f172a', border: '3px solid #16a34a' }}>
          ⭐ Math Score: {score}
        </div>
      </div>

      {problem && (
        <div className="quiz-box" style={{ borderColor: '#38bdf8' }}>
          <Calculator size={50} style={{ color: '#38bdf8', marginBottom: '0.5rem' }} />
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            Visual Math Explorer
          </h2>

          {/* Visual Equation Card */}
          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '28px',
              padding: '1.5rem',
              margin: '1rem 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              fontSize: '2.5rem',
              flexWrap: 'wrap'
            }}
          >
            <div>
              {Array.from({ length: problem.n1 }).map((_, i) => (
                <span key={i} style={{ display: 'inline-block', margin: '0 2px' }}>🍎</span>
              ))}
              <div style={{ fontSize: '1.5rem', color: '#facc15', fontWeight: 700 }}>{problem.n1}</div>
            </div>

            <div style={{ fontSize: '3rem', fontWeight: 800, color: '#f472b6' }}>
              {problem.symbol}
            </div>

            <div>
              {Array.from({ length: problem.n2 }).map((_, i) => (
                <span key={i} style={{ display: 'inline-block', margin: '0 2px' }}>🍎</span>
              ))}
              <div style={{ fontSize: '1.5rem', color: '#facc15', fontWeight: 700 }}>{problem.n2}</div>
            </div>

            <div style={{ fontSize: '3rem', fontWeight: 800, color: '#38bdf8' }}>= ?</div>
          </div>

          <div className="quiz-options">
            {problem.options.map((opt) => (
              <button
                key={opt}
                className="quiz-opt-btn"
                style={{ backgroundColor: '#38bdf8' }}
                onClick={() => handleAnswer(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
