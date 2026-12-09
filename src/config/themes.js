// Theme presets for pitching. Each theme defines the full CSS variable
// palette plus a heading/body font pairing. Keep text dark on --surface
// and white on --primary for the layouts that rely on it.

export const fontPairs = {
  'fraunces-inter': {
    label: 'Fraunces + Inter',
    heading: "'Fraunces', Georgia, 'Times New Roman', serif",
    body: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  'playfair-manrope': {
    label: 'Playfair + Manrope',
    heading: "'Playfair Display', Georgia, serif",
    body: "'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  'grotesk-work': {
    label: 'Space Grotesk + Work Sans',
    heading: "'Space Grotesk', system-ui, sans-serif",
    body: "'Work Sans', system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
}

export const themes = {
  harbourside: {
    label: 'Harbourside',
    swatch: '#1F3B33',
    defaultFontPair: 'fraunces-inter',
    palette: {
      primary: '#1F3B33',
      primaryDark: '#142822',
      primarySoft: '#E6EEEA',
      accent: '#B4532A',
      accentSoft: '#F6E7DC',
      highlight: '#F2B544',
      surface: '#FAF7F2',
      ink: '#1C1917',
      muted: '#57534E',
      border: '#E7E2D9',
    },
  },
  harbour: {
    label: 'Harbour Blue',
    swatch: '#123A5C',
    defaultFontPair: 'playfair-manrope',
    palette: {
      primary: '#123A5C',
      primaryDark: '#0B2740',
      primarySoft: '#E7EEF5',
      accent: '#D4692E',
      accentSoft: '#FBEADF',
      highlight: '#F2C14E',
      surface: '#F8FAFC',
      ink: '#111827',
      muted: '#526173',
      border: '#DDE5EC',
    },
  },
  coastal: {
    label: 'Coastal Teal',
    swatch: '#0F4A4E',
    defaultFontPair: 'fraunces-inter',
    palette: {
      primary: '#0F4A4E',
      primaryDark: '#083234',
      primarySoft: '#E2F0EF',
      accent: '#C0553B',
      accentSoft: '#FAE7E1',
      highlight: '#F0C36B',
      surface: '#F7FAF8',
      ink: '#15201D',
      muted: '#4E5E58',
      border: '#DCE7E2',
    },
  },
  sunset: {
    label: 'Terracotta',
    swatch: '#5B2A3C',
    defaultFontPair: 'playfair-manrope',
    palette: {
      primary: '#5B2A3C',
      primaryDark: '#3E1B29',
      primarySoft: '#F4E7EC',
      accent: '#C2410C',
      accentSoft: '#FBE4D5',
      highlight: '#F2B544',
      surface: '#FDF8F4',
      ink: '#221A1E',
      muted: '#6A5A60',
      border: '#EADFD9',
    },
  },
  noir: {
    label: 'Noir & Gold',
    swatch: '#1C1917',
    defaultFontPair: 'grotesk-work',
    palette: {
      primary: '#1C1917',
      primaryDark: '#0C0A09',
      primarySoft: '#EFEAE2',
      accent: '#9A6B28',
      accentSoft: '#F5EBDC',
      highlight: '#E7B75F',
      surface: '#FBF9F5',
      ink: '#171412',
      muted: '#5B534B',
      border: '#E5DED2',
    },
  },
  sage: {
    label: 'Sage & Sand',
    swatch: '#4A5D3A',
    defaultFontPair: 'grotesk-work',
    palette: {
      primary: '#4A5D3A',
      primaryDark: '#33432A',
      primarySoft: '#E9EDE2',
      accent: '#B4713A',
      accentSoft: '#F6E8DA',
      highlight: '#E3C168',
      surface: '#FAF8F1',
      ink: '#1D211A',
      muted: '#5C6154',
      border: '#E4E1D5',
    },
  },
}

export function buildTheme(themeId, fontPairId) {
  const preset = themes[themeId] || themes.harbourside
  const pair = fontPairs[fontPairId] || fontPairs[preset.defaultFontPair]
  return {
    ...preset.palette,
    fontHeading: pair.heading,
    fontBody: pair.body,
  }
}
