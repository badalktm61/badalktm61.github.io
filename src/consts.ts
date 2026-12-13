// Site-wide settings. Edit these to update details everywhere on the site.
export const SITE = {
  name: 'Badal Babu Bhattarai',
  title: 'Badal Babu Bhattarai · Accounting, money and books',
  description:
    'Badal Babu Bhattarai is a Chartered Accountant in Nepal writing about accounting, tax, money and books.',
  tagline: 'Begin with clarity. Build with confidence. Go beyond.',
};

export const CONTACT = {
  email: 'connect@badalbabubhattarai.com.np',
  phoneDisplay: '+977 984 9106790',
  phone: '+9779849106790',
  whatsapp: 'https://wa.me/9779849106790',
  address: ['Suryabinayak, Bhaktapur', 'Bagmati Province, Nepal 44800'],
};

// Leave a url empty ('') to hide that icon.
export const SOCIALS = [
  { name: 'YouTube', url: 'https://www.youtube.com/@badalbabubhattarai' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@badalbabubhattarai' },
  { name: 'Instagram', url: 'https://www.instagram.com/badalbabubhattarai/' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ca-bbb/' },
  { name: 'Goodreads', url: 'https://www.goodreads.com/badalbabubhattarai' },
].filter((s) => s.url);

// Goodreads: the profile link and the user number used to read the currently-reading shelf.
export const GOODREADS = { profile: 'https://www.goodreads.com/badalbabubhattarai', userId: '58311176' };

export const TOPICS = ['Accounting & Tax', 'Business & Finance', 'Life & Growth'] as const;
export const LEVELS = ['Begin', 'Build', 'Beyond'] as const;
export const LEVEL_NUM: Record<(typeof LEVELS)[number], number> = { Begin: 1, Build: 2, Beyond: 3 };

export const BOOK_CATEGORIES = [
  'Accounting',
  'Business',
  'Investing',
  'Money & behaviour',
  'Personal finance',
  'Productivity',
  'Psychology',
  'Life',
] as const;

// Brand colours used for generated article art and book covers.
export const BRAND_COLOURS = {
  purple: '#462871',
  royal: '#0042d6',
  navy: '#0a1839',
  black: '#0c0c0c',
  yellow: '#ffe85b',
  sky: '#6389fa',
  rust: '#c53b1a',
  lilac: '#c674f1',
  cocoa: '#342118',
  maroon: '#5e030b',
} as const;

export const YOUTUBE_URL = 'https://www.youtube.com/@badalbabubhattarai';
export const TIKTOK_URL = 'https://www.tiktok.com/@badalbabubhattarai';
