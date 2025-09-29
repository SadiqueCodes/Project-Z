import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { Colors, Typography, Spacing, BorderRadii } from '../theme'
import SearchResultCard from '../components/SearchResultCard'
import { quranAPI } from '../config/supabase'

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  // Sample search results data
  const sampleResults = [
    {
      id: 1,
      title: "خيرة التوبة",
      subtitle: "Surah 911 Light Verse",
      description: "Verse 35",
      tags: "Tags: Divine excellence",
      arabicText: "وَاسْتَغْفِرْ مِنْ ذَنْبِكَ وَسَبِّحْ بِحَمْدِ رَبِّكَ بِالْعَشِيِّ وَالْإِبْكَارِ",
      translation: "Ask for forgiveness for your sin, and praise your Lord in the evening and the morning.",
      variant: 0
    },
    {
      id: 2,
      title: "فليس الليل",
      subtitle: "Surah 441 Light Verse",
      description: "Verse 24",
      tags: "Tags: Divine excellence",
      arabicText: "فَاصْبِرْ إِنَّ وَعْدَ اللَّهِ حَقٌّ وَلَا يَسْتَخِفَّنَّكَ الَّذِينَ لَا يُوقِنُونَ",
      translation: "So be patient. Indeed, the promise of Allah is true. And let them not disquiet you who are not certain [in faith].",
      variant: 1
    },
    {
      id: 3,
      title: "مبين الليث",
      subtitle: "Surah Baghgent Light Verse",
      description: "Verse 25",
      tags: "Tags: Divine excellence",
      arabicText: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا",
      translation: "And of His signs is that He created for you from yourselves mates that you may find tranquility in them.",
      variant: 2
    }
  ]

  useEffect(() => {
    if (searchQuery.length > 2) {
      performSearch()
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  const performSearch = async () => {
    try {
      setIsSearching(true)
      const results = await quranAPI.searchAyats(searchQuery)
      
      if (results && results.length > 0) {
        // Transform database results to match component format
        const transformedResults = results.map((item, index) => ({
          id: item.id,
          title: item.surah?.name_arabic || "Unknown Surah",
          subtitle: `Surah ${item.surah?.surah_number} ${item.surah?.name_english} Verse`,
          description: `Verse ${item.ayat_number}`,
          tags: `Tags: ${item.keywords?.join(', ') || 'No tags'}`,
          arabicText: item.text_arabic,
          translation: item.teacher_translation || item.teacher_commentary || "No translation available",
          variant: index % 3
        }))
        setSearchResults(transformedResults)
      } else {
        // Fallback to sample results if no database results
        setSearchResults(sampleResults.filter(result => 
          result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          result.translation.toLowerCase().includes(searchQuery.toLowerCase())
        ))
      }
    } catch (error) {
      console.error('Search error:', error)
      // Fallback to sample results on error
      setSearchResults(sampleResults.filter(result => 
        result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.translation.toLowerCase().includes(searchQuery.toLowerCase())
      ))
    } finally {
      setIsSearching(false)
    }
  }

  const handleResultPress = (result) => {
    navigation.navigate('Verse', {
      ayatId: result.id,
      surahName: result.title,
      verseNumber: result.description.split(' ')[1]
    })
  }

  const handleBookmark = (result) => {
    // TODO: Implement bookmark functionality
    console.log('Bookmark pressed for:', result.title)
  }

  const renderSearchResult = ({ item, index }) => (
    <SearchResultCard
      {...item}
      variant={index}
      onPress={() => handleResultPress(item)}
      onBookmark={() => handleBookmark(item)}
    />
  )

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons 
        name="search-outline" 
        size={64} 
        color={Colors.neutrals.grayBorder} 
      />
      <Text style={styles.emptyStateTitle}>Search the Quran</Text>
      <Text style={styles.emptyStateSubtitle}>
        Find verses, surahs, or topics from your teacher's explanations
      </Text>
    </View>
  )

  return (
    <LinearGradient
      colors={Colors.gradients.appBackground}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Search</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons 
              name="search" 
              size={20} 
              color={Colors.neutrals.grayTextLight} 
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search verses, topics, or keywords..."
              placeholderTextColor={Colors.neutrals.grayTextLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={styles.clearButton}
              >
                <Ionicons 
                  name="close-circle" 
                  size={20} 
                  color={Colors.neutrals.grayTextLight} 
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Search Results or Empty State */}
        {searchQuery.length === 0 ? (
          renderEmptyState()
        ) : (
          <View style={styles.resultsContainer}>
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsTitle}>
                Search Results
              </Text>
              <Text style={styles.resultsSubtitle}>
                Results for "{searchQuery}"
              </Text>
            </View>
            
            {isSearching ? (
              <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Searching...</Text>
              </View>
            ) : (
              <FlatList
                data={searchResults}
                renderItem={renderSearchResult}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.resultsList}
                ListEmptyComponent={() => (
                  <View style={styles.noResults}>
                    <Text style={styles.noResultsText}>
                      No results found for "{searchQuery}"
                    </Text>
                  </View>
                )}
              />
            )}
          </View>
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
  searchContainer: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgrounds.creamLight,
    borderWidth: 1,
    borderColor: Colors.neutrals.grayBorder,
    borderRadius: BorderRadii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextDark,
  },
  clearButton: {
    padding: Spacing.xs,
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
    lineHeight: 22,
  },
  resultsContainer: {
    flex: 1,
  },
  resultsHeader: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  resultsTitle: {
    ...Typography.latin.sectionTitle,
    marginBottom: Spacing.xs,
  },
  resultsSubtitle: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextLight,
  },
  resultsList: {
    paddingBottom: 100, // Space for tab bar
  },
  noResults: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  noResultsText: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextLight,
    textAlign: 'center',
  },
})

export default SearchScreen