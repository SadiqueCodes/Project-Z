import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { Colors, Typography, Spacing, BorderRadii, Shadows } from '../theme'

const ProfileScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    showTransliteration: true,
    showTeacherCommentary: true,
    notifications: true,
    darkMode: false,
  })

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const SettingItem = ({ title, subtitle, value, onValueChange, type = 'switch' }) => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && (
          <Text style={styles.settingSubtitle}>{subtitle}</Text>
        )}
      </View>
      {type === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ 
            false: Colors.neutrals.grayBorder, 
            true: Colors.primary.tealLight 
          }}
          thumbColor={value ? Colors.primary.tealDark : Colors.neutrals.white}
        />
      ) : (
        <TouchableOpacity onPress={onValueChange}>
          <Ionicons 
            name="chevron-forward" 
            size={20} 
            color={Colors.neutrals.grayTextLight} 
          />
        </TouchableOpacity>
      )}
    </View>
  )

  const MenuButton = ({ icon, title, subtitle, onPress, color = Colors.primary.tealDark }) => (
    <TouchableOpacity style={styles.menuButton} onPress={onPress}>
      <View style={styles.menuIconContainer}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.menuInfo}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle && (
          <Text style={styles.menuSubtitle}>{subtitle}</Text>
        )}
      </View>
      <Ionicons 
        name="chevron-forward" 
        size={20} 
        color={Colors.neutrals.grayTextLight} 
      />
    </TouchableOpacity>
  )

  return (
    <LinearGradient
      colors={Colors.gradients.appBackground}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>
          </View>

          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>S</Text>
              </View>
            </View>
            <Text style={styles.userName}>Sadique Ali</Text>
            <Text style={styles.userEmail}>sadique@example.com</Text>
            
            {/* Quick Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>7</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>15%</Text>
                <Text style={styles.statLabel}>Completed</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>Bookmarks</Text>
              </View>
            </View>
          </View>

          {/* Reading Preferences */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reading Preferences</Text>
            <View style={styles.settingsCard}>
              <SettingItem
                title="Show Transliteration"
                subtitle="Display romanized Arabic text"
                value={settings.showTransliteration}
                onValueChange={(value) => updateSetting('showTransliteration', value)}
              />
              <SettingItem
                title="Show Teacher Commentary"
                subtitle="Display detailed explanations"
                value={settings.showTeacherCommentary}
                onValueChange={(value) => updateSetting('showTeacherCommentary', value)}
              />
            </View>
          </View>

          {/* App Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App Settings</Text>
            <View style={styles.settingsCard}>
              <SettingItem
                title="Notifications"
                subtitle="Daily reading reminders"
                value={settings.notifications}
                onValueChange={(value) => updateSetting('notifications', value)}
              />
              <SettingItem
                title="Font Size"
                subtitle="Medium"
                type="button"
                onValueChange={() => {}}
              />
              <SettingItem
                title="Default Qari"
                subtitle="Mishary Rashid Alafasy"
                type="button"
                onValueChange={() => {}}
              />
            </View>
          </View>

          {/* More Options */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>More</Text>
            <View style={styles.menuCard}>
              <MenuButton
                icon="information-circle-outline"
                title="About QuranVerse"
                subtitle="Learn more about the app"
                onPress={() => {}}
              />
              <MenuButton
                icon="help-circle-outline"
                title="Help & Support"
                subtitle="Get help or contact us"
                onPress={() => {}}
              />
              <MenuButton
                icon="share-outline"
                title="Share App"
                subtitle="Tell others about QuranVerse"
                onPress={() => {}}
              />
              <MenuButton
                icon="star-outline"
                title="Rate App"
                subtitle="Rate us on the App Store"
                onPress={() => {}}
              />
            </View>
          </View>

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
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    paddingTop: Spacing.lg,
  },
  headerTitle: {
    ...Typography.latin.appTitle,
    fontSize: 28,
  },
  profileCard: {
    backgroundColor: Colors.neutrals.white,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadii.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    ...Shadows.cardSubtle,
  },
  avatarContainer: {
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary.tealDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    ...Typography.latin.appTitle,
    color: Colors.neutrals.white,
    fontSize: 32,
  },
  userName: {
    ...Typography.latin.sectionTitle,
    marginBottom: Spacing.xs / 2,
  },
  userEmail: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextLight,
    marginBottom: Spacing.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    ...Typography.latin.cardTitle,
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary.tealDark,
    marginBottom: Spacing.xs / 2,
  },
  statLabel: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.neutrals.grayBorder,
    marginHorizontal: Spacing.md,
  },
  section: {
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.latin.sectionTitle,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  settingsCard: {
    backgroundColor: Colors.neutrals.white,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadii.lg,
    ...Shadows.cardSubtle,
  },
  menuCard: {
    backgroundColor: Colors.neutrals.white,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadii.lg,
    ...Shadows.cardSubtle,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutrals.grayBorder,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    ...Typography.latin.bodyText,
    fontWeight: '500',
    marginBottom: Spacing.xs / 2,
  },
  settingSubtitle: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutrals.grayBorder,
  },
  menuIconContainer: {
    marginRight: Spacing.md,
  },
  menuInfo: {
    flex: 1,
  },
  menuTitle: {
    ...Typography.latin.bodyText,
    fontWeight: '500',
    marginBottom: Spacing.xs / 2,
  },
  menuSubtitle: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  bottomSpacing: {
    height: 100,
  },
})

export default ProfileScreen