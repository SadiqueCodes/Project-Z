import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../theme'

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

          return <Ionicons name={iconName} size={focused ? 24 : 22} color={color} />
        },
        tabBarActiveTintColor: Colors.neutrals.white,
        tabBarInactiveTintColor: Colors.primary.tealLight,
        tabBarStyle: {
          backgroundColor: Colors.primary.tealDark,
          height: 60,
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          paddingTop: 8,
          paddingBottom: 8,
          shadowColor: '#000000',
          shadowOffset: {
            width: 0,
            height: -4,
          },
          shadowOpacity: 0.1,
          shadowRadius: 15,
          elevation: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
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