import { createClient } from '@supabase/supabase-js'

// Load from environment variables
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// API functions for the app
export const quranAPI = {
  // Get all Juz
  async getAllJuz() {
    const { data, error } = await supabase
      .from('juz')
      .select('*')
      .order('juz_number')
    
    if (error) throw error
    return data
  },

  // Get Surahs in a specific Juz
  async getSurahsByJuz(juzId) {
    const { data, error } = await supabase
      .from('juz_surah_mapping')
      .select(`
        *,
        surah:surah_id (
          id,
          surah_number,
          name_arabic,
          name_english,
          name_transliteration,
          total_ayat
        )
      `)
      .eq('juz_id', juzId)
    
    if (error) throw error
    return data
  },

  // Get all Surahs
  async getAllSurahs() {
    const { data, error } = await supabase
      .from('surah')
      .select('*')
      .order('surah_number')
    
    if (error) throw error
    return data
  },

  // Get Ayats from a specific Surah
  async getAyatsBySurah(surahId) {
    const { data, error } = await supabase
      .from('ayat')
      .select(`
        *,
        surah:surah_id (name_arabic, name_english, surah_number),
        juz:juz_id (juz_number)
      `)
      .eq('surah_id', surahId)
      .order('ayat_number')
    
    if (error) throw error
    return data
  },

  // Get specific Ayat
  async getAyat(ayatId) {
    const { data, error } = await supabase
      .from('ayat')
      .select(`
        *,
        surah:surah_id (name_arabic, name_english, surah_number),
        juz:juz_id (juz_number)
      `)
      .eq('id', ayatId)
      .single()
    
    if (error) throw error
    return data
  },

  // Search functionality
  async searchAyats(searchTerm) {
    const { data, error } = await supabase
      .from('ayat')
      .select(`
        *,
        surah:surah_id (name_arabic, name_english, surah_number),
        juz:juz_id (juz_number)
      `)
      .or(`teacher_translation.ilike.%${searchTerm}%,teacher_commentary.ilike.%${searchTerm}%,keywords.cs.{${searchTerm}}`)
    
    if (error) throw error
    return data
  },

  // User progress functions
  async getUserProgress(userId) {
    const { data, error } = await supabase
      .from('user_progress')
      .select(`
        *,
        ayat:ayat_id (
          id,
          ayat_number,
          surah:surah_id (name_arabic, name_english)
        )
      `)
      .eq('user_id', userId)
      .order('last_read_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Update user progress
  async updateProgress(userId, ayatId, isCompleted = false) {
    const { data, error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: userId,
        ayat_id: ayatId,
        is_completed: isCompleted,
        last_read_at: new Date().toISOString()
      })
      .select()
    
    if (error) throw error
    return data
  },

  // Bookmark functions
  async getUserBookmarks(userId) {
    const { data, error } = await supabase
      .from('bookmarks')
      .select(`
        *,
        ayat:ayat_id (
          *,
          surah:surah_id (name_arabic, name_english, surah_number)
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Add/remove bookmark
  async toggleBookmark(userId, ayatId, notes = '') {
    // First check if bookmark exists
    const { data: existing } = await supabase
      .from('bookmarks')
      .select('id')
      .eq('user_id', userId)
      .eq('ayat_id', ayatId)
      .single()

    if (existing) {
      // Remove bookmark
      const { error } = await supabase
        .from('bookmarks')
        .delete()
        .eq('id', existing.id)
      
      if (error) throw error
      return { action: 'removed' }
    } else {
      // Add bookmark
      const { data, error } = await supabase
        .from('bookmarks')
        .insert({
          user_id: userId,
          ayat_id: ayatId,
          notes: notes
        })
        .select()
      
      if (error) throw error
      return { action: 'added', data }
    }
  },

  // Get Qari list
  async getAllQari() {
    const { data, error } = await supabase
      .from('qari')
      .select('*')
      .eq('is_active', true)
      .order('name')
    
    if (error) throw error
    return data
  },

  // Get audio recitation for an ayat
  async getAudioRecitation(ayatId, qariId) {
    const { data, error } = await supabase
      .from('audio_recitations')
      .select(`
        *,
        qari:qari_id (name, name_arabic)
      `)
      .eq('ayat_id', ayatId)
      .eq('qari_id', qariId)
      .single()
    
    if (error) throw error
    return data
  }
}