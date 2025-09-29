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
import { Colors, Typography, Spacing, BorderRadii } from '../theme'

const BookmarksScreen = ({ navigation }) => {
  const [bookmarks] = useState([
    {
      id: 1,
      surahName: "Al-Baqarah",
      verseNumber: 105,
      arabicText: "وَدَّ كَثِيرٌ مِّنْ أَهْلِ الْكِتَابِ لَوْ يَرُدُّونَكُم",
      translation: "Many of the People of the Book wish they could turn you back...",
      notes: "Important verse about patience",
      dateAdded: "2 days ago"
    },
    {
      id: 2,
      surahName: "Al-Ahzab",
      verseNumber: 35,
      arabicText: "إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ",
      translation: "Indeed, the Muslim men and Muslim women, the believing men and believing women...",
      notes: "10 qualities of believers",
      dateAdded: "1 week ago"
    }
  ])

  const renderBookmark = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.bookmarkCard, { backgroundColor: getCardBackground(index) }]}
      onPress={() => navigation.navigate('Verse', { 
        surahName: item.surahName, 
        verseNumber: item.verseNumber 
      })}
    >
      <View style={styles.cardHeader}>
        <View style={styles.surahInfo}>
          <Text style={styles.surahVerse}>{item.surahName} • Verse {item.verseNumber}</Text>
          <Text style={styles.dateAdded}>{item.dateAdded}</Text>
        </View>
        <Ionicons 
          name="bookmark" 
          size={20} 
          color={Colors.secondary.goldMedium} 
        />
      </View>
      
      <Text style={styles.arabicText}>{item.arabicText}</Text>
      <Text style={styles.translationText}>{item.translation}</Text>
      
      {item.notes && (
        <View style={styles.notesContainer}>
          <Text style={styles.notesLabel}>Notes:</Text>
          <Text style={styles.notesText}>{item.notes}</Text>
        </View>
      )}
    </TouchableOpacity>
  )

  const getCardBackground = (index) => {
    const backgrounds = [
      Colors.backgrounds.creamLight,
      '#E7E0D3',
      Colors.secondary.goldLight
    ]
    return backgrounds[index % backgrounds.length]
  }

  return (
    <LinearGradient
      colors={Colors.gradients.appBackground}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Bookmarks</Text>
        </View>

        {bookmarks.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons 
              name="bookmark-outline" 
              size={64} 
              color={Colors.neutrals.grayBorder} 
            />
            <Text style={styles.emptyStateTitle}>No Bookmarks Yet</Text>
            <Text style={styles.emptyStateSubtitle}>
              Save verses you want to revisit later
            </Text>
          </View>
        ) : (
          <FlatList
            data={bookmarks}
            renderItem={renderBookmark}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.bookmarksList}
            showsVerticalScrollIndicator={false}
          />
        )}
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyStateTitle: {
    ...Typography.latin.sectionTitle,
    textAlign: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  emptyStateSubtitle: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextLight,
    textAlign: 'center',
  },
  bookmarksList: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 100,
  },
  bookmarkCard: {
    borderWidth: 1,
    borderColor: Colors.neutrals.grayBorder,
    borderRadius: BorderRadii.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  surahInfo: {
    flex: 1,
  },
  surahVerse: {
    ...Typography.latin.cardTitle,
    marginBottom: Spacing.xs / 2,
  },
  dateAdded: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  arabicText: {
    ...Typography.arabic.bodyRegular,
    textAlign: 'right',
    marginBottom: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: Spacing.sm,
    borderRadius: BorderRadii.sm,
  },
  translationText: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextLight,
    marginBottom: Spacing.md,
  },
  notesContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: Spacing.sm,
    borderRadius: BorderRadii.sm,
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
  },
})

export default BookmarksScreen