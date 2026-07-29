import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Play, UserPlus, RefreshCw, Trash2, Star } from 'lucide-react';
import { speakText, playFanfare, playPopSound } from '../utils/audio';
import { getProfiles, getOrCreateProfile, deleteProfile, AVATARS } from '../utils/profileStorage';

export default function WelcomeScreen({ onSelectProfile }) {
  const [profiles, setProfiles] = useState([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🐻');
  const [mode, setMode] = useState('select');

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = () => {
    const list = getProfiles();
    setProfiles(list);
    if (list.length === 0) {
      setMode('create');
    }
  };

  const handlePickProfile = (prof) => {
    playFanfare();
    speakText(`Welcome back, ${prof.name}! Let's continue your space adventure!`);
    onSelectProfile(prof);
  };

  const handleCreateProfile = (e) => {
    e.preventDefault();
    if (!newPlayerName.trim()) return;

    const prof = getOrCreateProfile(newPlayerName, selectedAvatar);
    playFanfare();
    speakText(`Welcome to Kidley, ${prof.name}! Let's start learning!`);
    onSelectProfile(prof);
  };

  const handleDeleteProfile = (e, id, name) => {
    e.stopPropagation();
    deleteProfile(id);
    loadProfiles();
    speakText(`Deleted ${name}'s profile.`);
  };

  return (
    <div className="welcome-card">
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <Logo size={90} />
      </div>

      <h1 style={{ fontSize: '3.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
        Welcome to <span style={{ color: '#cbd5e1' }}>Kidley</span>!
      </h1>

      <p style={{ fontSize: '1.3rem', color: '#cbd5e1', marginBottom: '1.5rem' }}>
        Multi-Profile Learning Game 🚀
      </p>

      {mode === 'select' && profiles.length > 0 ? (
        <div>
          <h3 style={{ fontSize: '1.4rem', color: '#cbd5e1', marginBottom: '1rem' }}>
            Choose Your Explorer Profile:
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            {profiles.map((prof) => (
              <div
                key={prof.id}
                onClick={() => handlePickProfile(prof)}
                style={{
                  background: '#18181b',
                  border: '2px solid #475569',
                  borderRadius: '24px',
                  padding: '1rem 1.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ fontSize: '2.5rem' }}>{prof.avatar || '🐻'}</div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff' }}>
                      {prof.name}
                    </div>
                    <div style={{ fontSize: '0.95rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Star size={14} fill="#cbd5e1" /> {prof.stars || 0} Stars Earned
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <span className="start-btn" style={{ padding: '0.5rem 1.2rem', fontSize: '1.1rem' }}>
                    Play ▶
                  </span>
                  <button
                    onClick={(e) => handleDeleteProfile(e, prof.id, prof.name)}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.4rem' }}
                    title="Delete Profile"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            className="back-btn"
            onClick={() => setMode('create')}
            style={{ background: '#334155', color: '#ffffff', borderColor: '#475569', width: '100%' }}
          >
            <UserPlus size={20} /> Create New Explorer Profile
          </button>
        </div>
      ) : (
        /* Create Profile Mode */
        <form onSubmit={handleCreateProfile}>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#cbd5e1', marginBottom: '0.5rem' }}>
            Choose Your Avatar:
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
            {AVATARS.map((av) => (
              <button
                key={av}
                type="button"
                onClick={() => {
                  playPopSound();
                  setSelectedAvatar(av);
                }}
                style={{
                  fontSize: '2.2rem',
                  background: selectedAvatar === av ? '#334155' : '#18181b',
                  border: selectedAvatar === av ? '2px solid #94a3b8' : '2px solid #27272a',
                  borderRadius: '50%',
                  width: '55px',
                  height: '55px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {av}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#cbd5e1' }}>
            Enter Explorer Name:
          </div>

          <input
            type="text"
            className="kid-name-input"
            placeholder="e.g. Leo, Mia, Sam..."
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            maxLength={20}
            autoFocus
            required
          />

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
            {profiles.length > 0 && (
              <button
                type="button"
                className="back-btn"
                onClick={() => setMode('select')}
                style={{ padding: '0.8rem 1.5rem', fontSize: '1.2rem' }}
              >
                Back to Profiles
              </button>
            )}

            <button type="submit" className="start-btn">
              <Play size={28} fill="#f1f5f9" /> START GAME
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
