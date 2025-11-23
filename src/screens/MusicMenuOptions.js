import * as React from 'react';
import PropTypes from 'prop-types';
import {
  Text,
  View,
  TouchableWithoutFeedback,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Image
} from 'react-native';
import {
  device,
  gStyle,
  images,
  colors,
  fonts,
  MusicMenuOptionId,
  func
} from '../constants';

// components
import LineItemCategory from '../components/LineItemCategory';

// mock data
import musicMenuOptionsData from '../mockdata/musicMenuOptionsData.json';

// context
import Context from '../context';

function MusicMenuOptions({ navigation, route }) {
  const { songData: song } = route.params;

  // get main app state
  const {
    queue,
    showMusicMenu,
    updateState,
    addToQueue,
    addToQueueFront,
    removeFromQueue
  } = React.useContext(Context);

  // Check if song is in queue (by ID if available, otherwise by title/artist/album)
  const isInQueue = queue.some((queueSong) =>
    func.compareSongs(queueSong, song)
  );

  // Create menu options array with conditional "Remove from queue" option
  const menuOptions = React.useMemo(() => {
    const options = [...musicMenuOptionsData];
    if (isInQueue) {
      options.push({
        id: MusicMenuOptionId.REMOVE_FROM_QUEUE,
        icon: 'delete',
        title: 'Remove from queue',
        lib: 'MaterialIcons'
      });
    }
    return options;
  }, [isInQueue]);

  const handleMenuOptionPress = (item) => {
    if (item.id === MusicMenuOptionId.PLAY_NEXT) {
      addToQueueFront(song);
    } else if (item.id === MusicMenuOptionId.ADD_TO_QUEUE) {
      addToQueue(song);
    } else if (item.id === MusicMenuOptionId.REMOVE_FROM_QUEUE) {
      removeFromQueue(song);
    }
    updateState('showMusicMenu', !showMusicMenu);
    navigation.goBack();
  };

  return (
    <React.Fragment>
      <SafeAreaView style={styles.containerSafeArea}>
        <TouchableWithoutFeedback
          onPress={() => {
            updateState('showMusicMenu', !showMusicMenu);
            navigation.goBack();
          }}
        >
          <View style={styles.containerButton}>
            <Text style={styles.buttonText}>Cancel</Text>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>

      <ScrollView
        contentContainerStyle={[gStyle.flex1, gStyle.pB80]}
        showsVerticalScrollIndicator={false}
        style={[gStyle.container, styles.transparent]}
      >
        <View style={styles.container}>
          <View style={styles.containerImage}>
            <Image source={images[song.image]} style={styles.image} />
          </View>
          <Text ellipsizeMode="tail" numberOfLines={1} style={styles.title}>
            {song.title}
          </Text>
          <Text style={styles.albumInfo}>{`Album by ${song.artist}`}</Text>
        </View>

        {menuOptions.map((item) => (
          <LineItemCategory
            key={item.id}
            disableRightSide
            icon={item.icon}
            iconLibrary={item.lib}
            onPress={() => handleMenuOptionPress(item)}
            title={item.title}
          />
        ))}
      </ScrollView>
    </React.Fragment>
  );
}

MusicMenuOptions.propTypes = {
  // required
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired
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
  container: {
    alignItems: 'center',
    paddingTop: device.iPhoneNotch ? 94 : 50
  },
  containerImage: {
    shadowColor: colors.black,
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6
  },
  image: {
    height: 148,
    marginBottom: 16,
    width: 148
  },
  title: {
    color: colors.white,
    fontFamily: fonts.spotifyBold,
    fontSize: 20,
    marginBottom: 8,
    paddingHorizontal: 24,
    textAlign: 'center'
  },
  albumInfo: {
    color: colors.greyInactive,
    fontFamily: fonts.spotifyRegular,
    fontSize: 12,
    marginBottom: 48
  }
});

export default MusicMenuOptions;
