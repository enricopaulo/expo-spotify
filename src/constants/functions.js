import { Image } from 'react-native';
import { Asset } from 'expo-asset';
import * as Font from 'expo-font';

import preloadFonts from './preloadFonts';
import preloadImages from './preloadImages';

// cache fonts
// /////////////////////////////////////////////////////////////////////////////
const cacheFonts = (fonts) => fonts.map((font) => Font.loadAsync(font));

// cache images
// /////////////////////////////////////////////////////////////////////////////
const cacheImages = (images) =>
  Object.values(images).map((image) => {
    if (typeof image === 'string') {
      return Image.prefetch(image);
    }

    return Asset.fromModule(image).downloadAsync();
  });

// preload async
// /////////////////////////////////////////////////////////////////////////////
const loadAssetsAsync = async () => {
  // preload assets
  const fontAssets = cacheFonts(preloadFonts);
  const imageAssets = cacheImages(preloadImages);

  // promise load all
  return Promise.all([...fontAssets, ...imageAssets]);
};

// format seconds
// /////////////////////////////////////////////////////////////////////////////
const formatTime = (sec) => {
  const padTime = (num, size) => `000${num}`.slice(size * -1);
  const time = parseFloat(sec).toFixed(3);
  const minutes = Math.floor(time / 60) % 60;
  const seconds = Math.floor(time - minutes * 60);

  return `${padTime(minutes, 1)}:${padTime(seconds, 2)}`;
};

// generate unique ID for songs
// /////////////////////////////////////////////////////////////////////////////
const generateSongId = () => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  return `${timestamp}-${random}`;
};

// get song identifier (ID if available, otherwise title-artist-album)
// /////////////////////////////////////////////////////////////////////////////
const getSongIdentifier = (song) => {
  if (!song) return null;
  return song.id || `${song.title}-${song.artist}-${song.album}`;
};

// compare two songs by ID (if available) or by title/artist/album
// /////////////////////////////////////////////////////////////////////////////
const compareSongs = (song1, song2) => {
  if (!song1 || !song2) return false;

  // If both have IDs, compare by ID
  if (song1.id && song2.id) {
    return song1.id === song2.id;
  }

  // Fallback to title/artist/album comparison
  return (
    song1.title === song2.title &&
    song1.artist === song2.artist &&
    song1.album === song2.album
  );
};

export default {
  cacheFonts,
  cacheImages,
  loadAssetsAsync,
  formatTime,
  generateSongId,
  getSongIdentifier,
  compareSongs
};
