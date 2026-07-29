import React, { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import AlphabetGame from './components/AlphabetGame';
import NumberGame from './components/NumberGame';
import ColorGame from './components/ColorGame';
import ShapeGame from './components/ShapeGame';
import AnimalGame from './components/AnimalGame';
import FruitGame from './components/FruitGame';
import VehicleGame from './components/VehicleGame';
import PianoGame from './components/PianoGame';
import MathGame from './components/MathGame';
import StickerReward from './components/StickerReward';
import Logo from './components/Logo';
import { Star, Volume2, VolumeX, RefreshCw } from 'lucide-react';
import { speakText, playPopSound, getMuted, setMuted } from './utils/audio';
import { updateActiveProfile } from './utils/profileStorage';

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [activeProfile, setActiveProfile] = useState(null);
  const [activeMode, setActiveMode] = useState('menu');
  const [mascotMessage, setMascotMessage] = useState('');
  const [muted, setMutedState] = useState(getMuted());

  const handleToggleMute = () => {
    const nextState = !muted;
    setMutedState(nextState);
    setMuted(nextState);
  };

  const handleSelectProfile = (profile) => {
    setActiveProfile(profile);
    setGameStarted(true);
    setActiveMode('menu');
    const msg = `Hi ${profile.name}! I am Barnaby Bear 🐻! Pick any game to start playing!`;
    setMascotMessage(msg);
  };

  const handleSwitchProfile = () => {
    playPopSound();
    setGameStarted(false);
    setActiveProfile(null);
    speakText('Choose or create an explorer profile!');
  };

  const handleAddStar = () => {
    if (!activeProfile) return;
    const newStars = (activeProfile.stars || 0) + 1;
    const updated = { ...activeProfile, stars: newStars };
    setActiveProfile(updated);
    updateActiveProfile({ stars: newStars });
  };

  const handleUnlockSticker = (stickerName) => {
    if (!activeProfile) return;
    const currentList = activeProfile.unlockedStickers || [];
    if (!currentList.includes(stickerName)) {
      const newList = [...currentList, stickerName];
      const updated = { ...activeProfile, unlockedStickers: newList };
      setActiveProfile(updated);
      updateActiveProfile({ unlockedStickers: newList });
    }
  };

  const handleSelectMode = (mode, labelText, speech) => {
    playPopSound();
    setActiveMode(mode);
    setMascotMessage(speech);
    speakText(speech);
  };

  const pName = activeProfile ? activeProfile.name : 'Explorer';
  const pAvatar = activeProfile ? activeProfile.avatar : '🐻';
  const pStars = activeProfile ? activeProfile.stars : 0;
  const pStickers = activeProfile ? (activeProfile.unlockedStickers || []) : [];

  const modes = [
    {
      id: 'alphabet',
      title: 'Alphabet Adventure',
      desc: 'Learn A-Z, phonic sounds & words!',
      icon: '🔤',
      cardClass: 'card-blue',
      speech: `Hey ${pName}, let us learn ABCs with phonic sounds and words!`
    },
    {
      id: 'number',
      title: 'Number Kingdom',
      desc: 'Count 1 to 20 with popping items!',
      icon: '🔢',
      cardClass: 'card-yellow',
      speech: `Hey ${pName}, let us count 1 to 20 together!`
    },
    {
      id: 'math',
      title: 'Math Explorer',
      desc: 'Fun addition & subtraction with apples!',
      icon: '🧮',
      cardClass: 'card-purple',
      speech: `Hey ${pName}, let us solve fun apple math puzzles!`
    },
    {
      id: 'fruit',
      title: 'Yummy Foods',
      desc: 'Explore fruits & veggies for healthy kids!',
      icon: '🍎',
      cardClass: 'card-pink',
      speech: `Hey ${pName}, let us learn about delicious fruits and vegetables!`
    },
    {
      id: 'vehicle',
      title: 'Vehicles & Space',
      desc: 'Rockets, cars, buses & honks!',
      icon: '🚀',
      cardClass: 'card-blue',
      speech: `Hey ${pName}, let us explore fast rockets, cars, and vehicles!`
    },
    {
      id: 'piano',
      title: 'Color Piano & Music',
      desc: 'Play rainbow piano notes & tunes!',
      icon: '🎹',
      cardClass: 'card-orange',
      speech: `Hey ${pName}, let us play rainbow piano notes and songs!`
    },
    {
      id: 'color',
      title: 'Color Safari',
      desc: 'Discover bright rainbow colors!',
      icon: '🎨',
      cardClass: 'card-purple',
      speech: `Hey ${pName}, let us explore bright rainbow colors!`
    },
    {
      id: 'shape',
      title: 'Shape Quest',
      desc: 'Explore circles, squares & stars!',
      icon: '🔺',
      cardClass: 'card-pink',
      speech: `Hey ${pName}, let us find circles, squares, stars, and hearts!`
    },
    {
      id: 'animal',
      title: 'Animal World',
      desc: 'Meet zoo animals & hear their sounds!',
      icon: '🐾',
      cardClass: 'card-green',
      speech: `Hey ${pName}, let us meet cute zoo animals and hear their sounds!`
    },
    {
      id: 'stickers',
      title: 'Sticker Room',
      desc: 'View stars & unlock trophy badges!',
      icon: '🏆',
      cardClass: 'card-yellow',
      speech: `Welcome to your Trophy Room, ${pName}! Look at all your stars!`
    }
  ];

  return (
    <div className="game-app">
      {/* Header */}
      <header className="game-header">
        <div
          className="brand-title"
          onClick={() => {
            playPopSound();
            if (gameStarted) {
              setActiveMode('menu');
              speakText(`Welcome back to Kidley menu, ${pName}!`);
            }
          }}
        >
          <Logo size={46} />
          <span className="brand-text">Kidley</span>
        </div>

        <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
          {/* Mute Toggle Button */}
          <button
            onClick={handleToggleMute}
            className="score-badge"
            style={{
              background: muted ? '#27272a' : '#18181b',
              borderColor: muted ? '#ef4444' : '#475569',
              color: muted ? '#ef4444' : '#e2e8f0',
              padding: '0.5rem 1rem'
            }}
            title={muted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
            <span style={{ fontSize: '1rem' }}>{muted ? 'Muted' : 'Sound On'}</span>
          </button>

          {gameStarted && (
            <>
              {/* Profile Avatar & Name Switcher */}
              <div
                onClick={handleSwitchProfile}
                title="Switch Explorer Profile"
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: '#e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: '#18181b',
                  padding: '0.45rem 1rem',
                  borderRadius: '9999px',
                  border: '2px solid #475569',
                  cursor: 'pointer'
                }}
              >
                <span style={{ fontSize: '1.4rem' }}>{pAvatar}</span>
                <span>{pName}</span>
                <RefreshCw size={16} style={{ marginLeft: '4px', opacity: 0.8 }} />
              </div>

              {/* Stars Score Badge */}
              <div
                className="score-badge"
                onClick={() => {
                  playPopSound();
                  setActiveMode('stickers');
                  speakText(`${pName}, you have ${pStars} stars!`);
                }}
              >
                <Star size={24} fill="#e2e8f0" color="#cbd5e1" />
                <span>{pStars} Stars</span>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="game-container">
        {!gameStarted ? (
          <WelcomeScreen onSelectProfile={handleSelectProfile} />
        ) : (
          <div>
            {/* Mascot Banner Guide */}
            <div
              className="mascot-banner"
              onClick={() => {
                playPopSound();
                speakText(mascotMessage);
              }}
              style={{ cursor: 'pointer' }}
            >
              <div className="mascot-avatar">{pAvatar}</div>
              <div className="mascot-speech">
                "{mascotMessage}"
              </div>
              <Volume2 size={24} style={{ color: muted ? '#64748b' : '#cbd5e1', marginLeft: 'auto', flexShrink: 0 }} />
            </div>

            {activeMode === 'menu' && (
              <div>
                <div style={{ textAlign: 'center', margin: '1rem 0 2rem' }}>
                  <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: '#ffffff' }}>
                    Ready to Play, <span style={{ color: '#cbd5e1' }}>{pName}</span>? 🚀
                  </h1>
                </div>

                <div className="modes-grid">
                  {modes.map((m) => (
                    <div
                      key={m.id}
                      className={`mode-card ${m.cardClass}`}
                      onClick={() => handleSelectMode(m.id, m.title, m.speech)}
                    >
                      <div className="mode-icon">{m.icon}</div>
                      <h2 className="mode-title">{m.title}</h2>
                      <p className="mode-desc">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeMode === 'alphabet' && (
              <AlphabetGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'number' && (
              <NumberGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'math' && (
              <MathGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'fruit' && (
              <FruitGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'vehicle' && (
              <VehicleGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'piano' && (
              <PianoGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'color' && (
              <ColorGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'shape' && (
              <ShapeGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'animal' && (
              <AnimalGame
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
                onAddStar={handleAddStar}
              />
            )}

            {activeMode === 'stickers' && (
              <StickerReward
                stars={pStars}
                playerName={pName}
                playerAvatar={pAvatar}
                unlockedStickers={pStickers}
                onUnlockSticker={handleUnlockSticker}
                onBack={() => {
                  setActiveMode('menu');
                  setMascotMessage(`Pick another game to play, ${pName}!`);
                }}
              />
            )}
          </div>
        )}
      </main>

      <footer className="game-footer">
        🚀 Kidley — Multi-Profile Early Learning Space Game for Kids 🚀
      </footer>
    </div>
  );
}
