import React from 'react';
import PropTypes from 'prop-types';
import AsyncStorage from '@react-native-async-storage/async-storage';

// context
import Context from './index';

// constants
import { func, storageKeys } from '../constants';

class AppState extends React.Component {
  constructor() {
    super();

    this.state = {
      currentSongData: null,
      isLoading: true,
      queue: [],
      showMusicBar: true,
      showMusicMenu: true,
      showQueue: false
    };
    this.toggleQueue = this.toggleQueue.bind(this);
    this.updateState = this.updateState.bind(this);
    this.addToQueue = this.addToQueue.bind(this);
    this.addToQueueFront = this.addToQueueFront.bind(this);
    this.removeFromQueue = this.removeFromQueue.bind(this);
    this.loadQueue = this.loadQueue.bind(this);
    this.saveQueue = this.saveQueue.bind(this);
    this.clearQueue = this.clearQueue.bind(this);
    this.playNextSong = this.playNextSong.bind(this);
    this.reorderQueue = this.reorderQueue.bind(this);
    this.setQueue = this.setQueue.bind(this);
  }

  componentDidMount() {
    // Load queue from AsyncStorage on mount
    this.loadQueue();
  }

  getContextValue() {
    const {
      currentSongData,
      isLoading,
      queue,
      showMusicBar,
      showMusicMenu,
      showQueue
    } = this.state;

    return {
      currentSongData,
      isLoading,
      queue,
      showMusicBar,
      showMusicMenu,
      showQueue,
      updateState: this.updateState,
      toggleQueue: this.toggleQueue,
      addToQueue: this.addToQueue,
      addToQueueFront: this.addToQueueFront,
      removeFromQueue: this.removeFromQueue,
      clearQueue: this.clearQueue,
      playNextSong: this.playNextSong,
      reorderQueue: this.reorderQueue,
      setQueue: this.setQueue
    };
  }

  // Set the entire queue (useful for drag and drop reordering)
  setQueue(newQueue) {
    this.setState({ queue: newQueue });
    this.saveQueue(newQueue);
  }

  // Reorder queue items
  reorderQueue(fromIndex, toIndex) {
    if (fromIndex === toIndex) return;

    this.setState((prevState) => {
      const newQueue = [...prevState.queue];
      const [removed] = newQueue.splice(fromIndex, 1);
      newQueue.splice(toIndex, 0, removed);
      this.saveQueue(newQueue);
      return { queue: newQueue };
    });
  }

  clearQueue() {
    this.setState({ queue: [] });
    this.saveQueue([]);
  }

  // Remove song from queue by matching song data (by ID if available)
  removeFromQueue(songData) {
    this.setState((prevState) => {
      const newQueue = prevState.queue.filter(
        (song) => !func.compareSongs(song, songData)
      );
      this.saveQueue(newQueue);
      return { queue: newQueue };
    });
  }

  // Add song to front of queue (play next)
  // Since the currently playing song is not in the queue, simply add to the front
  addToQueueFront(songData) {
    const songWithId = {
      ...songData,
      id: func.generateSongId()
    };

    this.setState((prevState) => {
      const newQueue = [songWithId, ...prevState.queue];
      this.saveQueue(newQueue);
      return { queue: newQueue };
    });
  }

  // Add song to end of queue
  addToQueue(songData) {
    const songWithId = {
      ...songData,
      id: func.generateSongId()
    };
    this.setState((prevState) => {
      const newQueue = [...prevState.queue, songWithId];
      this.saveQueue(newQueue);
      return { queue: newQueue };
    });
  }

  // Load queue from AsyncStorage
  async loadQueue() {
    try {
      const queueJson = await AsyncStorage.getItem(
        storageKeys.QUEUE_STORAGE_KEY
      );
      if (queueJson) {
        const queue = JSON.parse(queueJson);
        this.setState({ queue });
      }
    } catch (error) {
      // Error loading queue
      // console.error('Error loading queue:', error);
    }
  }

  // Save queue to AsyncStorage
  // eslint-disable-next-line class-methods-use-this
  async saveQueue(queue) {
    try {
      await AsyncStorage.setItem(
        storageKeys.QUEUE_STORAGE_KEY,
        JSON.stringify(queue)
      );
    } catch (error) {
      // Error saving queue
      // console.error('Error saving queue:', error);
    }
  }

  updateState(key, value) {
    this.setState({
      [key]: value
    });
  }

  // Auto-play functionality
  playNextSong() {
    this.setState((prevState) => {
      const { queue } = prevState;

      if (queue.length === 0) {
        // No queue, clear current song if it exists
        return { currentSongData: null };
      }

      // Play the first song from queue and remove it
      const nextSong = queue[0];
      const newQueue = queue.slice(1);
      this.saveQueue(newQueue);
      return { currentSongData: nextSong, queue: newQueue };
    });
  }

  toggleQueue() {
    this.setState((prevState) => ({
      showQueue: !prevState.showQueue
    }));
  }

  render() {
    const { children } = this.props;

    return (
      // eslint-disable-next-line react/jsx-no-constructed-context-values
      <Context.Provider value={this.getContextValue()}>
        {children}
      </Context.Provider>
    );
  }
}

AppState.propTypes = {
  // required
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]).isRequired
};

export default AppState;
