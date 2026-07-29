import React from 'react';
import { ArrowLeft, Trophy } from 'lucide-react';
import { playFanfare, speakText } from '../utils/audio';

export default function StickerReward({ stars, playerName, playerAvatar, unlockedStickers = [], onUnlockSticker, onBack }) {
  const stickers = [
    { name: 'Super Star', icon: '🌟', required: 0, color: '#94a3b8' },
    { name: 'Rocket Champ', icon: '🚀', required: 3, color: '#475569' },
    { name: 'Smart Cookie', icon: '🍪', required: 6, color: '#5c4033' },
    { name: 'Magic Crown', icon: '👑', required: 10, color: '#4c3a51' },
    { name: 'Rainbow Hero', icon: '🌈', required: 15, color: '#334155' },
    { name: 'Gold Trophy', icon: '🏆', required: 20, color: '#3f4e4f' },
    { name: 'Galaxy Master', icon: '🪐', required: 25, color: '#2d4a53' },
    { name: 'Cosmic Genius', icon: '🎓', required: 30, color: '#475569' }
  ];

  const handleStickerTap = (st) => {
    if (stars >= st.required) {
      if (!unlockedStickers.includes(st.name)) {
        onUnlockSticker(st.name);
      }
      playFanfare();
      speakText(`${playerName}, you unlocked the ${st.name} sticker badge! Amazing job!`);
    } else {
      speakText(`${playerName}, earn ${st.required - stars} more stars to unlock ${st.name}!`);
    }
  };

  return (
    <div>
      <div className="activity-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={20} /> Main Menu
        </button>
      </div>

      <div className="showcase-card" style={{ marginBottom: '2rem' }}>
        <Trophy size={60} style={{ color: '#cbd5e1', margin: '0.5rem 0' }} />
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#e2e8f0' }}>
          {playerAvatar || '🐻'} {playerName}'s Trophy Room
        </h2>
        <p style={{ fontSize: '1.4rem', color: '#cbd5e1' }}>
          You have earned <strong style={{ color: '#ffffff' }}>⭐ {stars} Total Stars</strong>!
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.2rem', width: '100%', marginTop: '2rem' }}>
          {stickers.map((st, idx) => {
            const isUnlocked = stars >= st.required || unlockedStickers.includes(st.name);
            return (
              <div
                key={idx}
                onClick={() => handleStickerTap(st)}
                style={{
                  background: isUnlocked ? '#18181b' : '#09090b',
                  border: isUnlocked ? `2px solid #475569` : '2px dashed #27272a',
                  borderRadius: '20px',
                  padding: '1.5rem 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer',
                  opacity: isUnlocked ? 1 : 0.5,
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>
                  {isUnlocked ? st.icon : '🔒'}
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: isUnlocked ? '#f1f5f9' : '#94a3b8' }}>
                  {st.name}
                </div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.3rem' }}>
                  {isUnlocked ? 'Unlocked Badge' : `${st.required} Stars Needed`}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
