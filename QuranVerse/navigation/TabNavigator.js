import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'

// Import screens (will create these next)
import HomeScreen from '../screens/HomeScreen'
import SearchScreen from '../screens/SearchScreen'
import BookmarksScreen from '../screens/BookmarksScreen'
import AudioScreen from '../screens/AudioScreen'
import ProfileScreen from '../screens/ProfileScreen'

const Tab = createBottomTabNavigator()

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline'
              break
            case 'Search':
              iconName = focused ? 'search' : 'search-outline'
              break
            case 'Bookmarks':
              iconName = focused ? 'bookmark' : 'bookmark-outline'
              break
            case 'Audio':
              iconName = focused ? 'play-circle' : 'play-circle-outline'
              break
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline'
              break
            default:
              iconName = 'home-outline'
          }

          return <Ionicons name={iconName} size={focused ? 20 : 18} color={color} />
        },
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#B4DADA',
        tabBarStyle: {
          backgroundColor: '#7A9A95',
          height: 50,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          paddingTop: 4,
          paddingBottom: 4,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
          marginTop: 2,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen 
        name="Search" 
        component={SearchScreen}
        options={{ tabBarLabel: 'Search' }}
      />
      <Tab.Screen 
        name="Bookmarks" 
        component={BookmarksScreen}
        options={{ tabBarLabel: 'Bookmarks' }}
      />
      <Tab.Screen 
        name="Audio" 
        component={AudioScreen}
        options={{ tabBarLabel: 'Audio' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  )
}

export default TabNavigator