import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'

const HomeScreen = ({ navigation }) => {
  
  const handleJuzPress = (juzNumber) => {
    navigation.navigate('Juz', { juzNumber })
  }

  const juzData = [
    { id: 1, nameArabic: 'عالية', nameEnglish: 'Alif Lam Mim', color: '#C9DCE5' },
    { id: 2, nameArabic: 'سيقول', nameEnglish: 'Sayaqul', color: '#E8E2D9' },
    { id: 3, nameArabic: 'تلك الرسل', nameEnglish: 'Tilkar Rusul', color: '#D4CBCD' },
    { id: 4, nameArabic: 'لن تنالوا', nameEnglish: 'Lan Tanaalu', color: '#D4D5DF' },
    { id: 5, nameArabic: 'والمحصنات', nameEnglish: 'Wal Muhsanat', color: '#C9DCE5' },
    // Continue for all 30...
  ]

  const renderJuzCard = ({ item }) => (
    <TouchableOpacity 
      style={[styles.juzListCard, { backgroundColor: item.color }]}
      onPress={() => handleJuzPress(item.id)}
    >
      <Text style={styles.juzListNumber}>Juz {item.id}</Text>
      <Text style={styles.juzListArabic}>{item.nameArabic}</Text>
      <Text style={styles.juzListEnglish}>{item.nameEnglish}</Text>
      <Ionicons name="chevron-forward" size={16} color="#4F6866" />
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      <View style={styles.safeArea}>
        {/* Simple Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="menu" size={20} color="#4F6866" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>QuranVerse</Text>
          <View style={styles.headerActions}>
            <Ionicons name="headset-outline" size={18} color="#4F6866" style={styles.headerIcon} />
            <Ionicons name="bookmark-outline" size={18} color="#4F6866" style={styles.headerIcon} />
            <Ionicons name="settings-outline" size={18} color="#4F6866" style={styles.headerIcon} />
          </View>
        </View>

        {/* Continue Reading - Simple */}
        <TouchableOpacity style={styles.continueCard}>
          <Text style={styles.continueTitle}>Continue Reading</Text>
          <Text style={styles.continueSurah}>Surah Al-Baqarah (2) Verse 105</Text>
          <Text style={styles.continueDetail}>Revelation: Madinah | Verse 288</Text>
        </TouchableOpacity>

        {/* Quran Overview - Simple List */}
        <Text style={styles.sectionTitle}>Quran Overview</Text>
        
        <FlatList
          data={juzData}
          renderItem={renderJuzCard}
          keyExtractor={(item) => item.id.toString()}
          style={styles.juzList}
          showsVerticalScrollIndicator={false}
        />

        {/* Last Read - Simple */}
        <View style={styles.lastReadCard}>
          <Text style={styles.lastReadTitle}>Last Read: Juz 22 • Surah Al-Ahzab • Ayat 35</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5EC',
  },
  safeArea: {
    flex: 1,
    paddingTop: 50,
  },
  // Simple Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FAF5EC',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4F6866',
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerIcon: {
    marginLeft: 15,
  },
  
  // Continue Reading - Simple
  continueCard: {
    backgroundColor: '#7F968B',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 15,
  },
  continueTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  continueSurah: {
    color: 'white',
    fontSize: 18,
    marginBottom: 3,
  },
  continueDetail: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
  
  // Section Title
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4F6866',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  
  // Juz List - Simple vertical cards
  juzList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  juzListCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#D4AC64',
  },
  juzListNumber: {
    fontSize: 12,
    color: '#4F6866',
    width: 40,
  },
  juzListArabic: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4F6866',
    flex: 1,
    textAlign: 'center',
  },
  juzListEnglish: {
    fontSize: 12,
    color: '#4F6866',
    flex: 1,
    textAlign: 'right',
  },
  
  // Last Read - Simple
  lastReadCard: {
    backgroundColor: '#F2E8D7',
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D4AC64',
  },
  lastReadTitle: {
    fontSize: 14,
    color: '#4F6866',
    textAlign: 'center',
  },
})

export default HomeScreen