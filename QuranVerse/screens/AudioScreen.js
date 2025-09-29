import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { Colors, Typography, Spacing, BorderRadii, Shadows } from '../theme'

const AudioScreen = ({ navigation }) => {
  const [selectedQari, setSelectedQari] = useState(1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentVerse, setCurrentVerse] = useState(null)

  const qariList = [
    { id: 1, name: 'Mishary Rashid Alafasy', nameArabic: 'مشاري راشد العفاسي' },
    { id: 2, name: 'Abdul Rahman Al-Sudais', nameArabic: 'عبد الرحمن السديس' },
    { id: 3, name: 'Saad Al-Ghamdi', nameArabic: 'سعد الغامدي' },
  ]

  const recentlyPlayed = [
    {
      id: 1,
      surahName: 'Al-Baqarah',
      verseNumber: 105,
      arabicText: 'وَدَّ كَثِيرٌ مِّنْ أَهْلِ الْكِتَابِ',
      duration: '00:45'
    },
    {
      id: 2,
      surahName: 'Al-Ahzab',
      verseNumber: 35,
      arabicText: 'إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ',
      duration: '01:12'
    }
  ]

  const handlePlayPause = (verse) => {
    if (currentVerse?.id === verse.id && isPlaying) {
      setIsPlaying(false)
    } else {
      setCurrentVerse(verse)
      setIsPlaying(true)
    }
  }

  const renderQariItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.qariCard,
        selectedQari === item.id && styles.selectedQariCard
      ]}
      onPress={() => setSelectedQari(item.id)}
    >
      <View style={styles.qariInfo}>
        <Text style={styles.qariName}>{item.name}</Text>
        <Text style={styles.qariNameArabic}>{item.nameArabic}</Text>
      </View>
      {selectedQari === item.id && (
        <Ionicons 
          name="checkmark-circle" 
          size={24} 
          color={Colors.primary.tealDark} 
        />
      )}
    </TouchableOpacity>
  )

  const renderRecentItem = ({ item }) => (
    <TouchableOpacity
      style={styles.recentCard}
      onPress={() => handlePlayPause(item)}
    >
      <View style={styles.recentInfo}>
        <Text style={styles.recentSurah}>{item.surahName} • Verse {item.verseNumber}</Text>
        <Text style={styles.recentArabic}>{item.arabicText}</Text>
        <Text style={styles.recentDuration}>Duration: {item.duration}</Text>
      </View>
      <TouchableOpacity
        style={styles.playButton}
        onPress={() => handlePlayPause(item)}
      >
        <Ionicons 
          name={
            currentVerse?.id === item.id && isPlaying 
              ? "pause-circle" 
              : "play-circle"
          } 
          size={48} 
          color={Colors.primary.tealDark} 
        />
      </TouchableOpacity>
    </TouchableOpacity>
  )

  return (
    <LinearGradient
      colors={Colors.gradients.appBackground}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Audio Recitations</Text>
        </View>

        <View style={styles.content}>
          {/* Current Player (if playing) */}
          {currentVerse && isPlaying && (
            <View style={styles.currentPlayerCard}>
              <View style={styles.playerHeader}>
                <Text style={styles.playerTitle}>Now Playing</Text>
                <TouchableOpacity onPress={() => setIsPlaying(false)}>
                  <Ionicons 
                    name="close-circle" 
                    size={24} 
                    color={Colors.neutrals.grayTextLight} 
                  />
                </TouchableOpacity>
              </View>
              
              <Text style={styles.playingSurah}>
                {currentVerse.surahName} • Verse {currentVerse.verseNumber}
              </Text>
              <Text style={styles.playingArabic}>{currentVerse.arabicText}</Text>
              
              <View style={styles.playerControls}>
                <TouchableOpacity style={styles.controlButton}>
                  <Ionicons name="play-back" size={24} color={Colors.primary.tealDark} />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.mainPlayButton}
                  onPress={() => setIsPlaying(!isPlaying)}
                >
                  <Ionicons 
                    name={isPlaying ? "pause" : "play"} 
                    size={32} 
                    color={Colors.neutrals.white} 
                  />
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.controlButton}>
                  <Ionicons name="play-forward" size={24} color={Colors.primary.tealDark} />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Qari Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Reciter</Text>
            <FlatList
              data={qariList}
              renderItem={renderQariItem}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
            />
          </View>

          {/* Recently Played */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recently Played</Text>
            <FlatList
              data={recentlyPlayed}
              renderItem={renderRecentItem}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
            />
          </View>
        </View>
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
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    paddingTop: Spacing.lg,
  },
  headerTitle: {
    ...Typography.latin.appTitle,
    fontSize: 28,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  currentPlayerCard: {
    backgroundColor: Colors.neutrals.white,
    borderRadius: BorderRadii.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.cardElevated,
  },
  playerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  playerTitle: {
    ...Typography.latin.cardTitle,
    color: Colors.primary.tealDark,
  },
  playingSurah: {
    ...Typography.latin.bodyText,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  playingArabic: {
    ...Typography.arabic.bodyRegular,
    textAlign: 'right',
    marginBottom: Spacing.lg,
    backgroundColor: Colors.backgrounds.parchment,
    padding: Spacing.md,
    borderRadius: BorderRadii.md,
  },
  playerControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButton: {
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
  },
  mainPlayButton: {
    backgroundColor: Colors.primary.tealDark,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.latin.sectionTitle,
    marginBottom: Spacing.md,
  },
  qariCard: {
    backgroundColor: Colors.backgrounds.creamLight,
    borderWidth: 1,
    borderColor: Colors.neutrals.grayBorder,
    borderRadius: BorderRadii.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedQariCard: {
    borderColor: Colors.primary.tealDark,
    backgroundColor: Colors.primary.tealLight,
  },
  qariInfo: {
    flex: 1,
  },
  qariName: {
    ...Typography.latin.bodyText,
    fontWeight: '500',
    marginBottom: Spacing.xs / 2,
  },
  qariNameArabic: {
    ...Typography.arabic.bodyRegular,
    fontSize: 14,
    color: Colors.neutrals.grayTextLight,
  },
  recentCard: {
    backgroundColor: Colors.backgrounds.creamLight,
    borderWidth: 1,
    borderColor: Colors.neutrals.grayBorder,
    borderRadius: BorderRadii.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentInfo: {
    flex: 1,
  },
  recentSurah: {
    ...Typography.latin.bodyText,
    fontWeight: '500',
    marginBottom: Spacing.xs,
  },
  recentArabic: {
    ...Typography.arabic.bodyRegular,
    fontSize: 14,
    textAlign: 'right',
    marginBottom: Spacing.xs,
  },
  recentDuration: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  playButton: {
    padding: Spacing.sm,
  },
})

export default AudioScreen