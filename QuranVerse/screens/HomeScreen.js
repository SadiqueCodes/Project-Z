import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { Colors, Typography, Spacing } from '../theme'

// Import components
import ContinueReadingCard from '../components/ContinueReadingCard'
import JuzCard from '../components/JuzCard'
import ProgressGoalsCard from '../components/ProgressGoalsCard'

const HomeScreen = ({ navigation }) => {
  const [juzData] = useState([
    { id: 1, nameArabic: 'عالية', nameEnglish: 'High', progress: 49, totalSurahs: 3 },
    { id: 2, nameArabic: 'عالية', nameEnglish: 'High', progress: 0, totalSurahs: 4 },
    { id: 3, nameArabic: 'كبير', nameEnglish: 'Big', progress: 38, totalSurahs: 2 },
    { id: 5, nameArabic: 'فليس', nameEnglish: 'Light', progress: 0, totalSurahs: 5 },
  ])

  const handleContinueReading = () => {
    navigation.navigate('Verse', {
      surahName: 'Al-Baqarah',
      verseNumber: 105,
      juzNumber: 1
    })
  }

  const handleJuzPress = (juzNumber) => {
    navigation.navigate('Juz', { juzNumber })
  }

  const renderJuzCard = ({ item }) => (
    <JuzCard
      juzNumber={item.id}
      nameArabic={item.nameArabic}
      nameEnglish={item.nameEnglish}
      progress={item.progress}
      totalSurahs={item.totalSurahs}
      onPress={() => handleJuzPress(item.id)}
    />
  )

  return (
    <LinearGradient
      colors={Colors.gradients.appBackground}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.logoContainer}>
                <Text style={styles.logoText}>Divine Pearl</Text>
              </View>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons 
                  name="search-outline" 
                  size={24} 
                  color={Colors.primary.tealDark} 
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons 
                  name="notifications-outline" 
                  size={24} 
                  color={Colors.primary.tealDark} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Continue Reading Card */}
          <ContinueReadingCard
            surahName="Surah Al-Baqarah"
            verseNumber="105"
            juzNumber="1"
            progress="Revelation: Madinah | Verse 288"
            onPress={handleContinueReading}
          />

          {/* Quran Overview Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Quran Overview</Text>
            
            <FlatList
              data={juzData}
              renderItem={renderJuzCard}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              scrollEnabled={false}
              contentContainerStyle={styles.juzGrid}
            />
          </View>

          {/* Progress & Goals */}
          <ProgressGoalsCard
            currentStreak={7}
            dailyGoalProgress={15}
            dailyGoalTotal={100}
            completedJuz={1}
          />

          {/* Bottom Spacing */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    paddingTop: Spacing.lg,
  },
  headerLeft: {
    flex: 1,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    ...Typography.latin.appTitle,
    fontSize: 24,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: Spacing.sm,
    marginLeft: Spacing.sm,
  },
  sectionContainer: {
    paddingHorizontal: Spacing.md,
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.latin.sectionTitle,
    marginBottom: Spacing.md,
  },
  juzGrid: {
    paddingVertical: Spacing.sm,
  },
  bottomSpacing: {
    height: 100, // Extra space for tab bar
  },
})

export default HomeScreen