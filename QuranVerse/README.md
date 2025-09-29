# QuranVerse - Islamic Learning App

A beautiful mobile application for studying the Quran with your teacher's Roman English explanations, built with React Native (Expo) and Supabase.

## Features

✨ **Beautiful Islamic Design**
- Traditional Islamic aesthetic with teal and gold color palette
- Floral motifs and geometric patterns
- Clean, calming interface

📖 **Comprehensive Quran Study**
- Complete Quran organized by Juz and Surahs
- Arabic text with transliteration
- Teacher's Roman English explanations
- Hadith references and context

🎵 **Audio Recitations**
- Multiple Qari options
- Audio playback for verses
- Background listening support

📚 **Learning Features**
- Progress tracking
- Bookmark system
- Search functionality
- Daily reading goals

## Tech Stack

- **Frontend**: React Native with Expo
- **Backend**: Supabase (PostgreSQL)
- **Navigation**: React Navigation 6
- **UI Components**: Custom components with themed design system
- **Icons**: Expo Vector Icons (Ionicons)
- **Gradients**: Expo Linear Gradient

## Project Structure

```
QuranVerse/
├── navigation/           # Navigation setup
│   ├── AppNavigator.js   # Main app navigator
│   └── TabNavigator.js   # Bottom tab navigation
├── screens/              # All app screens
│   ├── WelcomeScreen.js  # Onboarding screen
│   ├── HomeScreen.js     # Main dashboard
│   ├── SearchScreen.js   # Search functionality
│   ├── VerseScreen.js    # Verse reading
│   ├── BookmarksScreen.js # Saved verses
│   ├── AudioScreen.js    # Audio recitations
│   └── ProfileScreen.js  # User settings
├── components/           # Reusable components
│   ├── ContinueReadingCard.js
│   ├── JuzCard.js
│   ├── ProgressGoalsCard.js
│   └── SearchResultCard.js
├── theme/               # Design system
│   ├── colors.js        # Color palette
│   ├── typography.js    # Font styles
│   ├── spacing.js       # Spacing & shadows
│   └── index.js         # Combined theme
├── config/              # App configuration
│   └── supabase.js      # Database setup & API
├── database/            # Database schema
│   └── supabase-schema.sql
├── data/               # Sample data
│   └── sampleData.js   # Teacher's example content
└── App.js              # Main app component
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd QuranVerse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key
   - Run the SQL schema from `database/supabase-schema.sql` in your Supabase SQL editor
   - Update `config/supabase.js` with your credentials:
   ```javascript
   const supabaseUrl = 'YOUR_SUPABASE_URL'
   const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'
   ```

4. **Start the development server**
   ```bash
   npx expo start
   ```

5. **Run on device/simulator**
   - Scan the QR code with Expo Go app (iOS/Android)
   - Or press 'i' for iOS simulator, 'a' for Android emulator

## Database Setup

The app uses a hierarchical structure:
- **Juz** (30 parts of Quran)
  - **Surahs** (114 chapters)
    - **Ayats** (individual verses)

Key tables:
- `juz` - Quran parts (1-30)
- `surah` - Quran chapters
- `ayat` - Individual verses with teacher translations
- `user_progress` - Reading progress tracking
- `bookmarks` - Saved verses
- `qari` - Audio reciters
- `audio_recitations` - Audio files

## Teacher Content Integration

The app is designed to integrate your teacher's WhatsApp/Telegram content:

1. **Verse Structure**: Each verse includes:
   - Arabic text
   - Roman transliteration
   - Teacher's Roman English explanation
   - Hadith references
   - Context and commentary

2. **Content Format**: Based on your teacher's style:
   ```
   Bismillah...
   Surah Name (Arabic + English)
   Verse number and description
   10 qualities explanation (as in your example)
   Hadith references
   Keywords for searching
   ```

3. **Search Features**: 
   - Search by keywords
   - Filter by Surah/Juz
   - Find specific topics

## Design System

Based on the detailed design specification in `prompt.json`:

- **Colors**: Teal (#407F7E) and Gold (#D4AC64) palette
- **Typography**: Arabic and Latin font systems
- **Components**: Cards, buttons, navigation with Islamic aesthetic
- **Effects**: Subtle shadows, gradients, and decorative elements

## Features in Detail

### Home Screen
- Continue Reading card
- Juz overview with progress
- Goals and streak tracking

### Search Screen
- Real-time search through teacher's content
- Results with Arabic text and translations
- Bookmark functionality

### Verse Screen
- Full verse display with Arabic text
- Teacher's detailed explanations
- Audio playback
- Bookmark and share options

### Audio Screen
- Multiple Qari selection
- Recently played verses
- Audio controls

### Profile Screen
- User preferences
- Reading statistics
- App settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Teacher's beautiful Quran explanations in Roman English
- Islamic design inspiration from traditional manuscripts
- Expo and Supabase communities for excellent tools

---

**Note**: Replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_ANON_KEY` with your actual Supabase credentials before running the app.