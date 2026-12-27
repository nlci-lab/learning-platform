import { defineSite } from '@cohorts/platform/config';

export const course = defineSite({
  id: 'exegesis',
  title: 'Exegesis for Translation Checking',
  description: 'Finding what the original author meant, and checking that a translation says it: for Bible translators and consultants.',
  lang: 'en',
  nav: [['learn/', 'Course'], ['guides/', 'Guides'], ['practice/', 'Practice'], ['reference/', 'Reference']],
  // Addresses stay as they were; this says which menu item each group of pages belongs to.
  sections: {
    'learn/checking-session/': 'practice/',
    'cases/': 'practice/',
    'glossary/': 'reference/',
    'search/': 'reference/',
    'background/': 'reference/',
  },
  practicePage: true,
  accent: { light: '#1f5f6b', dark: '#7cc3cf' },
  underConstruction: true,
  guideCovers: true,
  // Names describe the material, not the reader. Shown with the number: "Level 1 · First steps".
  levels: ['First steps', 'Working level', 'Deeper study', 'Advanced'],
  footer: 'Exegesis for translation checking, for Bible translators and consultants, from NLCI. Text CC BY-SA 4.0; code MIT. Scripture quotations marked NIV are from THE HOLY BIBLE, NEW INTERNATIONAL VERSION®, NIV® Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.® All rights reserved worldwide. Quoted under Biblica’s <a href="https://www.biblica.com/general-use-guidelines/">General Use Guidelines</a>. Scripture quoted by permission. Quotations designated (NET) are from the NET Bible® copyright ©1996, 2019 by Biblical Studies Press, L.L.C. <a href="http://netbible.com">http://netbible.com</a> All rights reserved. Quotations marked ULT and UST are from the <a href="https://unfoldingword.org/ult">unfoldingWord® Literal Text</a> and the <a href="https://unfoldingword.org/ust">unfoldingWord® Simplified Text</a>, original work by unfoldingWord, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. KJV, YLT and WEB are in the public domain.',
});
