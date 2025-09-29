-- Supabase Database Schema for QuranVerse App
-- This schema supports the hierarchical structure: Juz -> Surah -> Ayat

-- Create tables for Quran structure
CREATE TABLE IF NOT EXISTS juz (
    id SERIAL PRIMARY KEY,
    juz_number INTEGER UNIQUE NOT NULL CHECK (juz_number >= 1 AND juz_number <= 30),
    name_arabic TEXT,
    name_english TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS surah (
    id SERIAL PRIMARY KEY,
    surah_number INTEGER UNIQUE NOT NULL CHECK (surah_number >= 1 AND surah_number <= 114),
    name_arabic TEXT NOT NULL,
    name_english TEXT NOT NULL,
    name_transliteration TEXT,
    revelation_place TEXT CHECK (revelation_place IN ('Makkah', 'Madinah')),
    total_ayat INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ayat (
    id SERIAL PRIMARY KEY,
    surah_id INTEGER REFERENCES surah(id) ON DELETE CASCADE,
    juz_id INTEGER REFERENCES juz(id) ON DELETE CASCADE,
    ayat_number INTEGER NOT NULL,
    text_arabic TEXT NOT NULL,
    text_transliteration TEXT,
    teacher_translation TEXT, -- Teacher's Roman English explanation
    teacher_commentary TEXT, -- Detailed commentary/tafsir
    hadith_reference TEXT, -- Related hadith references
    keywords TEXT[], -- For search functionality
    revelation_context TEXT, -- Context of revelation (if applicable)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(surah_id, ayat_number)
);

-- User-related tables
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE,
    full_name TEXT,
    preferred_language TEXT DEFAULT 'en',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User progress tracking
CREATE TABLE IF NOT EXISTS user_progress (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    juz_id INTEGER REFERENCES juz(id) ON DELETE CASCADE,
    surah_id INTEGER REFERENCES surah(id) ON DELETE CASCADE,
    ayat_id INTEGER REFERENCES ayat(id) ON DELETE CASCADE,
    last_read_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_completed BOOLEAN DEFAULT FALSE,
    reading_streak INTEGER DEFAULT 0,
    UNIQUE(user_id, ayat_id)
);

-- Bookmarks
CREATE TABLE IF NOT EXISTS bookmarks (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    ayat_id INTEGER REFERENCES ayat(id) ON DELETE CASCADE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, ayat_id)
);

-- Audio recitations
CREATE TABLE IF NOT EXISTS qari (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    name_arabic TEXT,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audio_recitations (
    id SERIAL PRIMARY KEY,
    ayat_id INTEGER REFERENCES ayat(id) ON DELETE CASCADE,
    qari_id INTEGER REFERENCES qari(id) ON DELETE CASCADE,
    audio_url TEXT NOT NULL,
    duration_seconds INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(ayat_id, qari_id)
);

-- User preferences
CREATE TABLE IF NOT EXISTS user_preferences (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    daily_reading_goal INTEGER DEFAULT 1, -- Number of ayat per day
    preferred_qari_id INTEGER REFERENCES qari(id),
    show_transliteration BOOLEAN DEFAULT TRUE,
    show_teacher_commentary BOOLEAN DEFAULT TRUE,
    font_size TEXT DEFAULT 'medium' CHECK (font_size IN ('small', 'medium', 'large', 'extra_large')),
    theme TEXT DEFAULT 'default' CHECK (theme IN ('default', 'dark', 'high_contrast')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id)
);

-- Search history
CREATE TABLE IF NOT EXISTS search_history (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    search_term TEXT NOT NULL,
    results_count INTEGER DEFAULT 0,
    searched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Juz-Surah mapping table (since surahs can span multiple juz)
CREATE TABLE IF NOT EXISTS juz_surah_mapping (
    id SERIAL PRIMARY KEY,
    juz_id INTEGER REFERENCES juz(id) ON DELETE CASCADE,
    surah_id INTEGER REFERENCES surah(id) ON DELETE CASCADE,
    starting_ayat INTEGER,
    ending_ayat INTEGER,
    UNIQUE(juz_id, surah_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_ayat_surah_id ON ayat(surah_id);
CREATE INDEX IF NOT EXISTS idx_ayat_juz_id ON ayat(juz_id);
CREATE INDEX IF NOT EXISTS idx_ayat_keywords ON ayat USING GIN(keywords);
CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_search_history_user_id ON search_history(user_id);

-- Create functions for auto-updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for auto-updating timestamps
CREATE TRIGGER update_juz_updated_at BEFORE UPDATE ON juz FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_surah_updated_at BEFORE UPDATE ON surah FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_ayat_updated_at BEFORE UPDATE ON ayat FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_preferences_updated_at BEFORE UPDATE ON user_preferences FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Sample data insertion for testing
INSERT INTO juz (juz_number, name_arabic, name_english) VALUES 
(1, 'الم', 'Alif Lam Mim'),
(2, 'سيقول', 'Sayaqul'),
(22, 'ومن يقنت', 'Wa man yuqanit')
ON CONFLICT (juz_number) DO NOTHING;

INSERT INTO surah (surah_number, name_arabic, name_english, name_transliteration, revelation_place, total_ayat) VALUES 
(1, 'الفاتحة', 'The Opening', 'Al-Fatihah', 'Makkah', 7),
(2, 'البقرة', 'The Cow', 'Al-Baqarah', 'Madinah', 286),
(33, 'الأحزاب', 'The Parties', 'Al-Ahzab', 'Madinah', 73)
ON CONFLICT (surah_number) DO NOTHING;

INSERT INTO qari (name, name_arabic, description) VALUES 
('Mishary Rashid Alafasy', 'مشاري راشد العفاسي', 'Popular Kuwaiti Qari'),
('Abdul Rahman Al-Sudais', 'عبد الرحمن السديس', 'Imam of Masjid al-Haram'),
('Saad Al-Ghamdi', 'سعد الغامدي', 'Saudi Arabian Qari')
ON CONFLICT DO NOTHING;