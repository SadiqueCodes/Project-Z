import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

// Import screens directly (no more TabNavigator)
import HomeScreen from '../screens/HomeScreen'
import VerseScreen from '../screens/VerseScreen'
import SurahScreen from '../screens/SurahScreen'
import JuzScreen from '../screens/JuzScreen'
import WelcomeScreen from '../screens/WelcomeScreen'

const Stack = createStackNavigator()

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Welcome/Onboarding Screen */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        
        {/* Main Home Screen (no tabs) */}
        <Stack.Screen name="MainApp" component={HomeScreen} />
        
        {/* Individual Screens */}
        <Stack.Screen 
          name="Juz" 
          component={JuzScreen}
          options={{
            headerShown: true,
            headerTitle: 'Juz',
            headerStyle: {
              backgroundColor: '#FAF5EC',
            },
            headerTintColor: '#4F6866',
          }}
        />
        <Stack.Screen 
          name="Surah" 
          component={SurahScreen}
          options={{
            headerShown: true,
            headerTitle: 'Surah',
            headerStyle: {
              backgroundColor: '#FAF5EC',
            },
            headerTintColor: '#4F6866',
          }}
        />
        <Stack.Screen 
          name="Verse" 
          component={VerseScreen}
          options={{
            headerShown: true,
            headerTitle: 'Verse',
            headerStyle: {
              backgroundColor: '#FAF5EC',
            },
            headerTintColor: '#4F6866',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator