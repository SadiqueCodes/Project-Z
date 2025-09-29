// Typography system based on prompt.json design system
export const Typography = {
  arabic: {
    fontFamily: 'serif', // Will be replaced with Noto Naskh Arabic when loaded
    heading1: {
      fontSize: 40,
      fontWeight: 'bold',
      color: '#407F7E'
    },
    heading2: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#407F7E'
    },
    bodyLarge: {
      fontSize: 24,
      fontWeight: 'normal',
      color: '#333333',
      lineHeight: 43
    },
    bodyRegular: {
      fontSize: 19,
      fontWeight: 'normal',
      color: '#333333',
      lineHeight: 34
    }
  },
  latin: {
    fontFamily: 'System',
    appTitle: {
      fontSize: 29,
      fontWeight: '600',
      color: '#407F7E'
    },
    sectionTitle: {
      fontSize: 21,
      fontWeight: '600',
      color: '#407F7E'
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: '500',
      color: '#407F7E'
    },
    bodyText: {
      fontSize: 15,
      fontWeight: 'normal',
      color: '#333333',
      lineHeight: 23
    },
    smallText: {
      fontSize: 13,
      fontWeight: 'normal',
      color: '#666666'
    },
    buttonText: {
      fontSize: 16,
      fontWeight: '500',
      color: '#FFFFFF'
    }
  }
}

export default Typography