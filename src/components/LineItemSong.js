import * as React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { colors, gStyle, images, func } from '../constants';
import TouchIcon from './TouchIcon';

// context
import Context from '../context';

function LineItemSong({ downloaded, onPress, songData, showImage }) {
  const { showMusicMenu, updateState, currentSongData } =
    React.useContext(Context);
  const activeColor = func.compareSongs(currentSongData, songData)
    ? colors.brandPrimary
    : colors.white;
  const navigation = useNavigation();
  const threeDotsColor = !currentSongData ? colors.grey : colors.white;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={gStyle.activeOpacity}
        onPress={() => onPress(songData)}
        style={gStyle.flex5}
      >
        <View style={gStyle.flexRow}>
          {showImage && (
            <Image source={images[songData.image]} style={styles.image} />
          )}
          <View>
            <Text style={[styles.title, { color: activeColor }]}>
              {songData.title}
            </Text>
            <View style={gStyle.flexRow}>
              {downloaded && (
                <View style={styles.circleDownloaded}>
                  <Ionicons
                    color={colors.blackBg}
                    name="arrow-down"
                    size={14}
                  />
                </View>
              )}
              <Text style={styles.artist}>{songData.artist}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>

      {/* Only enable options (play next, add to queue, clear queue) if there's a song playing */}
      <View style={styles.containerRight}>
        <TouchIcon
          enabled={!!currentSongData}
          icon={
            <Feather color={threeDotsColor} name="more-horizontal" size={20} />
          }
          onPress={() => {
            // update main state
            updateState('showMusicMenu', !showMusicMenu);
            navigation.navigate('MusicMenuOptions', {
              songData
            });
          }}
        />
      </View>
    </View>
  );
}

LineItemSong.defaultProps = {
  downloaded: false,
  showImage: false
};

LineItemSong.propTypes = {
  // required
  onPress: PropTypes.func.isRequired,
  songData: PropTypes.shape({
    album: PropTypes.string.isRequired,
    artist: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    length: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired
  }).isRequired,

  // optional
  downloaded: PropTypes.bool,
  showImage: PropTypes.bool
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    width: '100%'
  },
  title: {
    ...gStyle.textSpotify16,
    color: colors.white,
    marginBottom: 4
  },
  circleDownloaded: {
    alignItems: 'center',
    backgroundColor: colors.brandPrimary,
    borderRadius: 7,
    height: 14,
    justifyContent: 'center',
    marginRight: 8,
    width: 14
  },
  artist: {
    ...gStyle.textSpotify12,
    color: colors.greyInactive
  },
  containerRight: {
    alignItems: 'flex-end',
    flex: 1
  },
  image: {
    height: 40,
    marginRight: 8,
    width: 40
  }
});

export default LineItemSong;
