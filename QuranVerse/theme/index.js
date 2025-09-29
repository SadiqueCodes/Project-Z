// Main theme export combining all theme elements
import Colors from './colors'
import Typography from './typography'
import { Spacing, BorderRadii, Shadows } from './spacing'

export const Theme = {
  colors: Colors,
  typography: Typography,
  spacing: Spacing,
  borderRadii: BorderRadii,
  shadows: Shadows,
  
  // Common component styles
  components: {
    button: {
      primary: {
        backgroundColor: Colors.primary.tealDark,
        color: Colors.neutrals.white,
        borderRadius: BorderRadii.md,
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
        ...Typography.latin.buttonText,
        ...Shadows.cardSubtle
      },
      secondary: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: Colors.primary.tealDark,
        color: Colors.primary.tealDark,
        borderRadius: BorderRadii.md,
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
        ...Typography.latin.buttonText
      }
    },
    card: {
      default: {
        backgroundColor: Colors.backgrounds.creamLight,
        borderWidth: 1,
        borderColor: Colors.neutrals.grayBorder,
        borderRadius: BorderRadii.lg,
        padding: Spacing.md,
        ...Shadows.cardSubtle
      },
      continueReading: {
        borderRadius: BorderRadii.lg,
        padding: Spacing.lg,
        ...Shadows.cardElevated
      },
      juzEntry: {
        borderWidth: 1,
        borderColor: Colors.secondary.goldMedium,
        borderRadius: BorderRadii.lg,
        padding: Spacing.md,
        ...Shadows.cardSubtle
      },
      progressGoals: {
        backgroundColor: Colors.secondary.goldLight,
        borderWidth: 1,
        borderColor: Colors.secondary.goldMedium,
        borderRadius: BorderRadii.lg,
        padding: Spacing.md,
        ...Shadows.cardSubtle
      }
    },
    input: {
      searchBar: {
        backgroundColor: Colors.backgrounds.creamLight,
        borderWidth: 1,
        borderColor: Colors.neutrals.grayBorder,
        borderRadius: BorderRadii.md,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        color: Colors.neutrals.grayTextDark,
        ...Typography.latin.bodyText
      }
    }
  }
}

export default Theme
export { Colors, Typography, Spacing, BorderRadii, Shadows }