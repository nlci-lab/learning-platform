import { defineSite } from '@cohorts/platform/config';

export const course = defineSite({
  id: 'key-terms',
  title: 'Key Terms',
  description: 'Choosing words for key biblical terms that mean to the hearer what the Bible means: for Bible translators and consultants.',
  lang: 'en',
  nav: [['learn/', 'Course'], ['guides/', 'Guides'], ['reference/', 'Reference']],
  // Addresses stay as they were; this says which menu item each group of pages belongs to.
  sections: {
    'glossary/': 'reference/',
    'search/': 'reference/',
  },
  accent: { light: '#a8461f', dark: '#e8946c' },
  underConstruction: true,
  guideCovers: true,
  // Names describe the material, not the reader. Shown with the number: "Level 1 · First steps".
  levels: ['First steps', 'Working level', 'Deeper study', 'Advanced'],
  footer: 'Key terms in Bible translation, for Bible translators and consultants, from NLCI. Text CC BY-SA 4.0; code MIT.',
});
