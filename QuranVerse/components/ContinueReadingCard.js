import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { Colors, Typography, Spacing, BorderRadii, Shadows } from '../theme'

const ContinueReadingCard = ({ 
  surahName = "Surah Al-Baqarah", 
  verseNumber = "105",
  juzNumber = "1",
  progress = "Revelation: Madinah | Verse 288",
  onPress 
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={Colors.gradients.continueReading}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Continue Reading</Text>
            <Ionicons 
              name="play-circle-outline" 
              size={24} 
              color={Colors.neutrals.white} 
            />
          </View>
          
          <View style={styles.surahInfo}>
            <Text style={styles.surahName}>{surahName} ({verseNumber})</Text>
            <Text style={styles.verseLabel}>Verse {verseNumber}</Text>
          </View>
          
          <View style={styles.progressInfo}>
            <Text style={styles.progressText}>{progress}</Text>
          </View>
          
          <View style={styles.footer}>
            <View style={styles.juzBadge}>
              <Text style={styles.juzText}>Juz {juzNumber}</Text>
            </View>
            <Ionicons 
              name="chevron-forward" 
              size={20} 
              color={Colors.neutrals.white} 
            />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.sm,
  },
  gradient: {
    borderRadius: BorderRadii.lg,
    ...Shadows.cardElevated,
  },
  content: {
    padding: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    ...Typography.latin.cardTitle,
    color: Colors.neutrals.white,
    fontSize: 16,
  },
  surahInfo: {
    marginBottom: Spacing.md,
  },
  surahName: {
    ...Typography.latin.sectionTitle,
    color: Colors.neutrals.white,
    fontSize: 20,
    marginBottom: Spacing.xs,
  },
  verseLabel: {
    ...Typography.latin.bodyText,
    color: Colors.primary.tealLight,
    fontSize: 14,
  },
  progressInfo: {
    marginBottom: Spacing.lg,
  },
  progressText: {
    ...Typography.latin.smallText,
    color: Colors.primary.tealLight,
    opacity: 0.9,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  juzBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadii.full,
  },
  juzText: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.white,
    fontWeight: '600',
  },
})

export default ContinueReadingCard