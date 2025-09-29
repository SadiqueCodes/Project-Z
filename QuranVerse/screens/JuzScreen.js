import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { Colors, Typography, Spacing, BorderRadii, Shadows } from '../theme'

const JuzScreen = ({ navigation, route }) => {
  const { juzNumber = 1 } = route.params || {}
  
  const [surahs] = useState([
    {
      id: 1,
      number: 1,
      nameArabic: 'الفاتحة',
      nameEnglish: 'Al-Fatihah',
      nameTransliteration: 'The Opening',
      totalAyat: 7,
      startingVerse: 1,
      endingVerse: 7,
      progress: 100
    },
    {
      id: 2,
      number: 2,
      nameArabic: 'البقرة',
      nameEnglish: 'Al-Baqarah',
      nameTransliteration: 'The Cow',
      totalAyat: 286,
      startingVerse: 1,
      endingVerse: 141,
      progress: 45
    }
  ])

  const renderSurahCard = ({ item }) => (
    <TouchableOpacity
      style={styles.surahCard}
      onPress={() => navigation.navigate('Surah', { 
        surahId: item.id,
        surahName: item.nameEnglish 
      })}
    >
      <View style={styles.cardHeader}>
        <View style={styles.surahNumber}>
          <Text style={styles.surahNumberText}>{item.number}</Text>
        </View>
        <View style={styles.progressIndicator}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${item.progress}%` }
            ]} 
          />
        </View>
      </View>
      
      <View style={styles.surahInfo}>
        <Text style={styles.surahNameArabic}>{item.nameArabic}</Text>
        <Text style={styles.surahNameEnglish}>{item.nameEnglish}</Text>
        <Text style={styles.surahNameTransliteration}>{item.nameTransliteration}</Text>
      </View>
      
      <View style={styles.cardFooter}>
        <Text style={styles.ayatInfo}>
          Ayat {item.startingVerse}-{item.endingVerse} • {item.totalAyat} verses
        </Text>
        <Text style={styles.progressText}>{item.progress}% completed</Text>
      </View>
    </TouchableOpacity>
  )

  return (
    <LinearGradient
      colors={Colors.gradients.appBackground}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons 
              name="chevron-back" 
              size={24} 
              color={Colors.primary.tealDark} 
            />
          </TouchableOpacity>
          
          <View style={styles.headerTitle}>
            <Text style={styles.juzTitle}>Juz {juzNumber}</Text>
            <Text style={styles.juzSubtitle}>Complete Surahs</Text>
          </View>
          
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons 
              name="search-outline" 
              size={24} 
              color={Colors.primary.tealDark} 
            />
          </TouchableOpacity>
        </View>

        {/* Juz Overview Card */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewTitle}>Juz Overview</Text>
          <View style={styles.overviewStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{surahs.length}</Text>
              <Text style={styles.statLabel}>Surahs</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {surahs.reduce((sum, surah) => sum + (surah.endingVerse - surah.startingVerse + 1), 0)}
              </Text>
              <Text style={styles.statLabel}>Verses</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {Math.round(surahs.reduce((sum, surah) => sum + surah.progress, 0) / surahs.length)}%
              </Text>
              <Text style={styles.statLabel}>Progress</Text>
            </View>
          </View>
        </View>

        {/* Surahs List */}
        <View style={styles.surahsContainer}>
          <Text style={styles.sectionTitle}>Surahs in this Juz</Text>
          <FlatList
            data={surahs}
            renderItem={renderSurahCard}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.surahsList}
          />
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutrals.grayBorder,
  },
  backButton: {
    padding: Spacing.xs,
  },
  headerTitle: {
    flex: 1,
    alignItems: 'center',
  },
  juzTitle: {
    ...Typography.latin.sectionTitle,
    fontSize: 20,
  },
  juzSubtitle: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  searchButton: {
    padding: Spacing.xs,
  },
  overviewCard: {
    backgroundColor: Colors.neutrals.white,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.md,
    borderRadius: BorderRadii.lg,
    padding: Spacing.lg,
    ...Shadows.cardSubtle,
  },
  overviewTitle: {
    ...Typography.latin.cardTitle,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  overviewStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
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
  surahsContainer: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  sectionTitle: {
    ...Typography.latin.sectionTitle,
    marginBottom: Spacing.md,
  },
  surahsList: {
    paddingBottom: 100,
  },
  surahCard: {
    backgroundColor: Colors.neutrals.white,
    borderRadius: BorderRadii.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.cardSubtle,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  surahNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary.tealDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  surahNumberText: {
    ...Typography.latin.cardTitle,
    color: Colors.neutrals.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressIndicator: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.neutrals.grayBorder,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.secondary.goldMedium,
    borderRadius: 3,
  },
  surahInfo: {
    marginBottom: Spacing.md,
  },
  surahNameArabic: {
    ...Typography.arabic.heading2,
    fontSize: 24,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  surahNameEnglish: {
    ...Typography.latin.cardTitle,
    textAlign: 'center',
    marginBottom: Spacing.xs / 2,
  },
  surahNameTransliteration: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextLight,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  cardFooter: {
    alignItems: 'center',
  },
  ayatInfo: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
    marginBottom: Spacing.xs / 2,
  },
  progressText: {
    ...Typography.latin.smallText,
    color: Colors.primary.tealDark,
    fontWeight: '500',
  },
})

export default JuzScreen