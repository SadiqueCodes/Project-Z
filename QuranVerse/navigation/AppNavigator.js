import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import TabNavigator from './TabNavigator'

// Import additional screens that will be navigated to from tabs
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
        
        {/* Main App with Tabs */}
        <Stack.Screen name="MainApp" component={TabNavigator} />
        
        {/* Individual Screens */}
        <Stack.Screen 
          name="Juz" 
          component={JuzScreen}
          options={{
            headerShown: true,
            headerTitle: 'Juz',
            headerStyle: {
              backgroundColor: '#F8F5EF',
            },
            headerTintColor: '#407F7E',
          }}
        />
        <Stack.Screen 
          name="Surah" 
          component={SurahScreen}
          options={{
            headerShown: true,
            headerTitle: 'Surah',
            headerStyle: {
              backgroundColor: '#F8F5EF',
            },
            headerTintColor: '#407F7E',
          }}
        />
        <Stack.Screen 
          name="Verse" 
          component={VerseScreen}
          options={{
            headerShown: true,
            headerTitle: 'Verse',
            headerStyle: {
              backgroundColor: '#F8F5EF',
            },
            headerTintColor: '#407F7E',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator