// Spacing system based on prompt.json design system
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32
}

export const BorderRadii = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  full: 9999
}

export const Shadows = {
  cardSubtle: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardElevated: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 6,
  }
}

export default { Spacing, BorderRadii, Shadows }