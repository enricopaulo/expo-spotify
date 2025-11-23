import React from 'react';

export default React.createContext({
  currentSongData: null,
  isLoading: true,
  queue: [],
  showMusicBar: true,
  showMusicMenu: true,
  showQueue: false,
  updateState: () => {},
  toggleQueue: () => {},
  addToQueue: () => {},
  addToQueueFront: () => {},
  removeFromQueue: () => {},
  clearQueue: () => {},
  playNextSong: () => {}
});
