import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Colors, Typography, Spacing, BorderRadii } from '../theme'

const SearchResultCard = ({ 
  title = "خيرة التوبة",
  subtitle = "Surah 911 Light Verse", 
  description = "Verse 35",
  tags = "Tags: Divine excellence",
  arabicText = "وَاسْتَغْفِرْ مِنْ ذَنْبِكَ وَسَبِّحْ بِحَمْدِ رَبِّكَ بِالْعَشِيِّ وَالْإِبْكَارِ",
  translation = "Ask for forgiveness for your sin, and praise your Lord in the evening and the morning.",
  variant = 0,
  onPress,
  onBookmark 
}) => {
  // Get background color variant
  const getBackgroundColor = (variantIndex) => {
    const variants = [
      Colors.backgrounds.creamLight,
      '#E7E0D3',
      Colors.secondary.goldLight
    ]
    return variants[variantIndex % variants.length]
  }

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: getBackgroundColor(variant) }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
          <TouchableOpacity 
            style={styles.bookmarkButton}
            onPress={onBookmark}
          >
            <Ionicons 
              name="bookmark-outline" 
              size={20} 
              color={Colors.secondary.goldMedium} 
            />
          </TouchableOpacity>
        </View>
        
        {/* Description */}
        <Text style={styles.description}>{description}</Text>
        
        {/* Tags */}
        <Text style={styles.tags}>{tags}</Text>
        
        {/* Arabic Text */}
        <Text style={styles.arabicText}>{arabicText}</Text>
        
        {/* Translation */}
        <Text style={styles.translation}>{translation}</Text>
        
        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerLeft}>
            <Ionicons 
              name="play-circle-outline" 
              size={16} 
              color={Colors.neutrals.grayTextLight} 
            />
            <Text style={styles.footerText}>Listen</Text>
          </View>
          <Ionicons 
            name="chevron-forward" 
            size={16} 
            color={Colors.neutrals.grayTextLight} 
          />
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: Colors.neutrals.grayBorder,
    borderRadius: BorderRadii.md,
    marginVertical: Spacing.xs,
    marginHorizontal: Spacing.md,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    ...Typography.latin.cardTitle,
    marginBottom: Spacing.xs / 2,
  },
  subtitle: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
  },
  bookmarkButton: {
    padding: Spacing.xs,
  },
  description: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextDark,
    marginBottom: Spacing.xs,
  },
  tags: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
    fontStyle: 'italic',
    marginBottom: Spacing.md,
  },
  arabicText: {
    ...Typography.arabic.bodyRegular,
    textAlign: 'right',
    lineHeight: 28,
    marginBottom: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: Spacing.sm,
    borderRadius: BorderRadii.sm,
  },
  translation: {
    ...Typography.latin.bodyText,
    color: Colors.neutrals.grayTextLight,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    ...Typography.latin.smallText,
    color: Colors.neutrals.grayTextLight,
    marginLeft: Spacing.xs,
  },
})

export default SearchResultCard