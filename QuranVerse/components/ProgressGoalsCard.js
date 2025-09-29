import React from 'react'
import {
  View,
  Text,
  StyleSheet,
} from 'react-native'
import { Svg, Circle } from 'react-native-svg'
import { Colors, Typography, Spacing, BorderRadii, Shadows } from '../theme'

const ProgressGoalsCard = ({ 
  currentStreak = 7, 
  dailyGoalProgress = 15,
  dailyGoalTotal = 100,
  completedJuz = 1
}) => {
  const progressPercentage = Math.round((dailyGoalProgress / dailyGoalTotal) * 100)
  const strokeDasharray = `${progressPercentage * 2.2} 220` // Circumference for smaller circle

  return (
    <View style={styles.container}>
      {/* Decorative Header */}
      <View style={styles.decorativeHeader}>
        <View style={styles.decorativeBorder} />
        <Text style={styles.title}>My Progress & Goals</Text>
        <View style={styles.decorativeBorder} />
      </View>
      
      <View style={styles.content}>
        {/* Progress Circle */}
        <View style={styles.progressSection}>
          <View style={styles.circleContainer}>
            <Svg width="100" height="100">
              {/* Background Circle */}
              <Circle
                cx="50"
                cy="50"
                r="35"
                stroke={Colors.neutrals.grayBorder}
                strokeWidth="8"
                fill="transparent"
              />
              {/* Progress Circle */}
              <Circle
                cx="50"
                cy="50"
                r="35"
                stroke={Colors.secondary.goldMedium}
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={strokeDasharray}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </Svg>
            <View style={styles.circleTextContainer}>
              <Text style={styles.percentageText}>{progressPercentage}%</Text>
              <Text style={styles.completedText}>Completed</Text>
            </View>
          </View>
        </View>
        
        {/* Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <Text style={styles.statTitle}>Current Streak</Text>
            <Text style={styles.statValue}>{currentStreak} Days</Text>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <Text style={styles.statTitle}>Daily Goal</Text>
            <Text style={styles.statValue}>
              Read {dailyGoalProgress} Juz ({completedJuz} Completed)
            </Text>
          </View>
        </View>
      </View>
      
      {/* Decorative Footer */}
      <View style={styles.decorativeFooter}>
        <View style={styles.decorativePattern} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.secondary.goldLight,
    borderWidth: 1,
    borderColor: Colors.secondary.goldMedium,
    borderRadius: BorderRadii.lg,
    margin: Spacing.md,
    ...Shadows.cardSubtle,
  },
  decorativeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Spacing.md,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  decorativeBorder: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.secondary.goldMedium,
    opacity: 0.5,
  },
  title: {
    ...Typography.latin.cardTitle,
    color: Colors.primary.tealDark,
    marginHorizontal: Spacing.md,
    textAlign: 'center',
  },
  content: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  progressSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentageText: {
    ...Typography.latin.cardTitle,
    color: Colors.primary.tealDark,
    fontSize: 18,
    fontWeight: 'bold',
  },
  completedText: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
    fontSize: 10,
  },
  statsSection: {
    flex: 1.5,
    paddingLeft: Spacing.md,
    justifyContent: 'center',
  },
  statItem: {
    marginBottom: Spacing.md,
  },
  statTitle: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
    marginBottom: Spacing.xs,
  },
  statValue: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextDark,
    fontWeight: '500',
    fontSize: 13,
  },
  statDivider: {
    height: 1,
    backgroundColor: Colors.secondary.goldMedium,
    opacity: 0.3,
    marginVertical: Spacing.sm,
  },
  decorativeFooter: {
    alignItems: 'center',
    paddingBottom: Spacing.md,
  },
  decorativePattern: {
    width: 60,
    height: 8,
    backgroundColor: Colors.secondary.goldMedium,
    borderRadius: BorderRadii.sm,
    opacity: 0.4,
  },
})

export default ProgressGoalsCard