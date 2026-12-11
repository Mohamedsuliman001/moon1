import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AUDIO_TEMPLATE_SLOTS,
  IMAGE_TEMPLATE_SLOTS,
  MENU_ITEMS,
  SWEET_ITEMS,
  VIDEO_TEMPLATE_SLOTS,
} from '../data/cafeData';
import {
  filterMenuItems,
  filterSweetsItems,
  getDirectionForLanguage,
  isAllowedFileExtension,
  matchPublicFilesToSlot,
  parsePageFromHash,
  validateContactForm,
} from './cafeLogic';

test('parsePageFromHash resolves all 4 standalone pages accurately', () => {
  assert.equal(parsePageFromHash(''), 'home');
  assert.equal(parsePageFromHash('#page/home'), 'home');
  assert.equal(parsePageFromHash('#page/gallery'), 'gallery');
  assert.equal(parsePageFromHash('#page/audio'), 'audio');
  assert.equal(parsePageFromHash('#page/video'), 'video');
});

test('template slot definitions and public folder matcher cover exact formats', () => {
  assert.equal(IMAGE_TEMPLATE_SLOTS.length, 4);
  assert.equal(AUDIO_TEMPLATE_SLOTS.length, 3);
  assert.equal(VIDEO_TEMPLATE_SLOTS.length, 2);

  assert.equal(isAllowedFileExtension('latte.JPG', ['.jpg', '.jpeg']), true);
  assert.equal(isAllowedFileExtension('clip.mp4', ['.webm']), false);

  const matched = matchPublicFilesToSlot(
    [
      { url: '/media/images/photo.jpg', fileName: 'photo.jpg', ext: 'jpg', size: 1200 },
      { url: '/media/images/logo.svg', fileName: 'logo.svg', ext: 'svg', size: 800 },
    ],
    ['.jpg', '.jpeg']
  );
  assert.equal(matched.length, 1);
  assert.equal(matched[0].fileName, 'photo.jpg');
});

test('bilingual direction, menu/sweets search, and localized validation work cleanly', () => {
  assert.equal(getDirectionForLanguage('ar'), 'rtl');
  assert.equal(getDirectionForLanguage('en'), 'ltr');

  assert.equal(filterMenuItems(MENU_ITEMS, 'All', 'قهوة مثلجة').length, 1);
  assert.equal(filterSweetsItems(SWEET_ITEMS, 'Pastries', '').length, 2);

  const badAr = validateContactForm({ name: 'أ', email: 'bad', subject: 'x', message: 'short' }, 'ar');
  assert.equal(badAr.isValid, false);
  assert.ok(badAr.errors.name);
  assert.ok(badAr.errors.email);
  assert.ok(badAr.errors.message);

  const goodEn = validateContactForm(
    { name: 'Omar Ali', email: 'omar@example.com', subject: 'Menu', message: 'Great coffee and atmosphere!' },
    'en'
  );
  assert.equal(goodEn.isValid, true);
});
