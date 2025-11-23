import * as React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { colors, device, gStyle, func } from '../constants';

// context
import Context from '../context';

function BarMusicPlayer({ song }) {
  const navigation = useNavigation();

  // local state
  const [favorited, setFavorited] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);

  // Track previous song to detect changes
  const prevSongRef = React.useRef();

  const favoriteColor = favorited ? colors.brandPrimary : colors.white;
  const favoriteIcon = favorited ? 'heart' : 'heart-o';
  const iconPlay = paused ? 'play-circle' : 'pause-circle';
  const queueIcon = 'menu';

  const { toggleQueue, queue, playNextSong } = React.useContext(Context);

  // Calculate progress percentage
  const progress = song?.length ? (currentTime / song.length) * 100 : 0;

  // Reset currentTime when song changes
  React.useEffect(() => {
    const currentSongId = func.getSongIdentifier(song);
    const prevSongId = func.getSongIdentifier(prevSongRef.current);

    if (currentSongId && currentSongId !== prevSongId) {
      setCurrentTime(0);
    }

    prevSongRef.current = song;
  }, [song]);

  // Timer effect: increment currentTime every second when playing
  React.useEffect(() => {
    // Don't run timer if no song or if paused
    if (!song || paused) {
      return undefined;
    }

    const interval = setInterval(() => {
      setCurrentTime((prevTime) => {
        const newTime = prevTime + 1;
        // Stop at song length if it exists
        if (song.length && newTime >= song.length) {
          return song.length;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [song, paused, playNextSong]);

  React.useEffect(() => {
    if (song && song.length && currentTime >= song.length && !paused) {
      playNextSong();
      setCurrentTime(0);
    }
  }, [song, currentTime, playNextSong, paused]);

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() => navigation.navigate('ModalMusicPlayer')}
      style={styles.container}
    >
      <TouchableOpacity
        activeOpacity={gStyle.activeOpacity}
        hitSlop={{ bottom: 10, left: 10, right: 10, top: 10 }}
        onPress={() => setFavorited(!favorited)}
        style={styles.containerIcon}
      >
        <FontAwesome color={favoriteColor} name={favoriteIcon} size={20} />
      </TouchableOpacity>

      {song ? (
        <View>
          <View style={styles.containerSong}>
            <Text style={styles.title}>{`${song.title} · `}</Text>
            <Text style={styles.artist}>{song.artist}</Text>
          </View>
          <View style={[gStyle.flexRowCenter, gStyle.mTHalf]}>
            <FontAwesome
              color={colors.brandPrimary}
              name="bluetooth-b"
              size={14}
            />
            <Text style={styles.device}>Caleb&apos;s Beatsx</Text>
          </View>
          <TouchableOpacity
            activeOpacity={gStyle.activeOpacity}
            hitSlop={{ bottom: 10, left: 10, right: 10, top: 10 }}
            onPress={() => setPaused(!paused)}
            style={gStyle.flexCenter}
          >
            <FontAwesome color={colors.white} name={iconPlay} size={28} />
          </TouchableOpacity>
          {song.length && (
            <View style={styles.progressContainer}>
              <Text style={styles.timeText}>
                {func.formatTime(currentTime)}
              </Text>
              <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.timeText}>
                {func.formatTime(song.length)}
              </Text>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.containerSong} />
      )}

      <View>
        {queue.length > 0 ? (
          <TouchableOpacity
            activeOpacity={gStyle.activeOpacity}
            hitSlop={{ bottom: 10, left: 10, right: 10, top: 10 }}
            onPress={() => {
              toggleQueue();
              navigation.navigate('MusicQueue');
            }}
            style={styles.containerIcon}
          >
            <MaterialIcons color={colors.white} name={queueIcon} size={28} />
          </TouchableOpacity>
        ) : (
          <View style={styles.containerIcon} />
        )}
      </View>
    </TouchableOpacity>
  );
}

BarMusicPlayer.defaultProps = {
  song: null
};

BarMusicPlayer.propTypes = {
  // optional
  song: PropTypes.shape({
    artist: PropTypes.string,
    length: PropTypes.number,
    title: PropTypes.string
  })
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    backgroundColor: colors.grey,
    borderBottomColor: colors.blackBg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    width: '100%'
  },
  containerIcon: {
    ...gStyle.flexCenter,
    width: 50
  },
  containerSong: {
    ...gStyle.flexRowCenter,
    overflow: 'hidden',
    width: device.width - 100
  },
  title: {
    ...gStyle.textSpotify12,
    color: colors.white
  },
  artist: {
    ...gStyle.textSpotify12,
    color: colors.greyLight
  },
  device: {
    ...gStyle.textSpotify10,
    color: colors.brandPrimary,
    marginLeft: 4,
    textTransform: 'uppercase'
  },
  progressContainer: {
    ...gStyle.flexRowCenter,
    marginTop: 6,
    width: device.width - 100
  },
  progressBarContainer: {
    backgroundColor: colors.grey3,
    borderRadius: 2,
    flex: 1,
    height: 3,
    marginHorizontal: 8,
    overflow: 'hidden'
  },
  progressBar: {
    backgroundColor: colors.white,
    borderRadius: 2,
    height: '100%'
  },
  timeText: {
    ...gStyle.textSpotify10,
    color: colors.greyLight,
    minWidth: 35
  }
});

export default BarMusicPlayer;
