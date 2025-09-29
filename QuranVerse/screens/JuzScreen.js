import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'

const JuzScreen = ({ navigation, route }) => {
  const { juzNumber = 1 } = route.params || {}
  
  const surahs = [
    { id: 1, nameArabic: 'الفاتحة', nameEnglish: 'Al-Fatihah', totalAyat: 7 },
    { id: 2, nameArabic: 'البقرة', nameEnglish: 'Al-Baqarah', totalAyat: 286 },
    { id: 3, nameArabic: 'آل عمران', nameEnglish: 'Aal-E-Imran', totalAyat: 200 },
  ]

  const renderSurahCard = ({ item }) => (
    <TouchableOpacity
      style={styles.surahCard}
      onPress={() => navigation.navigate('Surah', { 
        surahId: item.id,
        surahName: item.nameEnglish 
      })}
    >
      <Text style={styles.surahNumber}>{item.id}</Text>
      <Text style={styles.surahArabic}>{item.nameArabic}</Text>
      <Text style={styles.surahEnglish}>{item.nameEnglish}</Text>
      <Text style={styles.ayatCount}>{item.totalAyat} Ayats</Text>
      <Ionicons name="chevron-forward" size={16} color="#4F6866" />
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      <View style={styles.safeArea}>
        {/* Simple Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color="#4F6866" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Juz {juzNumber}</Text>
          <View style={styles.headerRight} />
        </View>

        {/* Simple Surahs List */}
        <Text style={styles.sectionTitle}>Surahs in Juz {juzNumber}</Text>
        <FlatList
          data={surahs}
          renderItem={renderSurahCard}
          keyExtractor={(item) => item.id.toString()}
          style={styles.surahsList}
          showsVerticalScrollIndicator={false}
        />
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
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4F6866',
  },
  headerRight: {
    width: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4F6866',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  surahsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  surahCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#D4AC64',
  },
  surahNumber: {
    fontSize: 12,
    color: '#4F6866',
    width: 25,
  },
  surahArabic: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4F6866',
    flex: 1,
    textAlign: 'center',
  },
  surahEnglish: {
    fontSize: 12,
    color: '#4F6866',
    flex: 1,
  },
  ayatCount: {
    fontSize: 10,
    color: '#A0A0A0',
    marginRight: 10,
  },
})

export default JuzScreen