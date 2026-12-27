// Which menu item a page belongs to (config.ts, currentNav).
import test from 'node:test';
import assert from 'node:assert/strict';
import { currentNav } from '../src/config.ts';

const site = {
  id: 'x', title: 'X', description: '', lang: 'en',
  nav: [['learn/', 'Courses'], ['guide/', 'Guides'], ['practice/', 'Practice'], ['reference/', 'Reference']],
  sections: { 'guide/examples/': 'practice/', 'w/': 'reference/', 'witnesses/': 'reference/' },
};

test('a page under a menu path belongs to that item', () => {
  assert.equal(currentNav(site, 'learn/decisions/'), 'learn/');
  assert.equal(currentNav(site, 'guide/apparatus/'), 'guide/');
});
test('the longest prefix wins', () => assert.equal(currentNav(site, 'guide/examples/john-1-18/'), 'practice/'));
test('sections move a page to another item', () => assert.equal(currentNav(site, 'w/p45/'), 'reference/'));
test('the home page marks nothing', () => assert.equal(currentNav(site, '', ''), ''));
test('without sections, the page names its own item', () => {
  const { sections, ...plain } = site;
  assert.equal(currentNav(plain, 'w/p45/', 'witnesses/'), 'witnesses/');
});
