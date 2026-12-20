import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { getCreatorEvents } from '../src/data/events.ts';
import { getLocalizedMembers } from '../src/data/members.ts';
import { getNice2FlowCopy } from '../src/data/nice2FlowCopy.ts';
import { getThemeCollections } from '../src/data/shopCollections.ts';
import { getCreatorFilters } from '../src/data/shopCreators.ts';
import { buildProductTagBadges } from '../src/data/shopTags.ts';
import { getSiteCopy } from '../src/data/siteCopy.ts';
import { getTermsCopy } from '../src/data/termsCopy.ts';
import { getStorefrontMarkets } from '../src/lib/storefrontMarkets.ts';
import { LOCALES, switchLocalePath, withLocale } from '../src/utils/paths.ts';

test('switchLocalePath maps routes cleanly across zh, en, and ja for root and project bases', () => {
  assert.equal(switchLocalePath('/', 'zh', '/'), '/');
  assert.equal(switchLocalePath('/', 'en', '/'), '/en/');
  assert.equal(switchLocalePath('/', 'ja', '/'), '/ja/');

  assert.equal(switchLocalePath('/en/', 'zh', '/'), '/');
  assert.equal(switchLocalePath('/ja/', 'en', '/'), '/en/');

  assert.equal(switchLocalePath('/about/', 'en', '/'), '/en/about/');
  assert.equal(switchLocalePath('/en/about/', 'ja', '/'), '/ja/about/');
  assert.equal(switchLocalePath('/ja/about/', 'zh', '/'), '/about/');

  assert.equal(switchLocalePath('/shop/', 'ja', '/'), '/ja/shop/');
  assert.equal(switchLocalePath('/tools/', 'en', '/'), '/en/tools/');
  assert.equal(switchLocalePath('/en/tools/', 'ja', '/'), '/ja/tools/');
  assert.equal(switchLocalePath('/ja/tools/', 'zh', '/'), '/tools/');
  assert.equal(switchLocalePath('/ja/internal/nice2-order-flow/', 'en', '/'), '/en/internal/nice2-order-flow/');

  assert.equal(
    switchLocalePath('/Website-Project/en/shop/', 'ja', '/Website-Project/'),
    '/Website-Project/ja/shop/',
  );
  assert.equal(
    switchLocalePath('/Website-Project/ja/shop/', 'zh', '/Website-Project/'),
    '/Website-Project/shop/',
  );
  assert.equal(withLocale('ja', 'shop/', '/Website-Project/'), '/Website-Project/ja/shop/');
});

test('all three locales provide complete site copy while keeping [TC copy pending] only in zh', () => {
  const zh = getSiteCopy('zh');
  const en = getSiteCopy('en');
  const ja = getSiteCopy('ja');

  assert.equal(zh.brand.traditionalChinese, '[TC copy pending]');
  assert.equal(zh.hero.traditionalChinese, '[TC copy pending]');
  assert.equal(zh.about.traditionalChinese, '[TC copy pending]');
  assert.equal(zh.navigation.tools, 'Tools');
  assert.equal(en.navigation.tools, 'Tools');
  assert.equal(ja.navigation.tools, 'ツール');
  assert.equal(zh.navigation.newBadge, 'NEW');
  assert.equal(en.navigation.newBadge, 'NEW');
  assert.equal(ja.navigation.newBadge, 'NEW');

  for (const [code, copy] of [['en', en], ['ja', ja]]) {
    const serialized = JSON.stringify(copy);
    assert.ok(!serialized.includes('[TC copy pending]'), `${code} should not contain [TC copy pending]`);
    assert.equal(copy.homeAbout.traditionalChinese.length, 2);
  }
});

test('members, events, shop filters, tags, and markets localize across zh, en, and ja', () => {
  for (const locale of LOCALES) {
    const localizedMembers = getLocalizedMembers(locale);
    assert.equal(localizedMembers.length, 9);
    for (const member of localizedMembers) {
      assert.ok(member.displayTitle.length > 0);
      assert.ok(member.displayRole.length > 0);
    }

    const events = getCreatorEvents(locale);
    assert.equal(events.length, 5);
    for (const event of events) {
      assert.ok(event.dateLabel.length > 0);
      assert.ok(event.location.length > 0);
    }

    assert.equal(getThemeCollections(locale).length, 14);
    assert.equal(getCreatorFilters(locale).length, 8);
    assert.equal(getStorefrontMarkets(locale).length, 2);
  }

  for (const locale of LOCALES) {
    for (const member of getLocalizedMembers(locale)) {
      assert.equal(member.displayTitle, member.traditionalChineseTitle);
    }
  }

  const badges = buildProductTagBadges(['BA', 'DM', 'TENS', 'POKE', 'Chow']);
  assert.equal(badges.length, 5);
  const ba = badges.find((b) => b.sourceTag === 'BA');
  assert.equal(ba.displayCn, '蔚藍檔案');
  assert.equal(ba.displayEn, 'Blue Archive');
  assert.equal(ba.displayJa, 'ブルーアーカイブ');
});

test('hidden Terms & Conditions and NiCE2 pickup flow have matching sections across zh, en, and ja', () => {
  const zhTerms = getTermsCopy('zh');
  const enTerms = getTermsCopy('en');
  const jaTerms = getTermsCopy('ja');

  assert.equal(zhTerms.sections.length, 17);
  assert.deepEqual(
    enTerms.sections.map((s) => s.id),
    zhTerms.sections.map((s) => s.id),
  );
  assert.deepEqual(
    jaTerms.sections.map((s) => s.id),
    zhTerms.sections.map((s) => s.id),
  );

  for (const locale of LOCALES) {
    const flow = getNice2FlowCopy(locale);
    assert.equal(flow.steps.length, 6);
  }
});

test('development tools i18n dictionary and path switcher cover zh, en, and ja when local source is present', async (t) => {
  const devI18nUrl = new URL('../src/development/i18nCopy.ts', import.meta.url);
  if (!existsSync(devI18nUrl)) {
    t.skip('Local development tool sources are gitignored in public clones');
    return;
  }
  const { DEV_COPY, DEV_LOCALES, localizedDevPathname } = await import(devI18nUrl.href);
  const baseKeys = Object.keys(DEV_COPY.en).sort();
  for (const locale of DEV_LOCALES) {
    assert.deepEqual(Object.keys(DEV_COPY[locale]).sort(), baseKeys);
    assert.equal(DEV_COPY[locale].helpParagraphs.length, 8);
    assert.equal(DEV_COPY[locale].studioHelpParagraphs.length, 5);
  }

  assert.equal(localizedDevPathname('/development/', 'en'), '/en/development/');
  assert.equal(localizedDevPathname('/en/development/', 'ja'), '/ja/development/');
  assert.equal(localizedDevPathname('/ja/development/', 'zh'), '/development/');
  assert.equal(
    localizedDevPathname('/Website-Project/en/development/', 'ja'),
    '/Website-Project/ja/development/',
  );
  assert.equal(localizedDevPathname('/tools/', 'en'), '/en/tools/');
  assert.equal(localizedDevPathname('/en/tools/', 'ja'), '/ja/tools/');
  assert.equal(localizedDevPathname('/ja/tools/', 'zh'), '/tools/');
  assert.equal(
    localizedDevPathname('/Website-Project/en/tools/', 'ja'),
    '/Website-Project/ja/tools/',
  );
});
