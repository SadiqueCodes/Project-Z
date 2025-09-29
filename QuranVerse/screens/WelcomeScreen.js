import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Colors, Typography, Spacing, BorderRadii } from '../theme'

const WelcomeScreen = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.replace('MainApp')
  }

  const handleLearnMore = () => {
    // Navigate to learn more or tutorial
    navigation.replace('MainApp')
  }

  return (
    <LinearGradient
      colors={Colors.gradients.appBackground}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Logo/Icon Area */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>قرآن</Text>
          </View>
        </View>

        {/* Welcome Text */}
        <View style={styles.contentContainer}>
          <Text style={styles.welcomeTitle}>Welcome to</Text>
          <Text style={styles.appTitle}>Spiritual Journey</Text>
          <Text style={styles.subtitle}>
            Discover the beautiful teachings of the Quran with easy explanations and guided learning
          </Text>
        </View>

        {/* Decorative Islamic Pattern */}
        <View style={styles.decorativeContainer}>
          {/* Simple geometric pattern representation */}
          <View style={styles.decorativePattern} />
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleGetStarted}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleLearnMore}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>Learn More</Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: Spacing.xl * 2,
  },
  logoCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: Colors.primary.tealDark,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  logoText: {
    fontSize: 32,
    color: Colors.neutrals.white,
    fontWeight: 'bold',
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  welcomeTitle: {
    ...Typography.latin.sectionTitle,
    color: Colors.neutrals.grayTextDark,
    marginBottom: Spacing.xs,
  },
  appTitle: {
    ...Typography.latin.appTitle,
    fontSize: 36,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  subtitle: {
    ...Typography.latin.bodyText,
    textAlign: 'center',
    lineHeight: 24,
    color: Colors.neutrals.grayTextLight,
    maxWidth: 280,
  },
  decorativeContainer: {
    alignItems: 'center',
    height: 100,
    justifyContent: 'center',
  },
  decorativePattern: {
    width: 200,
    height: 60,
    borderWidth: 2,
    borderColor: Colors.secondary.goldMedium,
    borderRadius: BorderRadii.lg,
    backgroundColor: 'transparent',
    opacity: 0.3,
  },
  buttonContainer: {
    paddingHorizontal: Spacing.md,
  },
  primaryButton: {
    backgroundColor: Colors.primary.tealDark,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadii.md,
    alignItems: 'center',
    marginBottom: Spacing.md,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonText: {
    ...Typography.latin.buttonText,
    color: Colors.neutrals.white,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: Colors.primary.tealDark,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadii.md,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    ...Typography.latin.buttonText,
    color: Colors.primary.tealDark,
  },
})

export default WelcomeScreen