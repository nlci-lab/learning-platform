import { defineSite } from '@cohorts/platform/config';

export const course = defineSite({
  id: 'key-terms',
  title: 'Key Terms',
  description: 'Choosing words for key biblical terms that mean to the hearer what the Bible means: for Bible translators and consultants.',
  lang: 'en',
  nav: [['learn/spot-the-mismatch/', 'Module 1'], ['learn/see-the-other-world/', 'Module 2'], ['learn/picture-the-text/', 'Module 3'], ['guides/', 'Guides']],
  accent: { light: '#a8461f', dark: '#e8946c' },
  underConstruction: true,
  footer: 'Key terms in Bible translation, for Bible translators and consultants, from NLCI. Text CC BY-SA 4.0; code MIT.',
});
