// Which menu item a page belongs to (config.ts, currentNav).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, existsSync } from 'node:fs';
import { currentNav, navLabel, practiceHome } from '../src/config.ts';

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

test('navLabel gives the menu name of a page, or the fallback', () => {
  assert.equal(navLabel(site, 'learn/', 'Course'), 'Courses');
  assert.equal(navLabel(site, 'learn/decisions/', 'Course'), 'Course');
});
test('modules and cases belong to the Practice page, or to the course page without one', () => {
  assert.deepEqual(practiceHome({ ...site, practicePage: true }), { path: 'practice/', label: 'Practice' });
  assert.deepEqual(practiceHome(site), { path: 'learn/', label: 'Courses' });
});

// Every course's own menu (its course.config.ts).
const courses = new URL('../../courses/', import.meta.url);
for (const id of readdirSync(courses).filter((d) => existsSync(new URL(`${d}/src/course.config.ts`, courses)))) {
  test(`${id}: the menu has a page for every item, and sections lead to menu items`, async () => {
    const { course } = await import(new URL(`${id}/src/course.config.ts`, courses));
    const items = course.nav.map(([p]) => p);
    for (const p of items) assert.ok(existsSync(new URL(`${id}/src/pages/${p}index.astro`, courses)), p);
    for (const p of Object.values(course.sections ?? {})) assert.ok(items.includes(p), p);
    assert.equal(items.includes('practice/'), course.practicePage === true);
  });
}
