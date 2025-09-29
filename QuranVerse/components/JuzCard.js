import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Svg, Circle } from 'react-native-svg'
import { Colors, Typography, Spacing, BorderRadii, Shadows } from '../theme'

const JuzCard = ({ 
  juzNumber = 1, 
  nameArabic = "عالية", 
  nameEnglish = "High",
  progress = 49,
  totalSurahs = 3,
  onPress 
}) => {
  // Get accent color based on juz number
  const getAccentColor = (juzNum) => {
    const colors = [
      Colors.accents.sageGreen,
      Colors.accents.roseDusty,
      Colors.accents.lavenderSoft,
      Colors.secondary.goldMedium
    ]
    return colors[(juzNum - 1) % colors.length]
  }

  const accentColor = getAccentColor(juzNumber)
  const strokeDasharray = `${progress * 2.51} 251` // Circumference = 2 * π * r (r=40)

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={Colors.gradients.juzCard}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.juzLabel}>Juz {juzNumber}</Text>
          </View>
          
          {/* Arabic Name */}
          <Text style={styles.nameArabic}>{nameArabic}</Text>
          
          {/* English Name */}
          <Text style={styles.nameEnglish}>{nameEnglish}</Text>
          
          {/* Progress Circle */}
          <View style={styles.progressContainer}>
            <Svg width="80" height="80">
              {/* Background Circle */}
              <Circle
                cx="40"
                cy="40"
                r="35"
                stroke={Colors.neutrals.grayBorder}
                strokeWidth="6"
                fill="transparent"
              />
              {/* Progress Circle */}
              <Circle
                cx="40"
                cy="40"
                r="35"
                stroke={accentColor}
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={strokeDasharray}
                strokeLinecap="round"
                transform="rotate(-90 40 40)"
              />
            </Svg>
            <View style={styles.progressTextContainer}>
              <Text style={styles.progressPercentage}>{progress}%</Text>
            </View>
          </View>
          
          {/* Footer Info */}
          <View style={styles.footer}>
            <Text style={styles.surahCount}>{totalSurahs} Surahs</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: Spacing.xs,
    maxWidth: '48%',
  },
  gradient: {
    borderRadius: BorderRadii.lg,
    borderWidth: 1,
    borderColor: Colors.secondary.goldMedium,
    ...Shadows.cardSubtle,
  },
  content: {
    padding: Spacing.md,
    alignItems: 'center',
    minHeight: 200,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  juzLabel: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
    textAlign: 'center',
  },
  nameArabic: {
    ...Typography.arabic.bodyLarge,
    fontSize: 20,
    color: Colors.primary.tealDark,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  nameEnglish: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextLight,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  progressContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  progressTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercentage: {
    ...Typography.latin.cardTitle,
    color: Colors.primary.tealDark,
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    marginTop: 'auto',
  },
  surahCount: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
    textAlign: 'center',
  },
})

export default JuzCard