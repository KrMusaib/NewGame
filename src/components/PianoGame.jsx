import React, { useState } from 'react';
import { PIANO_KEYS } from '../data/gameData';
import { playNote, speakText } from '../utils/audio';
import { ArrowLeft, Music, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PianoGame({ onBack, onAddStar }) {
  const [lastNote, setLastNote] = useState(null);

  const handleKeyPress = (keyObj) => {
    playNote(keyObj.freq);
    setLastNote(keyObj);
    speakText(keyObj.label);
  };

  const playSong = () => {
    // Twinkle Twinkle Little Star C C G G A A G
    const song = [
      { key: PIANO_KEYS[0], delay: 0 },
      { key: PIANO_KEYS[0], delay: 400 },
      { key: PIANO_KEYS[4], delay: 800 },
      { key: PIANO_KEYS[4], delay: 1200 },
      { key: PIANO_KEYS[5], delay: 1600 },
      { key: PIANO_KEYS[5], delay: 2000 },
      { key: PIANO_KEYS[4], delay: 2400 }
    ];

    speakText('Playing Twinkle Twinkle Little Star!');

    song.forEach((item) => {
      setTimeout(() => {
        handleKeyPress(item.key);
      }, item.delay + 1000);
    });

    setTimeout(() => {
      confetti({ particleCount: 50, spread: 60 });
      onAddStar();
    }, 4000);
  };

  return (
    <div>
      <div className="activity-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={20} /> Main Menu
        </button>

        <button
          className="back-btn"
          onClick={playSong}
          style={{ background: '#facc15', color: '#713f12', border: '3px solid #eab308' }}
        >
          ✨ Play Song (Twinkle Star)
        </button>
      </div>

      <div className="showcase-card" style={{ '--accent-color': '#c084fc' }}>
        <Music size={50} style={{ color: '#c084fc', marginBottom: '0.5rem' }} />
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>
          Color Piano Keyboard 🎹
        </h2>
        <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '2rem' }}>
          Tap the rainbow keys to play musical notes & create your own songs!
        </p>

        {lastNote && (
          <div style={{ fontSize: '2rem', color: lastNote.color, fontWeight: 800, marginBottom: '1.5rem' }}>
            Note: {lastNote.label} ({lastNote.note})
          </div>
        )}

        {/* Rainbow Keyboard Keys */}
        <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap', width: '100%' }}>
          {PIANO_KEYS.map((k) => (
            <button
              key={k.note}
              onClick={() => handleKeyPress(k)}
              style={{
                backgroundColor: k.color,
                border: '4px solid #ffffff',
                borderRadius: '24px',
                width: '75px',
                height: '200px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingBottom: '1.2rem',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '1.4rem',
                cursor: 'pointer',
                boxShadow: '0 10px 0 rgba(0,0,0,0.3)',
                transition: 'all 0.15s ease'
              }}
            >
              <div>{k.label}</div>
              <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{k.note}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
