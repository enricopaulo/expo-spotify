import * as React from 'react';
import PropTypes from 'prop-types';
import {
  Text,
  View,
  TouchableWithoutFeedback,
  SafeAreaView,
  StyleSheet,
  Pressable
} from 'react-native';
import DraggableFlatList, {
  ScaleDecorator
} from 'react-native-draggable-flatlist';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { device, gStyle, colors, fonts, func } from '../constants';

// components
import LineItemSong from '../components/LineItemSong';

// context
import Context from '../context';

function MusicQueue({ navigation }) {
  // get main app state
  const { queue, toggleQueue, clearQueue, updateState, setQueue } =
    React.useContext(Context);

  // Local state for the queue to enable drag and drop
  const [localQueue, setLocalQueue] = React.useState(queue);

  // Sync local queue with context queue when it changes externally
  React.useEffect(() => {
    setLocalQueue(queue);
  }, [queue]);

  const handleSongPress = (songData) => {
    // Play the selected song
    updateState('currentSongData', songData);

    // Remove the selected song from the queue
    const filteredQueue = localQueue.filter(
      (song) => !func.compareSongs(song, songData)
    );
    setLocalQueue(filteredQueue);
    setQueue(filteredQueue);
  };

  const handleDragEnd = ({ data }) => {
    setLocalQueue(data);
    setQueue(data);
  };

  const renderItem = ({ item, drag, isActive }) => (
    <ScaleDecorator>
      <TouchableOpacity
        onLongPress={drag}
        style={[styles.dragItem, isActive && styles.dragItemActive]}
      >
        <LineItemSong onPress={handleSongPress} songData={item} showImage />
      </TouchableOpacity>
    </ScaleDecorator>
  );

  return (
    <React.Fragment>
      <SafeAreaView style={styles.containerSafeArea}>
        <TouchableWithoutFeedback
          onPress={() => {
            toggleQueue();

            navigation.goBack();
          }}
        >
          <View style={styles.containerButton}>
            <Text style={styles.buttonText}>Cancel</Text>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>

      <View
        style={[gStyle.container, styles.transparent, styles.containerWrapper]}
      >
        <View style={styles.container}>
          <View style={gStyle.flexRowSpace}>
            <Text style={styles.title}>Queue</Text>
            {localQueue.length > 0 && (
              <Pressable
                onPress={clearQueue}
                style={({ pressed }) => [
                  gStyle.flexRow,
                  pressed && { opacity: gStyle.activeOpacity }
                ]}
              >
                <Text style={styles.queueTitle}>Clear Queue</Text>
              </Pressable>
            )}
          </View>

          {localQueue.length === 0 ? (
            <Text style={styles.emptyText}>Your queue is empty</Text>
          ) : (
            <DraggableFlatList
              data={localQueue}
              onDragEnd={handleDragEnd}
              keyExtractor={(item, index) => item.id || `queue-item-${index}`}
              renderItem={renderItem}
              style={styles.listContainer}
            />
          )}
        </View>
      </View>
    </React.Fragment>
  );
}

MusicQueue.propTypes = {
  // required
  navigation: PropTypes.object.isRequired
};

const styles = StyleSheet.create({
  containerSafeArea: {
    ...gStyle.containerAbsolute,
    backgroundColor: colors.blackBlur
  },
  containerButton: {
    ...gStyle.flexCenter,
    ...gStyle.spacer6
  },
  buttonText: {
    color: colors.white,
    fontSize: 18
  },
  transparent: {
    backgroundColor: 'transparent'
  },
  containerWrapper: {
    flex: 1
  },
  container: {
    flex: 1,
    paddingTop: device.iPhoneNotch ? 94 : 50
  },
  listContainer: {
    backgroundColor: colors.black
  },
  dragItem: {
    backgroundColor: colors.black
  },
  dragItemActive: {
    opacity: 0.8
  },
  title: {
    color: colors.white,
    fontFamily: fonts.spotifyBold,
    fontSize: 20,
    marginStart: 16
  },
  emptyText: {
    color: colors.greyInactive,
    fontFamily: fonts.spotifyRegular,
    fontSize: 14,
    marginTop: 24,
    paddingHorizontal: 24,
    textAlign: 'center'
  },
  queueTitle: {
    color: colors.white,
    fontFamily: fonts.spotifyBold,
    marginEnd: 16
  }
});

export default MusicQueue;
