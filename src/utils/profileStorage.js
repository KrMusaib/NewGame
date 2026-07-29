// LocalStorage Manager for Multi-Profile Persistence in Kidley

const STORAGE_KEY = 'kidley_profiles';
const ACTIVE_PROFILE_KEY = 'kidley_active_profile_id';

// Default Avatars for Kids
export const AVATARS = ['🐻', '🦁', '🦊', '🐰', '🐼', '🐘', '🦄', '🚀', '🐱', '🐶'];

// Get all profiles from LocalStorage
export function getProfiles() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

// Save profiles list to LocalStorage
export function saveProfiles(profiles) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  } catch (e) {}
}

// Get or Create a Profile by Name
export function getOrCreateProfile(name, avatar = '🐻') {
  const profiles = getProfiles();
  const existing = profiles.find(p => p.name.toLowerCase() === name.trim().toLowerCase());

  if (existing) {
    setActiveProfileId(existing.id);
    return existing;
  }

  const newProfile = {
    id: 'prof_' + Date.now(),
    name: name.trim() || 'Explorer',
    avatar: avatar || AVATARS[Math.floor(Math.random() * AVATARS.length)],
    stars: 5,
    unlockedStickers: ['Super Star'],
    createdAt: new Date().toISOString()
  };

  profiles.push(newProfile);
  saveProfiles(profiles);
  setActiveProfileId(newProfile.id);
  return newProfile;
}

// Update active profile data (stars, badges)
export function updateActiveProfile(updatedData) {
  const activeId = getActiveProfileId();
  if (!activeId) return;

  const profiles = getProfiles();
  const index = profiles.findIndex(p => p.id === activeId);

  if (index !== -1) {
    profiles[index] = { ...profiles[index], ...updatedData };
    saveProfiles(profiles);
  }
}

// Get active profile ID
export function getActiveProfileId() {
  return localStorage.getItem(ACTIVE_PROFILE_KEY);
}

// Set active profile ID
export function setActiveProfileId(id) {
  localStorage.setItem(ACTIVE_PROFILE_KEY, id);
}

// Delete Profile
export function deleteProfile(id) {
  let profiles = getProfiles();
  profiles = profiles.filter(p => p.id !== id);
  saveProfiles(profiles);
}
