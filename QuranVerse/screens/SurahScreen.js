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

const SurahScreen = ({ navigation, route }) => {
  const { surahId = 1, surahName = "Al-Fatihah" } = route.params || {}
  
  const [surahInfo] = useState({
    number: 1,
    nameArabic: 'الفاتحة',
    nameEnglish: 'Al-Fatihah',
    nameTransliteration: 'The Opening',
    revelation: 'Makkah',
    totalAyat: 7,
    juzNumber: 1
  })

  const [verses] = useState([
    {
      id: 1,
      number: 1,
      arabicText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      translation: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      teacherNotes: 'The opening verse that begins most chapters...',
      isBookmarked: false
    },
    {
      id: 2,
      number: 2,
      arabicText: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      translation: 'All praise is due to Allah, Lord of the worlds.',
      teacherNotes: 'This verse teaches us about praising Allah...',
      isBookmarked: true
    },
    {
      id: 3,
      number: 3,
      arabicText: 'الرَّحْمَٰنِ الرَّحِيمِ',
      translation: 'The Entirely Merciful, the Especially Merciful.',
      teacherNotes: 'These are two of the most beautiful names of Allah...',
      isBookmarked: false
    }
  ])

  const [bookmarkedVerses, setBookmarkedVerses] = useState(
    verses.filter(v => v.isBookmarked).map(v => v.id)
  )

  const toggleBookmark = (verseId) => {
    setBookmarkedVerses(prev => 
      prev.includes(verseId) 
        ? prev.filter(id => id !== verseId)
        : [...prev, verseId]
    )
  }

  const renderVerseCard = ({ item }) => (
    <TouchableOpacity
      style={styles.verseCard}
      onPress={() => navigation.navigate('Verse', { 
        surahName: surahInfo.nameEnglish,
        verseNumber: item.number,
        juzNumber: surahInfo.juzNumber
      })}
    >
      <View style={styles.verseHeader}>
        <View style={styles.verseNumber}>
          <Text style={styles.verseNumberText}>{item.number}</Text>
        </View>
        <TouchableOpacity 
          style={styles.bookmarkButton}
          onPress={() => toggleBookmark(item.id)}
        >
          <Ionicons 
            name={bookmarkedVerses.includes(item.id) ? "bookmark" : "bookmark-outline"} 
            size={20} 
            color={bookmarkedVerses.includes(item.id) ? Colors.secondary.goldMedium : Colors.neutrals.grayTextLight} 
          />
        </TouchableOpacity>
      </View>
      
      <Text style={styles.arabicText}>{item.arabicText}</Text>
      <Text style={styles.translationText}>{item.translation}</Text>
      
      {item.teacherNotes && (
        <View style={styles.notesPreview}>
          <Text style={styles.notesLabel}>Teacher's Note:</Text>
          <Text style={styles.notesText} numberOfLines={2}>
            {item.teacherNotes}
          </Text>
        </View>
      )}
      
      <View style={styles.verseFooter}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="play-circle-outline" size={16} color={Colors.primary.tealDark} />
          <Text style={styles.actionText}>Listen</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share-outline" size={16} color={Colors.primary.tealDark} />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
        
        <View style={styles.expandIndicator}>
          <Ionicons name="chevron-forward" size={16} color={Colors.neutrals.grayTextLight} />
        </View>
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
            <Text style={styles.surahTitle}>{surahInfo.nameEnglish}</Text>
            <Text style={styles.surahSubtitle}>
              {surahInfo.nameTransliteration} • {surahInfo.revelation}
            </Text>
          </View>
          
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons 
              name="search-outline" 
              size={24} 
              color={Colors.primary.tealDark} 
            />
          </TouchableOpacity>
        </View>

        {/* Surah Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.surahNameArabic}>{surahInfo.nameArabic}</Text>
          <Text style={styles.surahNameEnglish}>{surahInfo.nameEnglish}</Text>
          
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Revelation</Text>
              <Text style={styles.infoValue}>{surahInfo.revelation}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Verses</Text>
              <Text style={styles.infoValue}>{surahInfo.totalAyat}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Juz</Text>
              <Text style={styles.infoValue}>{surahInfo.juzNumber}</Text>
            </View>
          </View>
        </View>

        {/* Verses List */}
        <View style={styles.versesContainer}>
          <View style={styles.versesHeader}>
            <Text style={styles.sectionTitle}>Verses</Text>
            <Text style={styles.versesCount}>{verses.length} verses</Text>
          </View>
          
          <FlatList
            data={verses}
            renderItem={renderVerseCard}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.versesList}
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
  surahTitle: {
    ...Typography.latin.sectionTitle,
    fontSize: 18,
  },
  surahSubtitle: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  searchButton: {
    padding: Spacing.xs,
  },
  infoCard: {
    backgroundColor: Colors.neutrals.white,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.md,
    borderRadius: BorderRadii.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    ...Shadows.cardSubtle,
  },
  surahNameArabic: {
    ...Typography.arabic.heading1,
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  surahNameEnglish: {
    ...Typography.latin.cardTitle,
    fontSize: 20,
    marginBottom: Spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
    marginBottom: Spacing.xs / 2,
  },
  infoValue: {
    ...Typography.latin.bodyText,
    fontWeight: '600',
    color: Colors.primary.tealDark,
  },
  versesContainer: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  versesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.latin.sectionTitle,
  },
  versesCount: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  versesList: {
    paddingBottom: 100,
  },
  verseCard: {
    backgroundColor: Colors.neutrals.white,
    borderRadius: BorderRadii.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.cardSubtle,
  },
  verseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  verseNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.secondary.goldMedium,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verseNumberText: {
    ...Typography.latin.cardTitle,
    color: Colors.neutrals.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  bookmarkButton: {
    padding: Spacing.xs,
  },
  arabicText: {
    ...Typography.arabic.bodyLarge,
    textAlign: 'right',
    lineHeight: 40,
    marginBottom: Spacing.md,
    backgroundColor: Colors.backgrounds.parchment,
    padding: Spacing.md,
    borderRadius: BorderRadii.md,
  },
  translationText: {
    ...Typography.latin.bodyText,
    lineHeight: 22,
    marginBottom: Spacing.md,
    color: Colors.neutrals.grayTextDark,
  },
  notesPreview: {
    backgroundColor: Colors.backgrounds.creamLight,
    padding: Spacing.sm,
    borderRadius: BorderRadii.sm,
    marginBottom: Spacing.md,
  },
  notesLabel: {
    ...Typography.latin.smallText,
    fontWeight: '600',
    color: Colors.primary.tealDark,
    marginBottom: Spacing.xs / 2,
  },
  notesText: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextDark,
    lineHeight: 18,
  },
  verseFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  actionText: {
    ...Typography.latin.smallText,
    color: Colors.primary.tealDark,
    marginLeft: Spacing.xs,
  },
  expandIndicator: {
    marginLeft: 'auto',
  },
})

export default SurahScreen