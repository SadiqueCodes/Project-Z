import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { Colors, Typography, Spacing, BorderRadii, Shadows } from '../theme'

const VerseScreen = ({ navigation, route }) => {
  const { surahName = "Al-Baqarah", verseNumber = 105, juzNumber = 1 } = route.params || {}
  
  // Sample verse data (based on your teacher's example)
  const [verseData] = useState({
    bismillah: "ﺑِﺴْــــــﻢِﷲِﺍﻟﺮَّﺣْﻤَﻦِﺍلرَّﺣِﻴم",
    surahInfo: {
      nameArabic: "ﺳﻮﺭﺓ ﺍﻟﺒﻘﺮﺓ",
      nameEnglish: "Surah Al-Baqarah",
      number: 2,
      juzNumber: 1,
      revelation: "Madinah"
    },
    ayat: {
      number: 105,
      arabicText: "وَدَّ كَثِيرٌ مِّنْ أَهْلِ الْكِتَابِ لَوْ يَرُدُّونَكُم مِّن بَعْدِ إِيمَانِكُمْ كُفَّارًا حَسَدًا مِّنْ عِندِ أَنفُسِهِم",
      transliteration: "Wadda katheerun min ahli alkitabi law yaruddoonakum min baAAdi eemanikum kuffaran hasadan min AAindi anfusihim",
      teacherTranslation: "Many of the People of the Book wish they could turn you back to disbelief after you have believed, out of envy from within themselves.",
      teacherCommentary: `Is aayat mein ye bataya gaya hai k ek mard aur ek aurat ko kaisa hona chahiye.
      
Allah Ta'ala ke pasandida mard aur aurat kaun hain, unki kya sifaat hain, is aayat mein 10 khususiyaat ginwaayi gayi hain. Falah paane waale mard aur aurat wahi hain, jinme ye 10 sifaat ho'n.

Hadith Reference: "Umm 'Umarah Al-Ansariyyah bayan karti hain k unhone Nabi sallallahu alaihi wa sallam ki khidmat mein haazir ho kar kaha ke mai dekhti hun k Qur'an e majeed mein har cheez ka hukm sirf mardo ke liye aur main aurton k liye kisi cheez ka hukm nahi dekhti, to ye aayat naazil hui"

Jami At Tirmizih: 3211`
    }
  })

  const [isBookmarked, setIsBookmarked] = useState(false)
  const [showTransliteration, setShowTransliteration] = useState(true)

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
    // TODO: Implement actual bookmark functionality
  }

  const handlePlayAudio = () => {
    // TODO: Implement audio playback
    console.log('Playing audio for verse', verseNumber)
  }

  const handleShare = () => {
    // TODO: Implement share functionality
    console.log('Sharing verse', verseNumber)
  }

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
            <Text style={styles.surahName}>{verseData.surahInfo.nameEnglish}</Text>
            <Text style={styles.surahMeta}>
              Juz {verseData.surahInfo.juzNumber} • {verseData.surahInfo.revelation}
            </Text>
          </View>
          
          <TouchableOpacity 
            style={styles.bookmarkButton}
            onPress={handleBookmark}
          >
            <Ionicons 
              name={isBookmarked ? "bookmark" : "bookmark-outline"} 
              size={24} 
              color={isBookmarked ? Colors.secondary.goldMedium : Colors.primary.tealDark} 
            />
          </TouchableOpacity>
        </View>

        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Bismillah */}
          <View style={styles.bismillahContainer}>
            <Text style={styles.bismillah}>{verseData.bismillah}</Text>
          </View>

          {/* Verse Container */}
          <View style={styles.verseContainer}>
            {/* Verse Number Badge */}
            <View style={styles.verseNumberBadge}>
              <Text style={styles.verseNumberText}>{verseData.ayat.number}</Text>
            </View>

            {/* Arabic Text */}
            <View style={styles.arabicContainer}>
              <Text style={styles.arabicText}>{verseData.ayat.arabicText}</Text>
            </View>

            {/* Transliteration Toggle */}
            <TouchableOpacity 
              style={styles.toggleButton}
              onPress={() => setShowTransliteration(!showTransliteration)}
            >
              <Text style={styles.toggleText}>
                {showTransliteration ? 'Hide' : 'Show'} Transliteration
              </Text>
              <Ionicons 
                name={showTransliteration ? 'chevron-up' : 'chevron-down'} 
                size={16} 
                color={Colors.primary.tealDark} 
              />
            </TouchableOpacity>

            {/* Transliteration */}
            {showTransliteration && (
              <View style={styles.transliterationContainer}>
                <Text style={styles.transliterationText}>
                  {verseData.ayat.transliteration}
                </Text>
              </View>
            )}

            {/* Teacher's Translation */}
            <View style={styles.translationContainer}>
              <Text style={styles.sectionLabel}>Translation:</Text>
              <Text style={styles.translationText}>
                {verseData.ayat.teacherTranslation}
              </Text>
            </View>

            {/* Teacher's Commentary */}
            <View style={styles.commentaryContainer}>
              <Text style={styles.sectionLabel}>Teacher's Commentary:</Text>
              <Text style={styles.commentaryText}>
                {verseData.ayat.teacherCommentary}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handlePlayAudio}
            >
              <Ionicons 
                name="play-circle-outline" 
                size={24} 
                color={Colors.primary.tealDark} 
              />
              <Text style={styles.actionButtonText}>Listen</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleShare}
            >
              <Ionicons 
                name="share-outline" 
                size={24} 
                color={Colors.primary.tealDark} 
              />
              <Text style={styles.actionButtonText}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleBookmark}
            >
              <Ionicons 
                name={isBookmarked ? "bookmark" : "bookmark-outline"} 
                size={24} 
                color={Colors.primary.tealDark} 
              />
              <Text style={styles.actionButtonText}>
                {isBookmarked ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>
          </View>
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
  surahName: {
    ...Typography.latin.cardTitle,
    fontSize: 18,
  },
  surahMeta: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  bookmarkButton: {
    padding: Spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  bismillahContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  bismillah: {
    ...Typography.arabic.heading2,
    fontSize: 20,
    textAlign: 'center',
  },
  verseContainer: {
    backgroundColor: Colors.neutrals.white,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadii.lg,
    padding: Spacing.lg,
    ...Shadows.cardSubtle,
  },
  verseNumberBadge: {
    alignSelf: 'center',
    backgroundColor: Colors.secondary.goldMedium,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  verseNumberText: {
    ...Typography.latin.cardTitle,
    color: Colors.neutrals.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  arabicContainer: {
    marginBottom: Spacing.lg,
  },
  arabicText: {
    ...Typography.arabic.bodyLarge,
    textAlign: 'right',
    lineHeight: 50,
    backgroundColor: Colors.backgrounds.parchment,
    padding: Spacing.md,
    borderRadius: BorderRadii.md,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
  },
  toggleText: {
    ...Typography.latin.smallText,
    color: Colors.primary.tealDark,
    marginRight: Spacing.xs,
  },
  transliterationContainer: {
    marginBottom: Spacing.lg,
  },
  transliterationText: {
    ...Typography.latin.bodyText,
    fontStyle: 'italic',
    color: Colors.neutrals.grayTextLight,
    lineHeight: 24,
    textAlign: 'center',
  },
  translationContainer: {
    marginBottom: Spacing.lg,
  },
  commentaryContainer: {
    marginBottom: Spacing.lg,
  },
  sectionLabel: {
    ...Typography.latin.cardTitle,
    marginBottom: Spacing.sm,
    fontSize: 14,
  },
  translationText: {
    ...Typography.latin.bodyText,
    lineHeight: 24,
    color: Colors.neutrals.grayTextDark,
  },
  commentaryText: {
    ...Typography.latin.bodyText,
    lineHeight: 26,
    color: Colors.neutrals.grayTextDark,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  actionButton: {
    alignItems: 'center',
    padding: Spacing.md,
  },
  actionButtonText: {
    ...Typography.latin.smallText,
    color: Colors.primary.tealDark,
    marginTop: Spacing.xs,
  },
})

export default VerseScreen