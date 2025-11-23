import * as React from 'react';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// navigation
import TabNavigation from './TabNavigation';

// screens
import ModalMusicPlayer from '../screens/ModalMusicPlayer';
import ModalMoreOptions from '../screens/ModalMoreOptions';
import MusicMenuOptions from '../screens/MusicMenuOptions';
import MusicQueue from '../screens/MusicQueue';

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator
        screenOptions={{
          presentation: 'fullScreenModal'
        }}
      >
        <Stack.Screen
          name="TabNavigation"
          component={TabNavigation}
          options={{
            headerShown: false
          }}
        />

        <Stack.Screen
          name="ModalMusicPlayer"
          component={ModalMusicPlayer}
          options={{
            headerShown: false
          }}
        />
        <Stack.Screen
          name="ModalMoreOptions"
          component={ModalMoreOptions}
          options={{
            animation: 'slide_from_bottom',
            headerShown: false,
            presentation: 'transparentModal'
          }}
        />
        <Stack.Screen
          name="MusicMenuOptions"
          component={MusicMenuOptions}
          options={{
            headerShown: false
          }}
        />
        <Stack.Screen
          name="MusicQueue"
          component={MusicQueue}
          options={{
            headerShown: false
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default RootStack;
