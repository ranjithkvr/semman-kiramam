export const colors = {
  cream: '#FAF6F1',
  beige: '#EFE4D4',
  beigeDeep: '#E6D9C7',
  olive: '#4C5520',
  espresso: '#3A220E',
  red: '#E8542B',
  redDeep: '#C9531E',
  green: '#075E4E',
  yellow: '#F4C900',
  white: '#FFFFFF',
  ink: '#242424',
  muted: '#6F6A5C',
  line: 'rgba(76, 85, 32, 0.18)',
  overlay: 'rgba(58, 34, 14, 0.55)',
} as const;

export const fonts = {
  display: 'PlusJakartaSans_800ExtraBold',
  displayBold: 'PlusJakartaSans_700Bold',
  condensed: 'BarlowCondensed_500Medium',
  condensedSemi: 'BarlowCondensed_600SemiBold',
  condensedBold: 'BarlowCondensed_700Bold',
} as const;

export const layout = {
  maxWidth: 760,
  screenPadding: 20,
  radius: 22,
} as const;

export const shadow = {
  card: {
    shadowColor: '#3A220E',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  soft: {
    shadowColor: '#3A220E',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
} as const;
