-- Quick setup script to populate database with initial data
-- Run this in Supabase SQL Editor after creating the schema

-- Insert Juz data
INSERT INTO juz (juz_number, name_arabic, name_english) VALUES 
(1, 'الم', 'Alif Lam Mim'),
(2, 'سيقول', 'Sayaqul'),
(3, 'تلك الرسل', 'Tilkar Rusul'),
(4, 'لن تنالوا', 'Lan Tanaalu'),
(5, 'والمحصنات', 'Wal Muhsanat'),
(22, 'ومن يقنت', 'Wa man yuqanit')
ON CONFLICT (juz_number) DO NOTHING;

-- Insert Surah data
INSERT INTO surah (surah_number, name_arabic, name_english, name_transliteration, revelation_place, total_ayat) VALUES 
(1, 'الفاتحة', 'Al-Fatihah', 'The Opening', 'Makkah', 7),
(2, 'البقرة', 'Al-Baqarah', 'The Cow', 'Madinah', 286),
(33, 'الأحزاب', 'Al-Ahzab', 'The Parties', 'Madinah', 73)
ON CONFLICT (surah_number) DO NOTHING;

-- Insert sample Ayat with teacher's content
INSERT INTO ayat (surah_id, juz_id, ayat_number, text_arabic, text_transliteration, teacher_translation, teacher_commentary, hadith_reference, keywords) 
VALUES 
(
  (SELECT id FROM surah WHERE surah_number = 33),
  (SELECT id FROM juz WHERE juz_number = 22),
  35,
  'إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَالْقَانِتِينَ وَالْقَانِتَاتِ وَالصَّادِقِينَ وَالصَّادِقَاتِ',
  'Inna al-muslimeena wal-muslimaat...',
  'Is aayat mein ye bataya gaya hai k ek mard aur ek aurat ko kaisa hona chahiye. Allah Ta''ala ke pasandida mard aur aurat kaun hain, unki kya sifaat hain, is aayat mein 10 khususiyaat ginwaayi gayi hain.',
  'Umm Umarah Al-Ansariyyah bayan karti hain k unhone Nabi sallallahu alaihi wa sallam ki khidmat mein haazir ho kar kaha ke mai dekhti hun k Qur''an e majeed mein har cheez ka hukm sirf mardo ke liye aur main aurton k liye kisi cheez ka hukm nahi dekhti, to ye aayat naazil hui. 

Konse mard aur auratein falah payenge:
1. Muslim mard aur muslim aurtein
2. Imaan laane wale mard aur aurtein  
3. Qinaat karne wale mard aur aurtein
4. Sachche mard aur sachchi aurtein
5. Sabr karne wale mard aur aurtein
6. Aaj''izi karne wale mard aur aurtein
7. Sadqa dene wale mard aur aurtein
8. Roza rakhne wale mard aur aurtein
9. Apni sharm''gaah ki hifazat karne wale mard aur aurtein
10. Zikr karne wale mard aur aurtein',
  'Jami At Tirmizih: 3211',
  ARRAY['Muslim', 'Imaan', 'Qunut', 'Sabr', 'Khushu', 'Sadqa', 'Roza', 'Hifazat', 'Zikr', '10 qualities']
),
(
  (SELECT id FROM surah WHERE surah_number = 2),
  (SELECT id FROM juz WHERE juz_number = 1),
  105,
  'وَدَّ كَثِيرٌ مِّنْ أَهْلِ الْكِتَابِ لَوْ يَرُدُّونَكُم مِّن بَعْدِ إِيمَانِكُمْ كُفَّارًا حَسَدًا مِّنْ عِندِ أَنفُسِهِم',
  'Wadda katheerun min ahli alkitabi law yaruddoonakum...',
  'Many of the People of the Book wish they could turn you back to disbelief after you have believed, out of envy from within themselves.',
  'This verse teaches us about the jealousy some people of the book had towards the believers and warns us to be careful.',
  '',
  ARRAY['People of the Book', 'envy', 'belief', 'patience']
)
ON CONFLICT DO NOTHING;

-- Insert Juz-Surah mappings
INSERT INTO juz_surah_mapping (juz_id, surah_id, starting_ayat, ending_ayat) VALUES
((SELECT id FROM juz WHERE juz_number = 1), (SELECT id FROM surah WHERE surah_number = 1), 1, 7),
((SELECT id FROM juz WHERE juz_number = 1), (SELECT id FROM surah WHERE surah_number = 2), 1, 141),
((SELECT id FROM juz WHERE juz_number = 22), (SELECT id FROM surah WHERE surah_number = 33), 31, 73)
ON CONFLICT DO NOTHING;

-- Insert sample Qari data
INSERT INTO qari (name, name_arabic, description) VALUES 
('Mishary Rashid Alafasy', 'مشاري راشد العفاسي', 'Popular Kuwaiti Qari'),
('Abdul Rahman Al-Sudais', 'عبد الرحمن السديس', 'Imam of Masjid al-Haram'),
('Saad Al-Ghamdi', 'سعد الغامدي', 'Saudi Arabian Qari')
ON CONFLICT DO NOTHING;